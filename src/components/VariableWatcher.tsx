import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Variable } from 'lucide-react';
import { StepVariable } from '../types';
import { useTheme } from '../context/ThemeContext';

interface VariableWatcherProps {
  variables: StepVariable[];
}

export const VariableWatcher: React.FC<VariableWatcherProps> = ({ variables }) => {
  const { isDark } = useTheme();

  const formatValue = (val: unknown): string => {
    if (val === null || val === undefined) return 'null';
    if (typeof val === 'object') {
      return JSON.stringify(val);
    }
    return String(val);
  };

  return (
    <div
      className={`w-full rounded-3xl overflow-hidden border shadow-xl flex flex-col relative backdrop-blur-md transition-colors ${
        isDark
          ? 'bg-[#0a0c1a]/90 border-white/5 text-slate-200'
          : 'bg-white border-slate-200 text-slate-900 shadow-md'
      }`}
    >
      {/* Top subtle glow line */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />

      <div
        className={`flex items-center gap-2 px-5 py-3 border-b ${
          isDark ? 'bg-[#0d1024]/80 border-white/5' : 'bg-slate-50 border-slate-200'
        }`}
      >
        <Variable className="w-4 h-4 text-purple-500" />
        <span className={`text-xs font-semibold ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
          Live Memory State
        </span>
      </div>

      <div className="p-4 flex flex-col gap-2 max-h-[300px] overflow-y-auto">
        {variables.length === 0 ? (
          <div className="text-xs font-mono text-slate-400 italic p-3 text-center">
            No variables mutated in this step
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <AnimatePresence mode="popLayout">
              {variables.map((variable, idx) => (
                <motion.div
                  key={`var-${variable.name}-${idx}`}
                  layout
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-2xl border font-mono text-xs transition-all ${
                    variable.changed
                      ? isDark
                        ? 'bg-purple-500/15 border-purple-500/50 text-purple-200 shadow-[0_0_15px_rgba(168,85,247,0.25)]'
                        : 'bg-purple-50 border-purple-300 text-purple-900 font-semibold shadow-xs'
                      : isDark
                      ? 'bg-[#111325]/70 border-white/5 text-slate-300'
                      : 'bg-slate-50 border-slate-200 text-slate-700'
                  }`}
                >
                  <div className={`flex items-center gap-1.5 font-bold ${isDark ? 'text-slate-200' : 'text-slate-900'}`}>
                    {variable.changed && (
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-ping" />
                    )}
                    <span>{variable.name}</span>
                  </div>
                  <div className={`text-right truncate max-w-[150px] font-semibold ${isDark ? 'text-cyan-300' : 'text-indigo-600'}`}>
                    {formatValue(variable.value)}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
};


