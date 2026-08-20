import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import { CURATED_PROBLEMS } from './src/data/curatedProblems';
import { synthesizeDsaVisualization } from './src/utils/dsaSynthesizer';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with User-Agent header
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// Candidate models in prioritized fallback order
const CANDIDATE_MODELS = [
  'gemini-2.5-flash',
  'gemini-2.5-flash-lite',
  'gemini-3.7-flash',
  'gemini-2.5-pro'
];

// Helper to extract LeetCode slug or title from link
function cleanProblemInput(input: string): string {
  if (!input) return 'Two Sum';
  const trimmed = input.trim();
  const match = trimmed.match(/leetcode\.com\/problems\/([a-zA-Z0-9_-]+)/i);
  if (match && match[1]) {
    return match[1].replace(/[-_]/g, ' ');
  }
  return trimmed;
}

// Extract human-friendly error message from API errors or JSON responses
function parseCleanErrorMessage(error: any): string {
  if (!error) return 'An unexpected error occurred. Please try again.';
  const msg = typeof error === 'string' ? error : error.message || String(error);

  // Try parsing JSON error inside message (e.g. ApiError: {"error": {"code": 503, "message": "..."}})
  try {
    const jsonMatch = msg.match(/\{[\s\S]*"error"[\s\S]*\}/);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]);
      if (parsed?.error?.message) {
        if (parsed.error.code === 503 || msg.includes('high demand') || msg.includes('UNAVAILABLE')) {
          return 'The AI model is temporarily experiencing high demand. Please try again in a few moments or choose a curated problem.';
        }
        return parsed.error.message;
      }
    }
  } catch (e) {
    // Ignore JSON parse error
  }

  if (msg.includes('503') || msg.includes('high demand') || msg.includes('UNAVAILABLE')) {
    return 'The AI model is temporarily experiencing high demand. Please try again in a few moments or choose a curated problem.';
  }
  if (msg.includes('429') || msg.includes('quota') || msg.includes('RESOURCE_EXHAUSTED')) {
    return 'Rate limit exceeded. Please wait a moment before trying again.';
  }

  return msg;
}

// Find closest curated problem if available
function findBestCuratedMatch(query: string) {
  const q = query.toLowerCase().trim();
  const cleanQ = q.replace(/[^a-z0-9 ]/g, '');

  for (const problem of CURATED_PROBLEMS) {
    const id = problem.id.toLowerCase();
    const title = problem.title.toLowerCase();
    const cleanTitle = title.replace(/[^a-z0-9 ]/g, '');

    if (
      q === id ||
      q === title ||
      cleanQ === cleanTitle ||
      q.includes(id) ||
      (problem.number && q.includes(String(problem.number))) ||
      cleanTitle.includes(cleanQ) ||
      cleanQ.includes(cleanTitle)
    ) {
      return problem;
    }
  }
  return null;
}

// Helper to generate content with fallback across candidate models
async function generateContentWithRetry(prompt: string) {
  let lastError: any = null;

  for (let i = 0; i < CANDIDATE_MODELS.length; i++) {
    const model = CANDIDATE_MODELS[i];
    try {
      console.log(`Attempting generation with model: ${model} (attempt ${i + 1}/${CANDIDATE_MODELS.length})`);
      const response = await ai.models.generateContent({
        model,
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          temperature: 0.2
        }
      });

      let text = response.text || '';
      // Strip potential markdown code fences if present
      text = text.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();

      if (text.length > 0) {
        return JSON.parse(text);
      }
    } catch (err: any) {
      lastError = err;
      console.warn(`Model ${model} failed:`, err?.message || err);

      // Brief backoff before switching models
      if (i < CANDIDATE_MODELS.length - 1) {
        await new Promise((resolve) => setTimeout(resolve, 500 * (i + 1)));
      }
    }
  }

  throw lastError || new Error('All AI models are currently unavailable.');
}

