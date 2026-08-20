import React from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface HashMapVisualizerProps {
  hashMap?: { key: string | number; value: string | number; state?: 'highlight' | 'new' | 'match' }[];
  hashSet?: (string | number)[];
  label?: string;
}

export const HashMapVisualizer: React.FC<HashMapVisualizerProps> = ({
  hashMap,
  hashSet,
  label = 'Hash Map / Lookup Table'
}) => {
  return (
    <div className="w-full flex flex-col items-center justify-center p-6 bg-[#0a0c1a]/90 rounded-3xl border border-white/5 shadow-2xl backdrop-blur-md min-h-[220px] relative overflow-hidden">
      {/* Top subtle glow line */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent" />

      <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-4 flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
        {label}
      </div>

      {/* Hash Map Key-Value Pairs */}
      {hashMap && (
        <div className="w-full max-w-lg flex flex-wrap gap-2.5 justify-center">
          {hashMap.length === 0 ? (
            <div className="text-xs font-mono text-slate-500 italic py-4">
              {'{ }'} (Hash map is currently empty)
            </div>
          ) : (
            <AnimatePresence mode="popLayout">
              {hashMap.map((entry, idx) => {
                const isHighlight = entry.state === 'highlight' || entry.state === 'match';
                const isNew = entry.state === 'new';

                return (
                  <motion.div
                    key={`map-${entry.key}-${idx}`}
                    layout
                    initial={{ scale: 0.7, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.7, opacity: 0 }}
                    className={`flex items-center rounded-xl border px-3 py-1.5 font-mono text-sm shadow-md transition-all ${
                      isHighlight
                        ? 'bg-emerald-600/30 border-emerald-400 text-emerald-200 ring-2 ring-emerald-400/60 shadow-emerald-500/20 scale-105'
                        : isNew
                        ? 'bg-blue-600/25 border-blue-400 text-blue-200 ring-2 ring-blue-500/30'
                        : 'bg-slate-800/90 border-slate-700 text-slate-200'
                    }`}
                  >
                    <span className="font-bold text-slate-100">{entry.key}</span>
                    <span className="text-slate-400 mx-1.5">:</span>
                    <span className="text-amber-400 font-semibold">{entry.value}</span>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          )}
        </div>
      )}

      {/* Hash Set Tags */}
      {hashSet && (
        <div className="mt-4 pt-4 border-t border-slate-800 w-full flex flex-col items-center">
          <div className="text-[11px] font-semibold text-slate-400 mb-2">
            Active Set Elements:
          </div>
          <div className="flex flex-wrap gap-2 justify-center">
            {hashSet.length === 0 ? (
              <span className="text-xs font-mono text-slate-600 italic">Ø (Empty Set)</span>
            ) : (
              hashSet.map((item, idx) => (
                <motion.span
                  key={`set-${item}-${idx}`}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="px-2.5 py-1 rounded-lg bg-indigo-950/80 border border-indigo-500/40 text-indigo-300 font-mono text-xs font-semibold shadow-sm"
                >
                  "{item}"
                </motion.span>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};
