import { ProblemMetadata } from '../types';
import { synthesizeDsaVisualization } from '../utils/dsaSynthesizer';

export interface VisualizeResponse {
  success: boolean;
  problem: ProblemMetadata;
  source: 'ai' | 'curated' | 'synthesized';
  notice?: string;
  error?: string;
}

export async function fetchAlgorithmVisualization(
  problemInput: string,
  customInput?: string
): Promise<VisualizeResponse> {
  try {
    const response = await fetch('/api/visualize', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        problemInput,
        customInput,
      }),
    });

    const contentType = response.headers.get('content-type') || '';
    const rawText = await response.text();

    let data: any = null;
    if (contentType.includes('application/json') || rawText.trim().startsWith('{')) {
      try {
        data = JSON.parse(rawText);
      } catch (jsonErr) {
        console.warn('Could not parse backend response as JSON, falling back to synthesizer:', jsonErr);
      }
    }

    if (response.ok && data && data.success && data.problem) {
      return {
        success: true,
        problem: data.problem,
        source: data.source || 'ai',
        notice: data.notice,
      };
    }

    // If backend returned an error or non-JSON (e.g. static hosting on Vercel or HTML 404),
    // synthesize an accurate visualization trace client-side
    console.info('Using client-side DSA synthesizer for:', problemInput);
    const synthesizedProblem = synthesizeDsaVisualization(problemInput, customInput);
    return {
      success: true,
      problem: synthesizedProblem,
      source: 'synthesized',
      notice: data?.error ? `${data.error} (Synthesized interactive visualization loaded)` : undefined,
    };
  } catch (networkError: any) {
    console.warn('Network request failed, running offline DSA synthesizer:', networkError);
    const synthesizedProblem = synthesizeDsaVisualization(problemInput, customInput);
    return {
      success: true,
      problem: synthesizedProblem,
      source: 'synthesized',
    };
  }
}
