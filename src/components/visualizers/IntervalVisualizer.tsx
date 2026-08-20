import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { IntervalItem } from '../../types';

interface IntervalVisualizerProps {
  intervals?: IntervalItem[];
  label?: string;
}

export const IntervalVisualizer: React.FC<IntervalVisualizerProps> = ({
  intervals = [],
  label = 'Intervals & Timeline'
}) => {
  if (!intervals || intervals.length === 0) {
    return (
      <div className="flex items-center justify-center p-8 text-slate-500 font-mono text-sm">
        No interval data provided
      </div>
    );
  }

  // Find min/max range for visual scaling
  const minVal = Math.min(...intervals.map(i => i.start), 0);
  const maxVal = Math.max(...intervals.map(i => i.end), 10);
  const range = Math.max(1, maxVal - minVal);

  const getIntervalColor = (state?: IntervalItem['state']) => {
    switch (state) {
      case 'comparing':
        return 'bg-amber-500/30 border-amber-400 text-amber-200 ring-2 ring-amber-400/60';
      case 'overlapping':
        return 'bg-rose-500/30 border-rose-400 text-rose-200 ring-2 ring-rose-400/60';
      case 'merged':
        return 'bg-emerald-500/30 border-emerald-400 text-emerald-200 ring-2 ring-emerald-400/60';
      case 'added':
        return 'bg-blue-500/30 border-blue-400 text-blue-200';
      default:
        return 'bg-slate-800 border-slate-700 text-slate-300';
    }
  };

  return (
    <div className="w-full flex flex-col items-center justify-center p-6 bg-[#0a0c1a]/90 rounded-3xl border border-white/5 shadow-2xl backdrop-blur-md min-h-[300px] relative overflow-hidden">
      {/* Top subtle glow line */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />

      <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-6 flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-cyan-400 inline-block shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
        {label}
      </div>

      <div className="w-full max-w-xl flex flex-col gap-3 py-4">
        {/* Visual Axis Marks */}
        <div className="relative w-full h-5 border-b border-white/5 flex justify-between text-[10px] font-mono text-slate-500 px-2">
          <span>{minVal}</span>
          <span>{Math.round((minVal + maxVal) / 2)}</span>
          <span>{maxVal}</span>
        </div>

        <AnimatePresence mode="popLayout">
          {intervals.map((item, idx) => {
            const leftPercent = ((item.start - minVal) / range) * 100;
            const widthPercent = Math.max(8, ((item.end - item.start) / range) * 100);

            return (
              <motion.div
                key={item.id ?? idx}
                layout
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                exit={{ scaleX: 0, opacity: 0 }}
                className="relative w-full h-11 bg-[#05060f]/60 rounded-xl p-1 border border-white/5"
              >
                <div
                  className={`absolute top-1 bottom-1 rounded-md border flex items-center justify-center px-2 font-mono text-xs font-bold transition-all shadow-sm ${getIntervalColor(
                    item.state
                  )}`}
                  style={{
                    left: `${Math.max(0, Math.min(92, leftPercent))}%`,
                    width: `${Math.min(100 - leftPercent, widthPercent)}%`
                  }}
                >
                  [{item.start}, {item.end}]
                  {item.label && (
                    <span className="ml-1 text-[9px] font-normal opacity-80 truncate">
                      ({item.label})
                    </span>
                  )}
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
};
