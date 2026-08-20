import { ProblemMetadata } from '../types';

export const CURATED_PROBLEMS: ProblemMetadata[] = [
  {
    id: 'two-sum',
    number: 1,
    title: 'Two Sum',
    difficulty: 'Easy',
    category: 'Arrays & Hashing',
    tags: ['Array', 'Hash Table'],
    url: 'https://leetcode.com/problems/two-sum/',
    description: 'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target. You may assume that each input would have exactly one solution.',
    sampleInput: 'nums = [2, 7, 11, 15], target = 9',
    sampleOutput: '[0, 1]',
    constraints: ['2 <= nums.length <= 10^4', '-10^9 <= nums[i] <= 10^9', 'Exactly one valid answer exists'],
    timeComplexity: 'O(n)',
    timeComplexityDetails: 'We iterate through the array of length n once. Each hash map lookup and insertion is O(1) on average.',
    spaceComplexity: 'O(n)',
    spaceComplexityDetails: 'In the worst case, we store up to n elements in the hash map before finding the pair.',
    keyPattern: 'Complement Hash Map Lookup',
    approaches: [
      {
        name: 'One-Pass Hash Map',
        description: 'Store each number\'s index in a hash map as we iterate. For each number, check if target - num exists.',
        isOptimal: true,
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)'
      },
      {
        name: 'Brute Force (Nested Loops)',
        description: 'Check every pair of elements with two nested loops to see if their sum equals target.',
        isOptimal: false,
        timeComplexity: 'O(n²)',
        spaceComplexity: 'O(1)'
      }
    ],
    codeSnippets: {
      python: `def twoSum(nums: list[int], target: int) -> list[int]:
    prev_map = {}  # val -> index
    for i, num in enumerate(nums):
        diff = target - num
        if diff in prev_map:
            return [prev_map[diff], i]
        prev_map[num] = i
    return []`,
      javascript: `function twoSum(nums, target) {
  const prevMap = new Map(); // val -> index
  for (let i = 0; i < nums.length; i++) {
    const diff = target - nums[i];
    if (prevMap.has(diff)) {
      return [prevMap.get(diff), i];
    }
    prevMap.set(nums[i], i);
  }
  return [];
}`,
      java: `public int[] twoSum(int[] nums, int target) {
    Map<Integer, Integer> prevMap = new HashMap<>();
    for (int i = 0; i < nums.length; i++) {
        int diff = target - nums[i];
        if (prevMap.containsKey(diff)) {
            return new int[]{prevMap.get(diff), i};
        }
        prevMap.put(nums[i], i);
    }
    return new int[]{};
}`,
      cpp: `vector<int> twoSum(vector<int>& nums, int target) {
    unordered_map<int, int> prevMap;
    for (int i = 0; i < nums.size(); i++) {
        int diff = target - nums[i];
        if (prevMap.count(diff)) {
            return {prevMap[diff], i};
        }
        prevMap[nums[i]] = i;
    }
    return {};
}`
    },
    steps: [
      {
        stepNumber: 1,
        title: 'Initialize Empty Hash Map',
        explanation: 'We create an empty hash map (prev_map) to store numbers we have seen and their corresponding indices. Target = 9.',
        codeLine: 2,
        badgeStatus: 'initial',
        visualState: {
          primaryType: 'array',
          array: [
            { id: 0, value: 2, state: 'default', annotation: 'idx 0' },
            { id: 1, value: 7, state: 'default', annotation: 'idx 1' },
            { id: 2, value: 11, state: 'default', annotation: 'idx 2' },
            { id: 3, value: 15, state: 'default', annotation: 'idx 3' }
          ],
          pointers: [{ name: 'i', index: 0, color: '#3b82f6', label: 'i=0 (num=2)' }],
          hashMap: []
        },
        variables: [
          { name: 'i', value: 0, type: 'number', changed: true },
          { name: 'num', value: 2, type: 'number', changed: true },
          { name: 'target', value: 9, type: 'number' },
          { name: 'diff', value: 'null', type: 'string' },
          { name: 'prev_map', value: {}, type: 'object' }
        ],
        audioNarration: 'We start with an empty hash map. Target is 9.'
      },
      {
        stepNumber: 2,
        title: 'Calculate Complement for nums[0] = 2',
        explanation: 'For i = 0, num = 2. The required complement is diff = 9 - 2 = 7. We check if 7 is in prev_map.',
        codeLine: 4,
        badgeStatus: 'calculating',
        visualState: {
          primaryType: 'array',
          array: [
            { id: 0, value: 2, state: 'active', annotation: 'target-2=7' },
            { id: 1, value: 7, state: 'default' },
            { id: 2, value: 11, state: 'default' },
            { id: 3, value: 15, state: 'default' }
          ],
          pointers: [{ name: 'i', index: 0, color: '#3b82f6', label: 'num=2' }],
          hashMap: []
        },
        variables: [
          { name: 'i', value: 0, type: 'number' },
          { name: 'num', value: 2, type: 'number' },
          { name: 'diff', value: 7, type: 'number', changed: true },
          { name: 'prev_map', value: {}, type: 'object' }
        ],
        audioNarration: 'At index 0, value is 2. The complement needed is 9 minus 2 which is 7.'
      },
      {
        stepNumber: 3,
        title: 'Complement 7 Not Found -> Store 2 in Map',
        explanation: '7 is not yet in our hash map. We save nums[0] = 2 with its index 0 into prev_map: { 2: 0 }.',
        codeLine: 7,
        badgeStatus: 'decision',
        visualState: {
          primaryType: 'array',
          array: [
            { id: 0, value: 2, state: 'matched', annotation: 'saved in map' },
            { id: 1, value: 7, state: 'default' },
            { id: 2, value: 11, state: 'default' },
            { id: 3, value: 15, state: 'default' }
          ],
          pointers: [{ name: 'i', index: 0, color: '#3b82f6', label: 'saved' }],
          hashMap: [{ key: 2, value: 0, state: 'new' }]
        },
        variables: [
          { name: 'i', value: 0, type: 'number' },
          { name: 'prev_map', value: { '2': 0 }, type: 'object', changed: true }
        ],
        audioNarration: '7 is not found in the map, so we record value 2 with index 0 into our hash map.'
      },
      {
        stepNumber: 4,
        title: 'Move to Index 1 (num = 7) & Check Complement',
        explanation: 'Next, i = 1, num = 7. Complement is diff = 9 - 7 = 2. We search our map for 2.',
        codeLine: 4,
        badgeStatus: 'calculating',
        visualState: {
          primaryType: 'array',
          array: [
            { id: 0, value: 2, state: 'default', annotation: 'in map' },
            { id: 1, value: 7, state: 'active', annotation: 'target-7=2' },
            { id: 2, value: 11, state: 'default' },
            { id: 3, value: 15, state: 'default' }
          ],
          pointers: [{ name: 'i', index: 1, color: '#3b82f6', label: 'i=1 (num=7)' }],
          hashMap: [{ key: 2, value: 0, state: 'highlight' }]
        },
        variables: [
          { name: 'i', value: 1, type: 'number', changed: true },
          { name: 'num', value: 7, type: 'number', changed: true },
          { name: 'diff', value: 2, type: 'number', changed: true },
          { name: 'prev_map', value: { '2': 0 }, type: 'object' }
        ],
        audioNarration: 'At index 1, value is 7. Required complement is 2. We check our map.'
      },
      {
        stepNumber: 5,
        title: 'Match Found! Return [0, 1]',
        explanation: 'Complement 2 exists in prev_map at index 0! We immediately return [prev_map[2], 1] = [0, 1]. Solution found in O(N) time!',
        codeLine: 6,
        badgeStatus: 'success',
        visualState: {
          primaryType: 'array',
          array: [
            { id: 0, value: 2, state: 'result', annotation: 'Match! (Index 0)' },
            { id: 1, value: 7, state: 'result', annotation: 'Match! (Index 1)' },
            { id: 2, value: 11, state: 'eliminated' },
            { id: 3, value: 15, state: 'eliminated' }
          ],
          pointers: [
            { name: 'Pair 1', index: 0, color: '#10b981', label: 'prev_map[2]=0' },
            { name: 'Pair 2', index: 1, color: '#10b981', label: 'current i=1' }
          ],
          hashMap: [{ key: 2, value: 0, state: 'match' }]
        },
        variables: [
          { name: 'result', value: [0, 1], type: 'array', changed: true },
          { name: 'sum', value: '2 + 7 = 9 (Target)', type: 'string' }
        ],
        audioNarration: '2 is in our map with index 0. We return indices 0 and 1. Target 9 is achieved!'
      }
    ]
  },
  {
    id: 'trapping-rain-water',
    number: 42,
    title: 'Trapping Rain Water',
    difficulty: 'Hard',
    category: 'Two Pointers',
    tags: ['Array', 'Two Pointers', 'Dynamic Programming', 'Stack', 'Monotonic Stack'],
    url: 'https://leetcode.com/problems/trapping-rain-water/',
    description: 'Given n non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining.',
    sampleInput: 'height = [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]',
    sampleOutput: '6',
    constraints: ['n == height.length', '1 <= n <= 2 * 10^4', '0 <= height[i] <= 10^5'],
    timeComplexity: 'O(n)',
    timeComplexityDetails: 'Two pointers move inward meeting in the middle, processing every bar exactly once.',
    spaceComplexity: 'O(1)',
    spaceComplexityDetails: 'Only four variables (left, right, max_left, max_right) are tracked in constant memory.',
    keyPattern: 'Inward Two Pointers with Bound Tracking',
    approaches: [
      {
        name: 'Two Pointers (Optimal)',
        description: 'Maintain left and right pointers and their respective running maximums. The smaller max bound dictates water trapped.',
        isOptimal: true,
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)'
      },
      {
        name: 'Dynamic Programming (Prefix/Suffix Max)',
        description: 'Precompute max_left array and max_right array, then water at i is min(max_left[i], max_right[i]) - height[i].',
        isOptimal: false,
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)'
      }
    ],
    codeSnippets: {
      python: `def trap(height: list[int]) -> int:
    if not height: return 0
    l, r = 0, len(height) - 1
    leftMax, rightMax = height[l], height[r]
    res = 0
    while l < r:
        if leftMax < rightMax:
            l += 1
            leftMax = max(leftMax, height[l])
            res += leftMax - height[l]
        else:
            r -= 1
            rightMax = max(rightMax, height[r])
            res += rightMax - height[r]
    return res`,
      javascript: `function trap(height) {
  let l = 0, r = height.length - 1;
  let leftMax = height[l], rightMax = height[r];
  let res = 0;
  while (l < r) {
    if (leftMax < rightMax) {
      l++;
      leftMax = Math.max(leftMax, height[l]);
      res += leftMax - height[l];
    } else {
      r--;
      rightMax = Math.max(rightMax, height[r]);
      res += rightMax - height[r];
    }
  }
  return res;
}`,
      java: `public int trap(int[] height) {
    int l = 0, r = height.length - 1;
    int leftMax = height[l], rightMax = height[r];
    int res = 0;
    while (l < r) {
        if (leftMax < rightMax) {
            l++;
            leftMax = Math.max(leftMax, height[l]);
            res += leftMax - height[l];
        } else {
            r--;
            rightMax = Math.max(rightMax, height[r]);
            res += rightMax - height[r];
        }
    }
    return res;
}`,
      cpp: `int trap(vector<int>& height) {
    int l = 0, r = height.size() - 1;
    int leftMax = height[l], rightMax = height[r];
    int res = 0;
    while (l < r) {
        if (leftMax < rightMax) {
            l++;
            leftMax = max(leftMax, height[l]);
            res += leftMax - height[l];
        } else {
            r--;
            rightMax = max(rightMax, height[r]);
            res += rightMax - height[r];
        }
    }
    return res;
}`
    },
    steps: [
      {
        stepNumber: 1,
        title: 'Initialize Left and Right Pointers',
        explanation: 'Initialize left pointer l=0, right pointer r=5. Set leftMax = height[0] = 0, rightMax = height[5] = 1, res = 0.',
        codeLine: 3,
        badgeStatus: 'initial',
        visualState: {
          primaryType: 'array',
          array: [
            { id: 0, value: 0, subValue: 'h:0', state: 'active', annotation: 'l=0' },
            { id: 1, value: 2, subValue: 'h:2', state: 'default' },
            { id: 2, value: 0, subValue: 'h:0', state: 'default' },
            { id: 3, value: 1, subValue: 'h:1', state: 'default' },
            { id: 4, value: 3, subValue: 'h:3', state: 'default' },
            { id: 5, value: 1, subValue: 'h:1', state: 'active', annotation: 'r=5' }
          ],
          pointers: [
            { name: 'L', index: 0, color: '#3b82f6', label: 'leftMax=0' },
            { name: 'R', index: 5, color: '#ec4899', label: 'rightMax=1' }
          ]
        },
        variables: [
          { name: 'l', value: 0, type: 'number' },
          { name: 'r', value: 5, type: 'number' },
          { name: 'leftMax', value: 0, type: 'number' },
          { name: 'rightMax', value: 1, type: 'number' },
          { name: 'res (water)', value: 0, type: 'number' }
        ],
        audioNarration: 'Initialize left pointer at 0 and right pointer at 5 with initial maximum heights.'
      },
      {
        stepNumber: 2,
        title: 'leftMax < rightMax -> Advance L to 1',
        explanation: 'leftMax (0) < rightMax (1), so left side is the bottleneck. Increment l to 1. height[1] = 2. Update leftMax = max(0, 2) = 2.',
        codeLine: 8,
        badgeStatus: 'calculating',
        visualState: {
          primaryType: 'array',
          array: [
            { id: 0, value: 0, subValue: 'h:0', state: 'eliminated' },
            { id: 1, value: 2, subValue: 'h:2', state: 'active', annotation: 'new leftMax=2' },
            { id: 2, value: 0, subValue: 'h:0', state: 'default' },
            { id: 3, value: 1, subValue: 'h:1', state: 'default' },
            { id: 4, value: 3, subValue: 'h:3', state: 'default' },
            { id: 5, value: 1, subValue: 'h:1', state: 'default' }
          ],
          pointers: [
            { name: 'L', index: 1, color: '#3b82f6', label: 'leftMax=2' },
            { name: 'R', index: 5, color: '#ec4899', label: 'rightMax=1' }
          ]
        },
        variables: [
          { name: 'l', value: 1, type: 'number', changed: true },
          { name: 'leftMax', value: 2, type: 'number', changed: true },
          { name: 'waterAdded', value: '2 - 2 = 0', type: 'string' },
          { name: 'res', value: 0, type: 'number' }
        ],
        audioNarration: 'Since leftMax is less than rightMax, we advance left pointer to index 1 and update leftMax to 2.'
      },
      {
        stepNumber: 3,
        title: 'leftMax >= rightMax -> Advance R to 4',
        explanation: 'leftMax (2) >= rightMax (1), so right side is the bottleneck. Decrement r to 4. height[4] = 3. Update rightMax = max(1, 3) = 3.',
        codeLine: 13,
        badgeStatus: 'calculating',
        visualState: {
          primaryType: 'array',
          array: [
            { id: 0, value: 0, subValue: 'h:0', state: 'eliminated' },
            { id: 1, value: 2, subValue: 'h:2', state: 'default' },
            { id: 2, value: 0, subValue: 'h:0', state: 'default' },
            { id: 3, value: 1, subValue: 'h:1', state: 'default' },
            { id: 4, value: 3, subValue: 'h:3', state: 'active', annotation: 'new rightMax=3' },
            { id: 5, value: 1, subValue: 'h:1', state: 'eliminated' }
          ],
          pointers: [
            { name: 'L', index: 1, color: '#3b82f6', label: 'leftMax=2' },
            { name: 'R', index: 4, color: '#ec4899', label: 'rightMax=3' }
          ]
        },
        variables: [
          { name: 'r', value: 4, type: 'number', changed: true },
          { name: 'rightMax', value: 3, type: 'number', changed: true },
          { name: 'waterAdded', value: '3 - 3 = 0', type: 'string' },
          { name: 'res', value: 0, type: 'number' }
        ],
        audioNarration: 'Now rightMax is smaller, so decrement right pointer to 4. rightMax becomes 3.'
      },
      {
        stepNumber: 4,
        title: 'leftMax < rightMax -> Advance L to 2 (Trap 2 Units)',
        explanation: 'leftMax (2) < rightMax (3). Advance l to 2. height[2] = 0. Water trapped = leftMax - height[2] = 2 - 0 = 2 units! res becomes 2.',
        codeLine: 9,
        badgeStatus: 'success',
        visualState: {
          primaryType: 'array',
          array: [
            { id: 0, value: 0, subValue: 'h:0', state: 'eliminated' },
            { id: 1, value: 2, subValue: 'h:2', state: 'default' },
            { id: 2, value: 0, subValue: 'h:0 + 💧2', state: 'result', annotation: '+2 water!' },
            { id: 3, value: 1, subValue: 'h:1', state: 'default' },
            { id: 4, value: 3, subValue: 'h:3', state: 'default' },
            { id: 5, value: 1, subValue: 'h:1', state: 'eliminated' }
          ],
          pointers: [
            { name: 'L', index: 2, color: '#3b82f6', label: 'Trapping Water' },
            { name: 'R', index: 4, color: '#ec4899', label: 'rightMax=3' }
          ]
        },
        variables: [
          { name: 'l', value: 2, type: 'number', changed: true },
          { name: 'waterTrapped', value: '2 - 0 = 2', type: 'string', changed: true },
          { name: 'res', value: 2, type: 'number', changed: true }
        ],
        audioNarration: 'At index 2 with height 0, the water trapped is leftMax 2 minus 0, adding 2 units of water.'
      },
      {
        stepNumber: 5,
        title: 'Advance L to 3 (Trap 1 Unit) & Finalize Result',
        explanation: 'Advance l to 3. height[3] = 1. Water trapped = leftMax - height[3] = 2 - 1 = 1 unit. Total trapped water = 3 units! Pointers meet at r=4.',
        codeLine: 9,
        badgeStatus: 'done',
        visualState: {
          primaryType: 'array',
          array: [
            { id: 0, value: 0, subValue: 'h:0', state: 'eliminated' },
            { id: 1, value: 2, subValue: 'h:2', state: 'default' },
            { id: 2, value: 0, subValue: '💧2 water', state: 'result' },
            { id: 3, value: 1, subValue: '💧1 water', state: 'result', annotation: '+1 water!' },
            { id: 4, value: 3, subValue: 'h:3', state: 'default' },
            { id: 5, value: 1, subValue: 'h:1', state: 'eliminated' }
          ],
          pointers: [
            { name: 'L & R meet', index: 4, color: '#10b981', label: 'Completed' }
          ]
        },
        variables: [
          { name: 'Total Trapped Water', value: 3, type: 'number', changed: true },
          { name: 'Status', value: 'Pointers meet, Algorithm finished', type: 'string' }
        ],
        audioNarration: 'Total trapped water calculated is 3 units. The two pointer algorithm completes in linear time.'
      }
    ]
  },
  {
    id: 'valid-parentheses',
    number: 20,
    title: 'Valid Parentheses',
    difficulty: 'Easy',
    category: 'Stack',
    tags: ['String', 'Stack'],
    url: 'https://leetcode.com/problems/valid-parentheses/',
    description: 'Given a string s containing just the characters \'(\', \')\', \'{\', \'}\', \'[\' and \']\', determine if the input string is valid. Brackets must close in correct order.',
    sampleInput: 's = "({[]})"',
    sampleOutput: 'true',
    constraints: ['1 <= s.length <= 10^4', 's consists of parentheses only: ()[]{}'],
    timeComplexity: 'O(n)',
    timeComplexityDetails: 'We scan through each character of the string of length n once. Stack push and pop are O(1).',
    spaceComplexity: 'O(n)',
    spaceComplexityDetails: 'In the worst case (e.g. "((("), the stack holds up to n characters.',
    keyPattern: 'LIFO Monotonic Matching Stack',
    approaches: [
      {
        name: 'Stack Matching',
        description: 'Push opening brackets onto stack. When encountering a closing bracket, pop from stack and verify matching type.',
        isOptimal: true,
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)'
      }
    ],
    codeSnippets: {
      python: `def isValid(s: str) -> bool:
    stack = []
    close_to_open = {")": "(", "}": "{", "]": "["}
    
    for c in s:
        if c in close_to_open:
            if stack and stack[-1] == close_to_open[c]:
                stack.pop()
            else:
                return False
        else:
            stack.append(c)
            
    return len(stack) == 0`,
      javascript: `function isValid(s) {
  const stack = [];
  const map = { ')': '(', '}': '{', ']': '[' };
  for (const c of s) {
    if (map[c]) {
      if (stack.length > 0 && stack[stack.length - 1] === map[c]) {
        stack.pop();
      } else {
        return false;
      }
    } else {
      stack.push(c);
    }
  }
  return stack.length === 0;
}`,
      java: `public boolean isValid(String s) {
    Deque<Character> stack = new ArrayDeque<>();
    Map<Character, Character> map = Map.of(')', '(', '}', '{', ']', '[');
    for (char c : s.toCharArray()) {
        if (map.containsKey(c)) {
            if (!stack.isEmpty() && stack.peek() == map.get(c)) {
                stack.pop();
            } else {
                return false;
            }
        } else {
            stack.push(c);
        }
    }
    return stack.isEmpty();
}`,
      cpp: `bool isValid(string s) {
    stack<char> st;
    unordered_map<char, char> mp = {{')','('}, {'}','{'}, {']','['}};
    for (char c : s) {
        if (mp.count(c)) {
            if (!st.empty() && st.top() == mp[c]) {
                st.pop();
            } else {
                return false;
            }
        } else {
            st.push(c);
        }
    }
    return st.empty();
}`
    },
    steps: [
      {
        stepNumber: 1,
        title: 'Push "(" onto Stack',
        explanation: 'Character at index 0 is "(". It is an opening bracket, so we push it onto the stack.',
        codeLine: 12,
        badgeStatus: 'initial',
        visualState: {
          primaryType: 'stack',
          array: [
            { id: 0, value: '(', state: 'active', annotation: 'idx 0' },
            { id: 1, value: '{', state: 'default' },
            { id: 2, value: '[', state: 'default' },
            { id: 3, value: ']', state: 'default' },
            { id: 4, value: '}', state: 'default' },
            { id: 5, value: ')', state: 'default' }
          ],
          pointers: [{ name: 'curr', index: 0, color: '#3b82f6', label: 'char: (' }],
          stack: [{ id: 's0', value: '(', state: 'active', annotation: 'top' }]
        },
        variables: [
          { name: 'char', value: '(', type: 'string' },
          { name: 'stack', value: ['('], type: 'array', changed: true }
        ],
        audioNarration: 'We read opening parenthesis and push it to stack.'
      },
      {
        stepNumber: 2,
        title: 'Push "{" and "[" onto Stack',
        explanation: 'Read "{" at index 1 and "[" at index 2. Both are opening brackets, pushed onto the stack in LIFO order.',
        codeLine: 12,
        badgeStatus: 'calculating',
        visualState: {
          primaryType: 'stack',
          array: [
            { id: 0, value: '(', state: 'eliminated' },
            { id: 1, value: '{', state: 'eliminated' },
            { id: 2, value: '[', state: 'active', annotation: 'idx 2' },
            { id: 3, value: ']', state: 'default' },
            { id: 4, value: '}', state: 'default' },
            { id: 5, value: ')', state: 'default' }
          ],
          pointers: [{ name: 'curr', index: 2, color: '#3b82f6', label: 'char: [' }],
          stack: [
            { id: 's0', value: '(', state: 'default' },
            { id: 's1', value: '{', state: 'default' },
            { id: 's2', value: '[', state: 'active', annotation: 'top' }
          ]
        },
        variables: [
          { name: 'stack', value: ['(', '{', '['], type: 'array', changed: true },
          { name: 'stack.top', value: '[', type: 'string' }
        ],
        audioNarration: 'Next we push open brace and open bracket onto stack.'
      },
      {
        stepNumber: 3,
        title: 'Closing "]" Matches Top "[" -> Pop Stack',
        explanation: 'Read closing bracket "]" at index 3. Top of stack is "[", which matches! We pop "[" off the stack.',
        codeLine: 8,
        badgeStatus: 'success',
        visualState: {
          primaryType: 'stack',
          array: [
            { id: 0, value: '(', state: 'eliminated' },
            { id: 1, value: '{', state: 'eliminated' },
            { id: 2, value: '[', state: 'matched' },
            { id: 3, value: ']', state: 'matched', annotation: 'Matched [' },
            { id: 4, value: '}', state: 'default' },
            { id: 5, value: ')', state: 'default' }
          ],
          pointers: [{ name: 'curr', index: 3, color: '#10b981', label: 'Match!' }],
          stack: [
            { id: 's0', value: '(', state: 'default' },
            { id: 's1', value: '{', state: 'active', annotation: 'top' }
          ]
        },
        variables: [
          { name: 'matchedPair', value: '[]', type: 'string' },
          { name: 'stack', value: ['(', '{'], type: 'array', changed: true }
        ],
        audioNarration: 'Encountering closing square bracket matches the top square bracket. We pop it.'
      },
      {
        stepNumber: 4,
        title: 'Match "}" and ")" Sequentially',
        explanation: 'Next, "}" matches and pops "{", then ")" matches and pops "(". Stack is now empty!',
        codeLine: 8,
        badgeStatus: 'success',
        visualState: {
          primaryType: 'stack',
          array: [
            { id: 0, value: '(', state: 'matched' },
            { id: 1, value: '{', state: 'matched' },
            { id: 2, value: '[', state: 'matched' },
            { id: 3, value: ']', state: 'matched' },
            { id: 4, value: '}', state: 'matched' },
            { id: 5, value: ')', state: 'matched', annotation: 'All Matched!' }
          ],
          pointers: [{ name: 'curr', index: 5, color: '#10b981', label: 'Done' }],
          stack: []
        },
        variables: [
          { name: 'stack', value: [], type: 'array', changed: true },
          { name: 'stack.empty', value: true, type: 'boolean' }
        ],
        audioNarration: 'All pairs match in reverse order. Stack is empty.'
      },
      {
        stepNumber: 5,
        title: 'Validation Success: Return true',
        explanation: 'All characters processed and the stack is completely empty. The parentheses string is valid!',
        codeLine: 14,
        badgeStatus: 'done',
        visualState: {
          primaryType: 'stack',
          array: [
            { id: 0, value: '(', state: 'result' },
            { id: 1, value: '{', state: 'result' },
            { id: 2, value: '[', state: 'result' },
            { id: 3, value: ']', state: 'result' },
            { id: 4, value: '}', state: 'result' },
            { id: 5, value: ')', state: 'result' }
          ],
          stack: []
        },
        variables: [
          { name: 'result', value: true, type: 'boolean', changed: true }
        ],
        audioNarration: 'String is completely valid, returning true.'
      }
    ]
  },
  {
    id: 'longest-substring-without-repeating-characters',
    number: 3,
    title: 'Longest Substring Without Repeating Characters',
    difficulty: 'Medium',
    category: 'Sliding Window',
    tags: ['Hash Table', 'String', 'Sliding Window'],
    url: 'https://leetcode.com/problems/longest-substring-without-repeating-characters/',
    description: 'Given a string s, find the length of the longest substring without repeating characters.',
    sampleInput: 's = "abcabcbb"',
    sampleOutput: '3 (substring "abc")',
    constraints: ['0 <= s.length <= 5 * 10^4', 's consists of English letters, digits, symbols and spaces.'],
    timeComplexity: 'O(n)',
    timeComplexityDetails: 'Both left and right window pointers move forward across the string at most n times.',
    spaceComplexity: 'O(min(m, n))',
    spaceComplexityDetails: 'Size of the hash set / map bounded by the alphabet size m.',
    keyPattern: 'Dynamic Sliding Window with Frequency Set',
    approaches: [
      {
        name: 'Sliding Window + Hash Set',
        description: 'Expand right pointer while adding characters to set. When duplicate found, shrink from left until duplicate removed.',
        isOptimal: true,
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(min(m, n))'
      }
    ],
    codeSnippets: {
      python: `def lengthOfLongestSubstring(s: str) -> int:
    char_set = set()
    l = 0
    res = 0
    
    for r in range(len(s)):
        while s[r] in char_set:
            char_set.remove(s[l])
            l += 1
        char_set.add(s[r])
        res = max(res, r - l + 1)
        
    return res`,
      javascript: `function lengthOfLongestSubstring(s) {
  const set = new Set();
  let l = 0, res = 0;
  for (let r = 0; r < s.length; r++) {
    while (set.has(s[r])) {
      set.delete(s[l]);
      l++;
    }
    set.add(s[r]);
    res = Math.max(res, r - l + 1);
  }
  return res;
}`,
      java: `public int lengthOfLongestSubstring(String s) {
    Set<Character> set = new HashSet<>();
    int l = 0, res = 0;
    for (int r = 0; r < s.length(); r++) {
        while (set.contains(s.charAt(r))) {
            set.remove(s.charAt(l));
            l++;
        }
        set.add(s.charAt(r));
        res = Math.max(res, r - l + 1);
    }
    return res;
}`,
      cpp: `int lengthOfLongestSubstring(string s) {
    unordered_set<char> st;
    int l = 0, res = 0;
    for (int r = 0; r < s.length(); r++) {
        while (st.count(s[r])) {
            st.erase(s[l]);
            l++;
        }
        st.insert(s[r]);
        res = max(res, r - l + 1);
    }
    return res;
}`
    },
    steps: [
      {
        stepNumber: 1,
        title: 'Initialize Sliding Window at Index 0 ("a")',
        explanation: 'Start sliding window with left pointer l=0, right pointer r=0. Add "a" to char_set. Current window length = 1 ("a").',
        codeLine: 9,
        badgeStatus: 'initial',
        visualState: {
          primaryType: 'sliding_window',
          array: [
            { id: 0, value: 'a', state: 'active' },
            { id: 1, value: 'b', state: 'default' },
            { id: 2, value: 'c', state: 'default' },
            { id: 3, value: 'a', state: 'default' },
            { id: 4, value: 'b', state: 'default' },
            { id: 5, value: 'c', state: 'default' }
          ],
          window: { startIndex: 0, endIndex: 0, label: 'Window: "a" (len 1)' },
          pointers: [
            { name: 'L', index: 0, color: '#3b82f6' },
            { name: 'R', index: 0, color: '#10b981' }
          ],
          hashSet: ['a']
        },
        variables: [
          { name: 'l', value: 0, type: 'number' },
          { name: 'r', value: 0, type: 'number' },
          { name: 'window', value: '"a"', type: 'string' },
          { name: 'maxLen', value: 1, type: 'number', changed: true }
        ],
        audioNarration: 'Start window at index 0 with character a.'
      },
      {
        stepNumber: 2,
        title: 'Expand Window to r=2 ("abc")',
        explanation: 'Expand right pointer to 1 (\'b\') then 2 (\'c\'). No duplicates found. char_set = {\'a\', \'b\', \'c\'}. maxLen = 3.',
        codeLine: 10,
        badgeStatus: 'calculating',
        visualState: {
          primaryType: 'sliding_window',
          array: [
            { id: 0, value: 'a', state: 'active' },
            { id: 1, value: 'b', state: 'active' },
            { id: 2, value: 'c', state: 'active' },
            { id: 3, value: 'a', state: 'default' },
            { id: 4, value: 'b', state: 'default' },
            { id: 5, value: 'c', state: 'default' }
          ],
          window: { startIndex: 0, endIndex: 2, label: 'Window: "abc" (len 3)' },
          pointers: [
            { name: 'L', index: 0, color: '#3b82f6' },
            { name: 'R', index: 2, color: '#10b981' }
          ],
          hashSet: ['a', 'b', 'c']
        },
        variables: [
          { name: 'l', value: 0, type: 'number' },
          { name: 'r', value: 2, type: 'number', changed: true },
          { name: 'window', value: '"abc"', type: 'string', changed: true },
          { name: 'maxLen', value: 3, type: 'number', changed: true }
        ],
        audioNarration: 'Window expands to include b and c. Length is now 3.'
      },
      {
        stepNumber: 3,
        title: 'Duplicate "a" at r=3 -> Shrink Left Pointer',
        explanation: 'At r=3, s[3] = \'a\', which is already in set! Shrink window from left: remove s[0] = \'a\', advance l to 1.',
        codeLine: 7,
        badgeStatus: 'decision',
        visualState: {
          primaryType: 'sliding_window',
          array: [
            { id: 0, value: 'a', state: 'eliminated', annotation: 'removed' },
            { id: 1, value: 'b', state: 'active' },
            { id: 2, value: 'c', state: 'active' },
            { id: 3, value: 'a', state: 'active', annotation: 'new "a"' },
            { id: 4, value: 'b', state: 'default' },
            { id: 5, value: 'c', state: 'default' }
          ],
          window: { startIndex: 1, endIndex: 3, label: 'Window: "bca" (len 3)' },
          pointers: [
            { name: 'L', index: 1, color: '#3b82f6', label: 'l=1' },
            { name: 'R', index: 3, color: '#10b981', label: 'r=3' }
          ],
          hashSet: ['b', 'c', 'a']
        },
        variables: [
          { name: 'l', value: 1, type: 'number', changed: true },
          { name: 'r', value: 3, type: 'number' },
          { name: 'window', value: '"bca"', type: 'string', changed: true },
          { name: 'maxLen', value: 3, type: 'number' }
        ],
        audioNarration: 'Duplicate character a encountered. Shrink left pointer to remove old a.'
      },
      {
        stepNumber: 4,
        title: 'Scan Completes: Longest Length = 3',
        explanation: 'We continue through remaining characters. The maximum length without any repeats achieved is 3 ("abc").',
        codeLine: 12,
        badgeStatus: 'done',
        visualState: {
          primaryType: 'sliding_window',
          array: [
            { id: 0, value: 'a', state: 'result' },
            { id: 1, value: 'b', state: 'result' },
            { id: 2, value: 'c', state: 'result' },
            { id: 3, value: 'a', state: 'default' },
            { id: 4, value: 'b', state: 'default' },
            { id: 5, value: 'c', state: 'default' }
          ],
          window: { startIndex: 0, endIndex: 2, label: 'Optimal Substring: "abc" (3)' },
          hashSet: ['a', 'b', 'c']
        },
        variables: [
          { name: 'return res', value: 3, type: 'number', changed: true }
        ],
        audioNarration: 'Finished scanning. The longest substring length without repeating characters is 3.'
      }
    ]
  },
  {
    id: 'coin-change',
    number: 322,
    title: 'Coin Change',
    difficulty: 'Medium',
    category: 'Dynamic Programming',
    tags: ['Array', 'Dynamic Programming', 'Breadth-First Search'],
    url: 'https://leetcode.com/problems/coin-change/',
    description: 'Given an integer array coins representing coins of different denominations and an integer amount, return the fewest number of coins that you need to make up that amount.',
    sampleInput: 'coins = [1, 2, 5], amount = 11',
    sampleOutput: '3 (5 + 5 + 1)',
    constraints: ['1 <= coins.length <= 12', '1 <= coins[i] <= 2^31 - 1', '0 <= amount <= 10^4'],
    timeComplexity: 'O(amount * n)',
    timeComplexityDetails: 'For every amount from 1 to amount, we check each of the n coin denominations.',
    spaceComplexity: 'O(amount)',
    spaceComplexityDetails: 'A 1D DP table of size amount + 1 is maintained.',
    keyPattern: 'Bottom-Up Tabulation (Unbounded Knapsack)',
    approaches: [
      {
        name: 'Bottom-Up DP (Tabulation)',
        description: 'Build dp array where dp[i] = min(dp[i - c] + 1) for all c in coins where i >= c.',
        isOptimal: true,
        timeComplexity: 'O(amount * n)',
        spaceComplexity: 'O(amount)'
      }
    ],
    codeSnippets: {
      python: `def coinChange(coins: list[int], amount: int) -> int:
    dp = [float('inf')] * (amount + 1)
    dp[0] = 0
    
    for a in range(1, amount + 1):
        for c in coins:
            if a - c >= 0:
                dp[a] = min(dp[a], 1 + dp[a - c])
                
    return dp[amount] if dp[amount] != float('inf') else -1`,
      javascript: `function coinChange(coins, amount) {
  const dp = new Array(amount + 1).fill(Infinity);
  dp[0] = 0;
  for (let a = 1; a <= amount; a++) {
    for (const c of coins) {
      if (a - c >= 0) {
        dp[a] = Math.min(dp[a], 1 + dp[a - c]);
      }
    }
  }
  return dp[amount] === Infinity ? -1 : dp[amount];
}`,
      java: `public int coinChange(int[] coins, int amount) {
    int[] dp = new int[amount + 1];
    Arrays.fill(dp, amount + 1);
    dp[0] = 0;
    for (int a = 1; a <= amount; a++) {
        for (int c : coins) {
            if (a - c >= 0) {
                dp[a] = Math.min(dp[a], 1 + dp[a - c]);
            }
        }
    }
    return dp[amount] > amount ? -1 : dp[amount];
}`,
      cpp: `int coinChange(vector<int>& coins, int amount) {
    vector<int> dp(amount + 1, amount + 1);
    dp[0] = 0;
    for (int a = 1; a <= amount; a++) {
        for (int c : coins) {
            if (a - c >= 0) {
                dp[a] = min(dp[a], 1 + dp[a - c]);
            }
        }
    }
    return dp[amount] > amount ? -1 : dp[amount];
}`
    },
    steps: [
      {
        stepNumber: 1,
        title: 'Initialize DP Table with Base Case dp[0] = 0',
        explanation: 'Create array dp[0..11] filled with Infinity. Base case: dp[0] = 0 (0 coins needed for amount 0). Available coins: [1, 2, 5].',
        codeLine: 3,
        badgeStatus: 'initial',
        visualState: {
          primaryType: 'dp_table',
          dpRowLabels: ['amount: 0..11'],
          dpGrid: [
            [
              { row: 0, col: 0, value: 0, state: 'base_case', formula: 'Base: 0' },
              { row: 0, col: 1, value: '∞', state: 'default' },
              { row: 0, col: 2, value: '∞', state: 'default' },
              { row: 0, col: 3, value: '∞', state: 'default' },
              { row: 0, col: 4, value: '∞', state: 'default' },
              { row: 0, col: 5, value: '∞', state: 'default' },
              { row: 0, col: 6, value: '∞', state: 'default' },
              { row: 0, col: 7, value: '∞', state: 'default' },
              { row: 0, col: 8, value: '∞', state: 'default' },
              { row: 0, col: 9, value: '∞', state: 'default' },
              { row: 0, col: 10, value: '∞', state: 'default' },
              { row: 0, col: 11, value: '∞', state: 'target' }
            ]
          ],
          dpFormula: 'dp[a] = min(dp[a], 1 + dp[a - c])'
        },
        variables: [
          { name: 'coins', value: [1, 2, 5], type: 'array' },
          { name: 'amount', value: 11, type: 'number' },
          { name: 'dp[0]', value: 0, type: 'number', changed: true }
        ],
        audioNarration: 'We initialize dynamic programming table with base case dp of 0 equals 0.'
      },
      {
        stepNumber: 2,
        title: 'Compute dp[1] using coin 1',
        explanation: 'For amount 1: using coin 1 -> 1 + dp[1 - 1] = 1 + dp[0] = 1. So dp[1] = 1.',
        codeLine: 8,
        badgeStatus: 'calculating',
        visualState: {
          primaryType: 'dp_table',
          dpGrid: [
            [
              { row: 0, col: 0, value: 0, state: 'source', formula: 'source' },
              { row: 0, col: 1, value: 1, state: 'active', formula: '1 + dp[0] = 1' },
              { row: 0, col: 2, value: '∞', state: 'default' },
              { row: 0, col: 3, value: '∞', state: 'default' },
              { row: 0, col: 4, value: '∞', state: 'default' },
              { row: 0, col: 5, value: '∞', state: 'default' },
              { row: 0, col: 6, value: '∞', state: 'default' },
              { row: 0, col: 7, value: '∞', state: 'default' },
              { row: 0, col: 8, value: '∞', state: 'default' },
              { row: 0, col: 9, value: '∞', state: 'default' },
              { row: 0, col: 10, value: '∞', state: 'default' },
              { row: 0, col: 11, value: '∞', state: 'target' }
            ]
          ],
          dpFormula: 'dp[1] = 1 + dp[0] = 1'
        },
        variables: [
          { name: 'current amount a', value: 1, type: 'number' },
          { name: 'tested coin', value: 1, type: 'number' },
          { name: 'dp[1]', value: 1, type: 'number', changed: true }
        ],
        audioNarration: 'For amount 1, using coin 1 gives 1 plus dp 0, resulting in 1.'
      },
      {
        stepNumber: 3,
        title: 'Compute dp[5] using coin 5',
        explanation: 'For amount 5: using coin 5 -> 1 + dp[5 - 5] = 1 + dp[0] = 1 coin. dp[5] = 1.',
        codeLine: 8,
        badgeStatus: 'calculating',
        visualState: {
          primaryType: 'dp_table',
          dpGrid: [
            [
              { row: 0, col: 0, value: 0, state: 'source' },
              { row: 0, col: 1, value: 1, state: 'computed' },
              { row: 0, col: 2, value: 1, state: 'computed' },
              { row: 0, col: 3, value: 2, state: 'computed' },
              { row: 0, col: 4, value: 2, state: 'computed' },
              { row: 0, col: 5, value: 1, state: 'active', formula: '1 + dp[0] = 1' },
              { row: 0, col: 6, value: '∞', state: 'default' },
              { row: 0, col: 7, value: '∞', state: 'default' },
              { row: 0, col: 8, value: '∞', state: 'default' },
              { row: 0, col: 9, value: '∞', state: 'default' },
              { row: 0, col: 10, value: '∞', state: 'default' },
              { row: 0, col: 11, value: '∞', state: 'target' }
            ]
          ],
          dpFormula: 'dp[5] = min(dp[5-1]+1, dp[5-2]+1, 1+dp[0]) = 1'
        },
        variables: [
          { name: 'current amount a', value: 5, type: 'number' },
          { name: 'dp[5]', value: 1, type: 'number', changed: true }
        ],
        audioNarration: 'For amount 5, a single 5 coin achieves the minimum count of 1.'
      },
      {
        stepNumber: 4,
        title: 'Compute Target dp[11] = 3 Coins',
        explanation: 'For amount 11: using coin 5 -> 1 + dp[11 - 5] = 1 + dp[6] = 1 + 2 = 3 coins (5 + 5 + 1). Return 3!',
        codeLine: 10,
        badgeStatus: 'done',
        visualState: {
          primaryType: 'dp_table',
          dpGrid: [
            [
              { row: 0, col: 0, value: 0, state: 'computed' },
              { row: 0, col: 1, value: 1, state: 'optimal_path' },
              { row: 0, col: 2, value: 1, state: 'computed' },
              { row: 0, col: 3, value: 2, state: 'computed' },
              { row: 0, col: 4, value: 2, state: 'computed' },
              { row: 0, col: 5, value: 1, state: 'computed' },
              { row: 0, col: 6, value: 2, state: 'optimal_path' },
              { row: 0, col: 7, value: 2, state: 'computed' },
              { row: 0, col: 8, value: 3, state: 'computed' },
              { row: 0, col: 9, value: 3, state: 'computed' },
              { row: 0, col: 10, value: 2, state: 'computed' },
              { row: 0, col: 11, value: 3, state: 'target', formula: '1 + dp[6] = 3' }
            ]
          ],
          dpFormula: 'Optimal combination: 5 + 5 + 1 = 3 coins'
        },
        variables: [
          { name: 'dp[11]', value: 3, type: 'number', changed: true },
          { name: 'optimalCoins', value: [5, 5, 1], type: 'array' },
          { name: 'return', value: 3, type: 'number' }
        ],
        audioNarration: 'Amount 11 is solved using 3 coins: two 5s and one 1.'
      }
    ]
  },
  {
    id: 'reverse-linked-list',
    number: 206,
    title: 'Reverse Linked List',
    difficulty: 'Easy',
    category: 'Linked List',
    tags: ['Linked List', 'Recursion'],
    url: 'https://leetcode.com/problems/reverse-linked-list/',
    description: 'Given the head of a singly linked list, reverse the list, and return the reversed list.',
    sampleInput: 'head = [1, 2, 3, 4, 5]',
    sampleOutput: '[5, 4, 3, 2, 1]',
    constraints: ['The number of nodes in the list is the range [0, 5000]', '-5000 <= Node.val <= 5000'],
    timeComplexity: 'O(n)',
    timeComplexityDetails: 'We visit each node once and reverse its pointer.',
    spaceComplexity: 'O(1)',
    spaceComplexityDetails: 'We only maintain three pointer references: prev, curr, and next_temp.',
    keyPattern: 'Three-Pointer In-Place Inversion',
    approaches: [
      {
        name: 'Iterative 3-Pointer',
        description: 'Maintain prev (init null) and curr (init head). Save curr.next, redirect curr.next to prev, then advance prev and curr.',
        isOptimal: true,
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)'
      }
    ],
    codeSnippets: {
      python: `def reverseList(head: Optional[ListNode]) -> Optional[ListNode]:
    prev = None
    curr = head
    while curr:
        nxt = curr.next
        curr.next = prev
        prev = curr
        curr = nxt
    return prev`,
      javascript: `function reverseList(head) {
  let prev = null;
  let curr = head;
  while (curr !== null) {
    const next = curr.next;
    curr.next = prev;
    prev = curr;
    curr = next;
  }
  return prev;
}`,
      java: `public ListNode reverseList(ListNode head) {
    ListNode prev = null;
    ListNode curr = head;
    while (curr != null) {
        ListNode next = curr.next;
        curr.next = prev;
        prev = curr;
        curr = next;
    }
    return prev;
}`,
      cpp: `ListNode* reverseList(ListNode* head) {
    ListNode* prev = nullptr;
    ListNode* curr = head;
    while (curr != nullptr) {
        ListNode* next = curr->next;
        curr->next = prev;
        prev = curr;
        curr = next;
    }
    return prev;
}`
    },
    steps: [
      {
        stepNumber: 1,
        title: 'Initialize prev = null, curr = head (Node 1)',
        explanation: 'Initialize prev to null and curr to head node (value 1). Node 1 initially points to Node 2.',
        codeLine: 3,
        badgeStatus: 'initial',
        visualState: {
          primaryType: 'linked_list',
          linkedListNodes: [
            { id: '1', value: 1, nextId: '2', state: 'current', pointerLabels: ['curr', 'head'] },
            { id: '2', value: 2, nextId: '3', state: 'default' },
            { id: '3', value: 3, nextId: '4', state: 'default' },
            { id: '4', value: 4, nextId: '5', state: 'default' },
            { id: '5', value: 5, nextId: null, state: 'default' }
          ]
        },
        variables: [
          { name: 'prev', value: 'null', type: 'pointer' },
          { name: 'curr', value: 'Node(1)', type: 'pointer', changed: true }
        ],
        audioNarration: 'Initialize previous to null and current to head node 1.'
      },
      {
        stepNumber: 2,
        title: 'Save nxt = Node 2, Point Node 1 -> null',
        explanation: 'Save nxt = curr.next (Node 2). Reverse link: set curr.next = prev (null). Advance prev = Node 1, curr = Node 2.',
        codeLine: 6,
        badgeStatus: 'calculating',
        visualState: {
          primaryType: 'linked_list',
          linkedListNodes: [
            { id: '1', value: 1, nextId: null, state: 'swapping', pointerLabels: ['prev'] },
            { id: '2', value: 2, nextId: '3', state: 'current', pointerLabels: ['curr', 'nxt'] },
            { id: '3', value: 3, nextId: '4', state: 'default' },
            { id: '4', value: 4, nextId: '5', state: 'default' },
            { id: '5', value: 5, nextId: null, state: 'default' }
          ]
        },
        variables: [
          { name: 'prev', value: 'Node(1)', type: 'pointer', changed: true },
          { name: 'curr', value: 'Node(2)', type: 'pointer', changed: true }
        ],
        audioNarration: 'Save next pointer, reverse link of node 1 to null, then advance previous and current.'
      },
      {
        stepNumber: 3,
        title: 'Reverse Node 2 -> Node 1',
        explanation: 'Set curr.next (Node 2) to prev (Node 1). Advance prev = Node 2, curr = Node 3.',
        codeLine: 6,
        badgeStatus: 'calculating',
        visualState: {
          primaryType: 'linked_list',
          linkedListNodes: [
            { id: '1', value: 1, nextId: null, state: 'visited' },
            { id: '2', value: 2, nextId: '1', state: 'swapping', pointerLabels: ['prev'] },
            { id: '3', value: 3, nextId: '4', state: 'current', pointerLabels: ['curr'] },
            { id: '4', value: 4, nextId: '5', state: 'default' },
            { id: '5', value: 5, nextId: null, state: 'default' }
          ]
        },
        variables: [
          { name: 'prev', value: 'Node(2)', type: 'pointer', changed: true },
          { name: 'curr', value: 'Node(3)', type: 'pointer', changed: true }
        ],
        audioNarration: 'Reverse node 2 pointer to node 1.'
      },
      {
        stepNumber: 4,
        title: 'All Links Reversed -> Return prev (Node 5)',
        explanation: 'All nodes reversed. curr is now null. prev points to the new head of the reversed list (Node 5). Return prev!',
        codeLine: 9,
        badgeStatus: 'done',
        visualState: {
          primaryType: 'linked_list',
          linkedListNodes: [
            { id: '5', value: 5, nextId: '4', state: 'target', pointerLabels: ['new head'] },
            { id: '4', value: 4, nextId: '3', state: 'visited' },
            { id: '3', value: 3, nextId: '2', state: 'visited' },
            { id: '2', value: 2, nextId: '1', state: 'visited' },
            { id: '1', value: 1, nextId: null, state: 'visited', pointerLabels: ['tail -> null'] }
          ]
        },
        variables: [
          { name: 'curr', value: 'null', type: 'pointer' },
          { name: 'return prev', value: 'Node(5) -> 4 -> 3 -> 2 -> 1', type: 'string', changed: true }
        ],
        audioNarration: 'Linked list is fully reversed. Return previous which points to node 5.'
      }
    ]
  },
  {
    id: 'binary-search',
    number: 704,
    title: 'Binary Search',
    difficulty: 'Easy',
    category: 'Binary Search',
    tags: ['Array', 'Binary Search'],
    url: 'https://leetcode.com/problems/binary-search/',
    description: 'Given an array of integers nums which is sorted in ascending order, and an integer target, write a function to search target in nums. If target exists, then return its index. Otherwise, return -1.',
    sampleInput: 'nums = [-1, 0, 3, 5, 9, 12], target = 9',
    sampleOutput: '4',
    constraints: ['1 <= nums.length <= 10^4', '-10^4 < nums[i], target < 10^4', 'All integers in nums are unique', 'nums is sorted in ascending order.'],
    timeComplexity: 'O(log n)',
    timeComplexityDetails: 'Halves the search space on each iteration by comparing target against the middle element.',
    spaceComplexity: 'O(1)',
    spaceComplexityDetails: 'Only low, high, and mid integer variables are used.',
    keyPattern: 'Divide and Conquer with Middle Pivot',
    approaches: [
      {
        name: 'Iterative Binary Search',
        description: 'Maintain low and high pointers. Compute mid = low + (high - low) / 2. Shrink search space by half each round.',
        isOptimal: true,
        timeComplexity: 'O(log n)',
        spaceComplexity: 'O(1)'
      }
    ],
    codeSnippets: {
      python: `def search(nums: list[int], target: int) -> int:
    l, r = 0, len(nums) - 1
    while l <= r:
        mid = (l + r) // 2
        if nums[mid] == target:
            return mid
        elif nums[mid] < target:
            l = mid + 1
        else:
            r = mid - 1
    return -1`,
      javascript: `function search(nums, target) {
  let l = 0, r = nums.length - 1;
  while (l <= r) {
    const mid = Math.floor((l + r) / 2);
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) {
      l = mid + 1;
    } else {
      r = mid - 1;
    }
  }
  return -1;
}`,
      java: `public int search(int[] nums, int target) {
    int l = 0, r = nums.length - 1;
    while (l <= r) {
        int mid = l + (r - l) / 2;
        if (nums[mid] == target) return mid;
        if (nums[mid] < target) {
            l = mid + 1;
        } else {
            r = mid - 1;
        }
    }
    return -1;
}`,
      cpp: `int search(vector<int>& nums, int target) {
    int l = 0, r = nums.size() - 1;
    while (l <= r) {
        int mid = l + (r - l) / 2;
        if (nums[mid] == target) return mid;
        if (nums[mid] < target) {
            l = mid + 1;
        } else {
            r = mid - 1;
        }
    }
    return -1;
}`
    },
    steps: [
      {
        stepNumber: 1,
        title: 'Initial Bounds l=0, r=5, Calculate mid=2',
        explanation: 'Array is sorted. Set l = 0, r = 5. Calculate mid = (0 + 5) // 2 = 2. nums[mid] = nums[2] = 3. Target is 9.',
        codeLine: 4,
        badgeStatus: 'initial',
        visualState: {
          primaryType: 'array',
          array: [
            { id: 0, value: -1, state: 'default' },
            { id: 1, value: 0, state: 'default' },
            { id: 2, value: 3, state: 'pivot', annotation: 'mid (3 < 9)' },
            { id: 3, value: 5, state: 'default' },
            { id: 4, value: 9, state: 'default' },
            { id: 5, value: 12, state: 'default' }
          ],
          pointers: [
            { name: 'L', index: 0, color: '#3b82f6' },
            { name: 'MID', index: 2, color: '#f59e0b', label: 'mid=2 (val=3)' },
            { name: 'R', index: 5, color: '#ec4899' }
          ]
        },
        variables: [
          { name: 'l', value: 0, type: 'number' },
          { name: 'r', value: 5, type: 'number' },
          { name: 'mid', value: 2, type: 'number', changed: true },
          { name: 'nums[mid]', value: 3, type: 'number' },
          { name: 'target', value: 9, type: 'number' }
        ],
        audioNarration: 'Initialize left pointer at 0, right pointer at 5. Mid is at index 2 with value 3.'
      },
      {
        stepNumber: 2,
        title: 'nums[mid] = 3 < 9 -> Discard Left Half (l = mid + 1 = 3)',
        explanation: 'Since 3 < 9, target cannot be in indices 0..2. Move left pointer to mid + 1 = 3. Search range is now [3, 5].',
        codeLine: 8,
        badgeStatus: 'calculating',
        visualState: {
          primaryType: 'array',
          array: [
            { id: 0, value: -1, state: 'eliminated' },
            { id: 1, value: 0, state: 'eliminated' },
            { id: 2, value: 3, state: 'eliminated' },
            { id: 3, value: 5, state: 'default' },
            { id: 4, value: 9, state: 'default' },
            { id: 5, value: 12, state: 'default' }
          ],
          pointers: [
            { name: 'L', index: 3, color: '#3b82f6', label: 'l=3' },
            { name: 'R', index: 5, color: '#ec4899', label: 'r=5' }
          ]
        },
        variables: [
          { name: 'l', value: 3, type: 'number', changed: true },
          { name: 'eliminatedRange', value: '[0..2]', type: 'string' }
        ],
        audioNarration: 'Value 3 is less than target 9. We eliminate the left half and update left to 3.'
      },
      {
        stepNumber: 3,
        title: 'Compute New mid = (3 + 5) // 2 = 4 -> Match Found!',
        explanation: 'New mid = (3 + 5) // 2 = 4. nums[4] = 9 == target 9! Target located at index 4.',
        codeLine: 6,
        badgeStatus: 'success',
        visualState: {
          primaryType: 'array',
          array: [
            { id: 0, value: -1, state: 'eliminated' },
            { id: 1, value: 0, state: 'eliminated' },
            { id: 2, value: 3, state: 'eliminated' },
            { id: 3, value: 5, state: 'default' },
            { id: 4, value: 9, state: 'result', annotation: 'Found! Index 4' },
            { id: 5, value: 12, state: 'default' }
          ],
          pointers: [
            { name: 'L', index: 3, color: '#3b82f6' },
            { name: 'FOUND (mid)', index: 4, color: '#10b981', label: 'nums[4]=9' },
            { name: 'R', index: 5, color: '#ec4899' }
          ]
        },
        variables: [
          { name: 'mid', value: 4, type: 'number', changed: true },
          { name: 'nums[mid]', value: 9, type: 'number' },
          { name: 'return', value: 4, type: 'number', changed: true }
        ],
        audioNarration: 'New middle index is 4 with value 9, exactly matching our target. Return index 4!'
      }
    ]
  }
];
