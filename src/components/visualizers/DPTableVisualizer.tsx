import React from 'react';
import { motion } from 'motion/react';
import { DPCell } from '../../types';

interface DPTableVisualizerProps {
  dpGrid?: DPCell[][];
  rowLabels?: string[];
  colLabels?: string[];
  formula?: string;
  label?: string;
}

export const DPTableVisualizer: React.FC<DPTableVisualizerProps> = ({
  dpGrid = [],
  rowLabels = [],
  colLabels = [],
  formula,
  label = 'Dynamic Programming State Matrix'
}) => {
  if (!dpGrid || dpGrid.length === 0) {
    return (
      <div className="flex items-center justify-center p-8 text-slate-500 font-mono text-sm">
        No DP state table provided
      </div>
    );
  }

  const getCellColor = (state?: DPCell['state']) => {
    switch (state) {
      case 'active':
        return 'bg-blue-600/30 border-blue-500 text-blue-200 ring-2 ring-blue-500/50 scale-105 shadow-lg shadow-blue-500/20';
      case 'source':
        return 'bg-amber-600/30 border-amber-500 text-amber-200 ring-2 ring-amber-500/50';
      case 'computed':
        return 'bg-slate-800 border-slate-700 text-slate-200';
      case 'base_case':
        return 'bg-teal-600/25 border-teal-500 text-teal-300';
      case 'target':
        return 'bg-purple-600/30 border-purple-500 text-purple-200 ring-2 ring-purple-500/50';
      case 'optimal_path':
        return 'bg-emerald-600/30 border-emerald-400 text-emerald-200 ring-2 ring-emerald-400 shadow-md shadow-emerald-500/30';
      default:
        return 'bg-slate-900/80 border-slate-800 text-slate-500';
    }
  };

  return (
    <div className="w-full flex flex-col items-center justify-center p-6 bg-[#0a0c1a]/90 rounded-3xl border border-white/5 shadow-2xl backdrop-blur-md min-h-[300px] relative overflow-hidden">
      {/* Top subtle glow line */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />

      <div className="w-full flex flex-wrap items-center justify-between gap-4 mb-4">
        <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-500 inline-block shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
          {label}
        </div>

        {formula && (
          <div className="text-xs font-mono font-medium px-3 py-1 rounded-full bg-[#111325] border border-white/5 text-cyan-300">
            {formula}
          </div>
        )}
      </div>

      <div className="w-full overflow-x-auto max-w-full flex justify-center py-4">
        <div className="inline-block">
          {/* Optional Col Header Labels */}
          {colLabels.length > 0 && (
            <div className="flex gap-2 mb-2 ml-10">
              {colLabels.map((cLabel, cIdx) => (
                <div
                  key={`col-lbl-${cIdx}`}
                  className="w-12 text-center text-xs font-mono font-semibold text-slate-400 truncate"
                >
                  {cLabel}
                </div>
              ))}
            </div>
          )}

          {/* Rows */}
          <div className="flex flex-col gap-2">
            {dpGrid.map((row, rIdx) => (
              <div key={`dp-row-${rIdx}`} className="flex items-center gap-2">
                {/* Row Header Label */}
                {rowLabels.length > 0 && (
                  <div className="w-8 text-right text-xs font-mono font-semibold text-slate-400 truncate pr-2">
                    {rowLabels[rIdx] ?? rIdx}
                  </div>
                )}

                {/* Cells */}
                <div className="flex gap-2">
                  {row.map((cell, cIdx) => (
                    <motion.div
                      key={`dp-cell-${rIdx}-${cIdx}`}
                      initial={{ scale: 0.9, opacity: 0.8 }}
                      animate={{ scale: cell.state === 'active' ? 1.08 : 1, opacity: 1 }}
                      className={`relative flex flex-col items-center justify-center min-w-[50px] h-12 rounded-lg border font-mono font-bold transition-all duration-200 ${getCellColor(
                        cell.state
                      )}`}
                    >
                      <span className="text-sm">{cell.value}</span>
                      {cell.formula && (
                        <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap text-[9px] font-sans px-1 rounded bg-slate-950 border border-slate-700 text-amber-300 z-10 shadow-sm">
                          {cell.formula}
                        </span>
                      )}
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