// API endpoint to generate visualization using Gemini
app.post('/api/visualize', async (req, res) => {
  const { problemInput, customInput, language = 'python', preferredApproach } = req.body;

  if (!problemInput || typeof problemInput !== 'string') {
    res.status(400).json({ success: false, error: 'Please provide a valid LeetCode problem link or title.' });
    return;
  }

  const cleanedTitle = cleanProblemInput(problemInput);

  // Check if this matches a curated problem directly when no custom input is provided
  const directCuratedMatch = findBestCuratedMatch(cleanedTitle);
  if (directCuratedMatch && !customInput && !preferredApproach) {
    res.json({ success: true, problem: directCuratedMatch, source: 'curated' });
    return;
  }

  const prompt = `You are a world-class algorithm animator and computer science professor.
Generate a complete, animated step-by-step visual execution trace for the LeetCode problem: "${cleanedTitle}".
${customInput ? `The user specified custom input: "${customInput}".` : 'Use a concise, high-clarity canonical sample input (e.g. 4 to 7 elements for arrays, 4 to 6 nodes for trees/graphs/lists) that clearly demonstrates edge cases and the core algorithmic mechanism.'}
${preferredApproach ? `Preferred approach: "${preferredApproach}".` : 'Use the optimal, most accepted interview solution (e.g. Hash Map, Two Pointers, Sliding Window, Monotonic Stack, Dynamic Programming, BFS/DFS, Binary Search, Tree Traversal).'}

Return ONLY a valid JSON object strictly matching this TypeScript structure:
{
  "id": "slug-name",
  "title": "Problem Title",
  "number": 1,
  "difficulty": "Easy" | "Medium" | "Hard",
  "category": "Arrays & Hashing" | "Two Pointers" | "Sliding Window" | "Stack" | "Binary Search" | "Linked List" | "Trees" | "Tries" | "Heap / Priority Queue" | "Backtracking" | "Graphs" | "1-D Dynamic Programming" | "2-D Dynamic Programming" | "Greedy" | "Intervals" | "Math & Geometry" | "Bit Manipulation",
  "tags": ["Tag1", "Tag2"],
  "url": "https://leetcode.com/problems/slug-name/",
  "description": "Clear 2-sentence problem statement.",
  "sampleInput": "nums = [2, 7, 11, 15], target = 9",
  "sampleOutput": "[0, 1]",
  "constraints": ["1 <= nums.length <= 10^5"],
  "timeComplexity": "O(n)",
  "timeComplexityDetails": "Brief mathematical explanation of time complexity.",
  "spaceComplexity": "O(1)",
  "spaceComplexityDetails": "Brief explanation of space complexity.",
  "keyPattern": "Name of pattern (e.g. Inward Two Pointers, Monotonic Stack, etc.)",
  "approaches": [
    {
      "name": "Optimal Approach Name",
      "description": "1-2 sentence description",
      "isOptimal": true,
      "timeComplexity": "O(n)",
      "spaceComplexity": "O(1)"
    }
  ],
  "codeSnippets": {
    "python": "formatted Python 3 code with comments",
    "javascript": "formatted JavaScript (ES6) code",
    "java": "formatted Java solution code",
    "cpp": "formatted C++ solution code"
  },
  "steps": [
    {
      "stepNumber": 1,
      "title": "Step 1 Title",
      "explanation": "Clear plain-English intuition explaining what happens in this step, why, and what variables changed.",
      "codeLine": 2, // 1-based line number in python snippet
      "badgeStatus": "initial" | "calculating" | "decision" | "success" | "backtrack" | "done",
      "audioNarration": "Conversational 1-2 sentence tutor voice explanation for audio read-aloud.",
      "visualState": {
        "primaryType": "array" | "two_pointers" | "sliding_window" | "stack" | "queue" | "tree" | "graph" | "linked_list" | "dp_table" | "hash_map" | "grid" | "intervals",
        // Include relevant data structures for the primaryType:
        "array": [
          { "id": 0, "value": 2, "state": "default" | "active" | "comparing" | "matched" | "swapping" | "sorted" | "eliminated" | "pivot" | "result", "annotation": "optional badge label", "subValue": "optional sub value" }
        ],
        "pointers": [
          { "name": "L", "index": 0, "color": "#3b82f6", "label": "left=0" }
        ],
        "window": { "startIndex": 0, "endIndex": 2, "label": "Window span" },
        "hashMap": [{ "key": "val", "value": "idx", "state": "new" | "highlight" | "match" }],
        "hashSet": ["val1", "val2"],
        "stack": [{ "id": "s0", "value": "(", "state": "active", "annotation": "top" }],
        "linkedListNodes": [{ "id": "1", "value": 1, "nextId": "2", "state": "current", "pointerLabels": ["head", "curr"] }],
        "dpGrid": [[{ "row": 0, "col": 0, "value": 0, "state": "base_case" | "active" | "computed" | "target" | "optimal_path", "formula": "1 + dp[0]" }]],
        "dpFormula": "dp[i] = ...",
        "treeNodes": [{ "id": "1", "value": 10, "leftId": "2", "rightId": "3", "state": "active" | "visiting" | "processed" | "path" }],
        "graphNodes": [{ "id": "0", "label": "Node 0", "state": "current" | "visiting" | "visited" | "path" }],
        "graphEdges": [{ "from": "0", "to": "1", "state": "active" | "traversed" }]
      },
      "variables": [
        { "name": "i", "value": 0, "type": "number", "changed": true },
        { "name": "ans", "value": 0, "type": "number" }
      ]
    }
  ]
}

Guidelines for quality:
1. Provide 4 to 8 clear, progressive execution steps from initial state to final return value.
2. Ensure codeLine correctly maps to a meaningful line in the python snippet.
3. Keep variable states accurate and mark 'changed: true' when a variable updates.
4. Ensure the visualState includes elements with clear states ('active', 'comparing', 'matched', 'eliminated', 'result') so animations look vivid and easy to understand.`;

  try {
    const data = await generateContentWithRetry(prompt);
    res.json({ success: true, problem: data, source: 'ai' });
  } catch (error: any) {
    console.error('Visualization generation error:', error);

    // If AI generation failed but we have a matching or fallback curated problem, serve it gracefully
    const fallbackCurated = directCuratedMatch || findBestCuratedMatch(cleanedTitle);
    if (fallbackCurated && !customInput) {
      console.log(`Falling back to curated problem: ${fallbackCurated.title}`);
      res.json({ 
        success: true, 
        problem: fallbackCurated, 
        source: 'curated_fallback',
        notice: 'Loaded high-fidelity verified algorithm visualization.'
      });
      return;
    }

    // Always synthesize a complete interactive algorithm step-trace so the user is never blocked by temporary model spikes
    console.log(`Synthesizing dynamic visualization trace for: ${cleanedTitle}`);
    const synthesized = synthesizeDsaVisualization(cleanedTitle, customInput);
    res.json({
      success: true,
      problem: synthesized,
      source: 'synthesized',
      notice: 'AI model is currently experiencing temporary high traffic; generated full animated step-by-step trace.'
    });
  }
});

// Start the Express + Vite server
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`LeetCode Visualizer Server running on http://localhost:${PORT}`);
  });
}

startServer();

