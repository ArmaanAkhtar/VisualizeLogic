import React from 'react';
import { motion } from 'motion/react';
import { TreeNode } from '../../types';

interface TreeVisualizerProps {
  treeNodes?: TreeNode[];
  rootId?: string;
  label?: string;
}

interface LayoutNode extends TreeNode {
  x: number;
  y: number;
}

export const TreeVisualizer: React.FC<TreeVisualizerProps> = ({
  treeNodes = [],
  rootId,
  label = 'Binary Tree Hierarchy'
}) => {
  if (!treeNodes || treeNodes.length === 0) {
    return (
      <div className="flex items-center justify-center p-8 text-slate-500 font-mono text-sm">
        No tree data provided
      </div>
    );
  }

  const nodeMap = new Map<string, TreeNode>();
  treeNodes.forEach(n => nodeMap.set(n.id, n));

  const root = rootId ? nodeMap.get(rootId) : treeNodes[0];

  // Helper to compute tree positions dynamically
  const layoutNodes: LayoutNode[] = [];
  const layoutEdges: { from: LayoutNode; to: LayoutNode; active?: boolean }[] = [];

  function calculateLayout(
    node: TreeNode | undefined,
    depth: number,
    leftBound: number,
    rightBound: number
  ): LayoutNode | null {
    if (!node) return null;
    const x = (leftBound + rightBound) / 2;
    const y = 50 + depth * 80;

    const layoutNode: LayoutNode = { ...node, x, y };
    layoutNodes.push(layoutNode);

    if (node.leftId && nodeMap.has(node.leftId)) {
      const leftChild = calculateLayout(nodeMap.get(node.leftId), depth + 1, leftBound, x);
      if (leftChild) {
        layoutEdges.push({
          from: layoutNode,
          to: leftChild,
          active: layoutNode.state === 'path' && leftChild.state === 'path'
        });
      }
    }

    if (node.rightId && nodeMap.has(node.rightId)) {
      const rightChild = calculateLayout(nodeMap.get(node.rightId), depth + 1, x, rightBound);
      if (rightChild) {
        layoutEdges.push({
          from: layoutNode,
          to: rightChild,
          active: layoutNode.state === 'path' && rightChild.state === 'path'
        });
      }
    }

    return layoutNode;
  }

  calculateLayout(root, 0, 40, 560);

  const getNodeColor = (state?: TreeNode['state']) => {
    switch (state) {
      case 'active':
        return 'fill-blue-600 stroke-blue-400 stroke-[3] text-white filter drop-shadow-[0_0_8px_rgba(59,130,246,0.6)]';
      case 'visiting':
        return 'fill-amber-600 stroke-amber-300 stroke-[3] text-white filter drop-shadow-[0_0_8px_rgba(245,158,11,0.6)]';
      case 'matched':
      case 'processed':
        return 'fill-emerald-600 stroke-emerald-400 stroke-[3] text-white';
      case 'path':
        return 'fill-purple-600 stroke-purple-400 stroke-[3] text-white filter drop-shadow-[0_0_10px_rgba(168,85,247,0.7)]';
      case 'null_leaf':
        return 'fill-slate-800 stroke-slate-700 stroke-1 text-slate-500 stroke-dashed';
      default:
        return 'fill-slate-800 stroke-slate-600 stroke-2 text-slate-200';
    }
  };

  return (
    <div className="w-full flex flex-col items-center justify-center p-6 bg-[#0a0c1a]/90 rounded-3xl border border-white/5 shadow-2xl backdrop-blur-md min-h-[340px] relative overflow-hidden">
      {/* Top subtle glow line */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent" />

      <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-indigo-500 inline-block shadow-[0_0_8px_rgba(79,70,229,0.8)]" />
        {label}
      </div>

      <div className="w-full max-w-[640px] overflow-x-auto flex justify-center">
        <svg width="600" height="300" className="overflow-visible">
          {/* Edges */}
          {layoutEdges.map((edge, idx) => (
            <motion.line
              key={`edge-${idx}`}
              x1={edge.from.x}
              y1={edge.from.y}
              x2={edge.to.x}
              y2={edge.to.y}
              stroke={edge.active ? '#a855f7' : '#475569'}
              strokeWidth={edge.active ? 3 : 2}
              strokeDasharray={edge.active ? '4 2' : undefined}
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.4 }}
            />
          ))}

          {/* Nodes */}
          {layoutNodes.map((n) => (
            <g key={n.id} className="cursor-pointer transition-transform duration-200 hover:scale-110">
              <motion.circle
                cx={n.x}
                cy={n.y}
                r={22}
                className={`transition-all duration-300 ${getNodeColor(n.state)}`}
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              />
              <text
                x={n.x}
                y={n.y + 5}
                textAnchor="middle"
                className="font-mono font-bold text-sm fill-current pointer-events-none select-none"
              >
                {n.value}
              </text>
              {n.annotation && (
                <text
                  x={n.x}
                  y={n.y - 28}
                  textAnchor="middle"
                  className="font-sans font-semibold text-[10px] fill-amber-300 bg-slate-900 pointer-events-none select-none"
                >
                  {n.annotation}
                </text>
              )}
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
};
