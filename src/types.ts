export type DataStructureType = 
  | 'array' 
  | 'two_pointers' 
  | 'sliding_window' 
  | 'stack' 
  | 'queue' 
  | 'tree' 
  | 'graph' 
  | 'linked_list' 
  | 'dp_table' 
  | 'hash_map' 
  | 'grid' 
  | 'intervals';

export interface ArrayElement {
  id: string | number;
  value: string | number;
  state?: 'default' | 'active' | 'comparing' | 'matched' | 'swapping' | 'sorted' | 'eliminated' | 'pivot' | 'result';
  annotation?: string;
  subValue?: string | number;
  color?: string;
}

export interface PointerInfo {
  name: string;
  index: number;
  color?: string;
  label?: string;
  position?: 'top' | 'bottom';
}

export interface SlidingWindowInfo {
  startIndex: number;
  endIndex: number;
  label?: string;
  isValid?: boolean;
}

export interface TreeNode {
  id: string;
  value: string | number;
  leftId?: string | null;
  rightId?: string | null;
  state?: 'default' | 'visiting' | 'active' | 'processed' | 'matched' | 'path' | 'null_leaf';
  annotation?: string;
  depth?: number;
  x?: number;
  y?: number;
}

export interface GraphNode {
  id: string;
  label: string;
  state?: 'unvisited' | 'visiting' | 'visited' | 'current' | 'target' | 'path';
  distance?: number | string;
  annotation?: string;
  x?: number;
  y?: number;
}

export interface GraphEdge {
  from: string;
  to: string;
  weight?: number | string;
  directed?: boolean;
  state?: 'default' | 'active' | 'traversed' | 'backtrack';
}

export interface DPCell {
  row: number;
  col: number;
  value: string | number;
  state?: 'default' | 'active' | 'computed' | 'source' | 'base_case' | 'target' | 'optimal_path';
  formula?: string;
}

export interface LinkedListNode {
  id: string;
  value: string | number;
  nextId?: string | null;
  prevId?: string | null;
  state?: 'default' | 'current' | 'target' | 'swapping' | 'visited' | 'dummy' | 'cycle';
  pointerLabels?: string[];
}

export interface IntervalItem {
  id: string;
  start: number;
  end: number;
  label?: string;
  state?: 'default' | 'comparing' | 'overlapping' | 'merged' | 'added';
}

export interface GridCell {
  row: number;
  col: number;
  value: string | number;
  state?: 'water' | 'land' | 'visiting' | 'visited' | 'current' | 'obstacle' | 'path' | 'start' | 'end';
  annotation?: string;
}

export interface VisualState {
  primaryType: DataStructureType;
  // Array & Pointers
  array?: ArrayElement[];
  secondaryArray?: ArrayElement[];
  pointers?: PointerInfo[];
  window?: SlidingWindowInfo;
  arrayLabel?: string;
  secondaryArrayLabel?: string;
  
  // Stack / Queue
  stack?: ArrayElement[];
  queue?: ArrayElement[];
  stackLabel?: string;
  queueLabel?: string;

  // Tree & Graph
  treeNodes?: TreeNode[];
  treeRootId?: string;
  graphNodes?: GraphNode[];
  graphEdges?: GraphEdge[];

  // Linked List
  linkedListNodes?: LinkedListNode[];
  linkedListHeadId?: string;

  // DP Matrix
  dpGrid?: DPCell[][];
  dpRowLabels?: string[];
  dpColLabels?: string[];
  dpFormula?: string;

  // Hash Map / Set
  hashMap?: { key: string | number; value: string | number; state?: 'highlight' | 'new' | 'match' }[];
  hashSet?: (string | number)[];

  // Grid
  grid?: GridCell[][];

  // Intervals
  intervals?: IntervalItem[];
}

export interface StepVariable {
  name: string;
  value: string | number | boolean | null | Array<unknown> | Record<string, unknown>;
  type?: 'number' | 'string' | 'boolean' | 'array' | 'object' | 'pointer';
  changed?: boolean;
  description?: string;
}

export interface AlgorithmStep {
  stepNumber: number;
  title: string;
  explanation: string;
  codeLine: number; // 1-indexed line in current pseudocode/code
  codeSnippet?: string;
  visualState: VisualState;
  variables: StepVariable[];
  audioNarration?: string;
  highlightedIndices?: number[];
  badgeStatus?: 'initial' | 'calculating' | 'decision' | 'success' | 'backtrack' | 'done';
}

export interface ProblemMetadata {
  id: string;
  title: string;
  number?: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  category: string;
  tags: string[];
  url?: string;
  description: string;
  sampleInput: string;
  sampleOutput: string;
  constraints?: string[];
  timeComplexity: string;
  timeComplexityDetails: string;
  spaceComplexity: string;
  spaceComplexityDetails: string;
  keyPattern: string;
  approaches: {
    name: string;
    description: string;
    isOptimal: boolean;
    timeComplexity: string;
    spaceComplexity: string;
  }[];
  codeSnippets: {
    python: string;
    javascript: string;
    java: string;
    cpp: string;
  };
  steps: AlgorithmStep[];
}

export interface VisualizationResponse {
  problem: ProblemMetadata;
  success: boolean;
  error?: string;
}
