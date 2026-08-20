import React from 'react';
import { motion } from 'motion/react';
import { GraphNode, GraphEdge } from '../../types';

interface GraphVisualizerProps {
  graphNodes?: GraphNode[];
  graphEdges?: GraphEdge[];
  label?: string;
}

export const GraphVisualizer: React.FC<GraphVisualizerProps> = ({
  graphNodes = [],
  graphEdges = [],
  label = 'Graph Traversal State'
}) => {
  if (!graphNodes || graphNodes.length === 0) {
    return (
      <div className="flex items-center justify-center p-8 text-slate-500 font-mono text-sm">
        No graph structure provided
      </div>
    );
  }

  // Pre-calculate circular node positions if not provided
  const radius = 100;
  const centerX = 250;
  const centerY = 140;
  const n = graphNodes.length;

  const positionedNodes = graphNodes.map((node, i) => {
    if (node.x !== undefined && node.y !== undefined) return node;
    const angle = (i / n) * 2 * Math.PI - Math.PI / 2;
    return {
      ...node,
      x: centerX + radius * Math.cos(angle),
      y: centerY + radius * Math.sin(angle)
    };
  });

  const nodeMap = new Map(positionedNodes.map(nd => [nd.id, nd]));

  const getNodeColor = (state?: GraphNode['state']) => {
    switch (state) {
      case 'current':
        return 'fill-blue-600 stroke-blue-400 stroke-[3] drop-shadow-[0_0_10px_rgba(59,130,246,0.8)]';
      case 'visiting':
        return 'fill-amber-600 stroke-amber-300 stroke-[3] drop-shadow-[0_0_10px_rgba(245,158,11,0.8)]';
      case 'visited':
        return 'fill-emerald-700 stroke-emerald-400 stroke-2';
      case 'target':
        return 'fill-rose-600 stroke-rose-400 stroke-[3]';
      case 'path':
        return 'fill-purple-600 stroke-purple-400 stroke-[3] drop-shadow-[0_0_10px_rgba(168,85,247,0.8)]';
      default:
        return 'fill-slate-800 stroke-slate-600 stroke-2';
    }
  };

  return (
    <div className="w-full flex flex-col items-center justify-center p-6 bg-[#0a0c1a]/90 rounded-3xl border border-white/5 shadow-2xl backdrop-blur-md min-h-[340px] relative overflow-hidden">
      {/* Top subtle glow line */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />

      <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-cyan-500 inline-block shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
        {label}
      </div>

      <div className="w-full max-w-[520px] overflow-x-auto flex justify-center">
        <svg width="500" height="280" className="overflow-visible">
          <defs>
            <marker
              id="arrowhead"
              markerWidth="8"
              markerHeight="6"
              refX="18"
              refY="3"
              orient="auto"
            >
              <polygon points="0 0, 8 3, 0 6" fill="#64748b" />
            </marker>
            <marker
              id="arrowhead-active"
              markerWidth="8"
              markerHeight="6"
              refX="18"
              refY="3"
              orient="auto"
            >
              <polygon points="0 0, 8 3, 0 6" fill="#38bdf8" />
            </marker>
          </defs>

          {/* Edges */}
          {graphEdges.map((edge, idx) => {
            const from = nodeMap.get(edge.from);
            const to = nodeMap.get(edge.to);
            if (!from || !to) return null;

            const isActive = edge.state === 'active' || edge.state === 'traversed';

            return (
              <g key={`edge-${idx}`}>
                <motion.line
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  stroke={isActive ? '#38bdf8' : '#475569'}
                  strokeWidth={isActive ? 3 : 2}
                  markerEnd={edge.directed ? (isActive ? 'url(#arrowhead-active)' : 'url(#arrowhead)') : undefined}
                />
                {edge.weight && (
                  <text
                    x={((from.x ?? 0) + (to.x ?? 0)) / 2}
                    y={((from.y ?? 0) + (to.y ?? 0)) / 2 - 6}
                    textAnchor="middle"
                    className="font-mono text-xs fill-slate-300 bg-slate-900 px-1"
                  >
                    {edge.weight}
                  </text>
                )}
              </g>
            );
          })}

          {/* Nodes */}
          {positionedNodes.map(n => (
            <g key={n.id} className="cursor-pointer">
              <motion.circle
                cx={n.x}
                cy={n.y}
                r={20}
                className={`transition-all duration-300 ${getNodeColor(n.state)}`}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
              />
              <text
                x={n.x}
                y={(n.y ?? 0) + 5}
                textAnchor="middle"
                className="font-mono font-bold text-sm fill-white pointer-events-none select-none"
              >
                {n.label || n.id}
              </text>
              {n.distance !== undefined && (
                <text
                  x={n.x}
                  y={(n.y ?? 0) + 32}
                  textAnchor="middle"
                  className="font-mono text-[10px] fill-cyan-400 select-none font-semibold"
                >
                  d={n.distance}
                </text>
              )}
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
};
