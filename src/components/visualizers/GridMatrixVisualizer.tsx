import React from 'react';
import { motion } from 'motion/react';
import { GridCell } from '../../types';

interface GridMatrixVisualizerProps {
  grid?: GridCell[][];
  label?: string;
}

export const GridMatrixVisualizer: React.FC<GridMatrixVisualizerProps> = ({
  grid = [],
  label = '2D Matrix Grid'
}) => {
  if (!grid || grid.length === 0) {
    return (
      <div className="flex items-center justify-center p-8 text-slate-500 font-mono text-sm">
        No grid matrix provided
      </div>
    );
  }

  const getCellColor = (state?: GridCell['state']) => {
    switch (state) {
      case 'water':
        return 'bg-blue-950/80 border-blue-800/80 text-blue-400';
      case 'land':
        return 'bg-amber-900/60 border-amber-700/80 text-amber-200 font-bold';
      case 'current':
        return 'bg-amber-400 border-amber-200 text-slate-950 font-black ring-4 ring-amber-400/60 scale-105';
      case 'visiting':
        return 'bg-purple-600/40 border-purple-400 text-purple-200 ring-2 ring-purple-500';
      case 'visited':
        return 'bg-emerald-900/60 border-emerald-600 text-emerald-300';
      case 'path':
        return 'bg-emerald-500 border-emerald-300 text-slate-950 font-bold ring-2 ring-emerald-400';
      case 'obstacle':
        return 'bg-slate-950 border-slate-800 text-slate-700';
      default:
        return 'bg-slate-900 border-slate-800 text-slate-400';
    }
  };

  return (
    <div className="w-full flex flex-col items-center justify-center p-6 bg-[#0a0c1a]/90 rounded-3xl border border-white/5 shadow-2xl backdrop-blur-md min-h-[300px] relative overflow-hidden">
      {/* Top subtle glow line */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-amber-500/30 to-transparent" />

      <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-4 flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-amber-500 inline-block shadow-[0_0_8px_rgba(245,158,11,0.8)]" />
        {label}
      </div>

      <div className="flex flex-col gap-2 p-4 rounded-2xl bg-[#05060f]/80 border border-white/5 shadow-inner overflow-x-auto max-w-full">
        {grid.map((row, rIdx) => (
          <div key={`grid-row-${rIdx}`} className="flex gap-2 justify-center">
            {row.map((cell, cIdx) => (
              <motion.div
                key={`grid-cell-${rIdx}-${cIdx}`}
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                className={`relative flex flex-col items-center justify-center w-11 h-11 rounded-lg border font-mono text-sm shadow-sm transition-all ${getCellColor(
                  cell.state
                )}`}
              >
                <span>{cell.value}</span>
                <span className="absolute bottom-0.5 right-1 text-[8px] opacity-50 font-mono">
                  {rIdx},{cIdx}
                </span>
                {cell.annotation && (
                  <span className="absolute -top-2 text-[8px] px-1 rounded bg-slate-900 text-amber-300 border border-slate-700">
                    {cell.annotation}
                  </span>
                )}
              </motion.div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};
