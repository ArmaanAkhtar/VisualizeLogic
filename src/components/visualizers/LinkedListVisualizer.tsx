import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LinkedListNode } from '../../types';

interface LinkedListVisualizerProps {
  nodes?: LinkedListNode[];
  headId?: string;
  label?: string;
}

export const LinkedListVisualizer: React.FC<LinkedListVisualizerProps> = ({
  nodes = [],
  label = 'Linked List State'
}) => {
  if (!nodes || nodes.length === 0) {
    return (
      <div className="flex items-center justify-center p-8 text-slate-500 font-mono text-sm">
        No linked list data provided
      </div>
    );
  }

  const getNodeColor = (state?: LinkedListNode['state']) => {
    switch (state) {
      case 'current':
        return 'bg-blue-600/30 border-blue-500 text-blue-200 ring-2 ring-blue-500/50 shadow-lg shadow-blue-500/20';
      case 'target':
        return 'bg-emerald-600/30 border-emerald-500 text-emerald-200 ring-2 ring-emerald-500/50';
      case 'swapping':
        return 'bg-amber-600/30 border-amber-500 text-amber-200 ring-2 ring-amber-500/50';
      case 'visited':
        return 'bg-purple-600/20 border-purple-500 text-purple-200';
      case 'dummy':
        return 'bg-slate-800/80 border-dashed border-slate-500 text-slate-400';
      default:
        return 'bg-slate-800 border-slate-700 text-slate-100';
    }
  };

  return (
    <div className="w-full flex flex-col items-center justify-center p-6 bg-[#0a0c1a]/90 rounded-3xl border border-white/5 shadow-2xl backdrop-blur-md min-h-[300px] relative overflow-hidden">
      {/* Top subtle glow line */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent" />

      <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-6 flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
        {label}
      </div>

      <div className="flex items-center gap-3 overflow-x-auto max-w-full py-8 px-4">
        <AnimatePresence mode="popLayout">
          {nodes.map((node, idx) => {
            const hasNext = node.nextId !== null && idx < nodes.length - 1;
            return (
              <React.Fragment key={node.id}>
                {/* Node Box */}
                <motion.div
                  layout
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  className="relative flex flex-col items-center"
                >
                  {/* Pointer labels on top (e.g. curr, prev, fast, slow, head) */}
                  {node.pointerLabels && node.pointerLabels.length > 0 && (
                    <div className="absolute -top-7 flex gap-1 items-center z-10">
                      {node.pointerLabels.map((lbl, lIdx) => (
                        <span
                          key={`lbl-${lIdx}`}
                          className={`text-[10px] font-bold px-1.5 py-0.5 rounded shadow-sm ${
                            lbl.includes('curr') || lbl.includes('head')
                              ? 'bg-blue-600 text-white'
                              : lbl.includes('prev')
                              ? 'bg-amber-600 text-white'
                              : 'bg-purple-600 text-white'
                          }`}
                        >
                          {lbl}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Node representation (value | next arrow) */}
                  <div
                    className={`flex items-center h-14 rounded-xl border-2 font-mono font-bold transition-all duration-300 ${getNodeColor(
                      node.state
                    )}`}
                  >
                    <div className="px-4 py-2 text-lg border-r border-slate-700/60">
                      {node.value}
                    </div>
                    <div className="px-2.5 py-2 text-xs text-slate-400 font-mono">
                      {node.nextId ? '•' : 'Ø'}
                    </div>
                  </div>

                  <span className="text-[10px] text-slate-500 font-mono mt-1">
                    id: {node.id}
                  </span>
                </motion.div>

                {/* Arrow to Next Node */}
                {hasNext && (
                  <motion.div
                    layout
                    className="flex items-center text-slate-500 text-xl font-bold px-1"
                  >
                    →
                  </motion.div>
                )}

                {/* Terminal Null pointer if last node points to null */}
                {node.nextId === null && (
                  <motion.div
                    layout
                    className="flex items-center gap-1 text-slate-500 font-mono text-xs px-2 py-1 rounded bg-slate-950/60 border border-slate-800"
                  >
                    <span>→</span>
                    <span className="text-rose-400 font-bold">NULL</span>
                  </motion.div>
                )}
              </React.Fragment>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
};
