import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrayElement, PointerInfo, SlidingWindowInfo } from '../../types';
import { useTheme } from '../../context/ThemeContext';

interface ArrayVisualizerProps {
  array?: ArrayElement[];
  secondaryArray?: ArrayElement[];
  pointers?: PointerInfo[];
  window?: SlidingWindowInfo;
  label?: string;
  secondaryLabel?: string;
}

export const ArrayVisualizer: React.FC<ArrayVisualizerProps> = ({
  array = [],
  secondaryArray,
  pointers = [],
  window: slidingWindow,
  label,
  secondaryLabel
}) => {
  const { isDark } = useTheme();

  const getStateColors = (state?: ArrayElement['state']) => {
    switch (state) {
      case 'active':
        return isDark
          ? 'bg-blue-500/20 border-blue-500 text-blue-300 ring-2 ring-blue-500/40 shadow-lg shadow-blue-500/20'
          : 'bg-blue-50 border-blue-500 text-blue-700 ring-2 ring-blue-400 shadow-md';
      case 'comparing':
        return isDark
          ? 'bg-amber-500/20 border-amber-500 text-amber-300 ring-2 ring-amber-500/40 shadow-lg shadow-amber-500/20'
          : 'bg-amber-50 border-amber-500 text-amber-700 ring-2 ring-amber-400 shadow-md';
      case 'matched':
        return isDark
          ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300 ring-2 ring-emerald-500/40 shadow-lg shadow-emerald-500/20'
          : 'bg-emerald-50 border-emerald-500 text-emerald-700 ring-2 ring-emerald-400 shadow-md';
      case 'swapping':
        return isDark
          ? 'bg-purple-500/20 border-purple-500 text-purple-300 ring-2 ring-purple-500/40'
          : 'bg-purple-50 border-purple-500 text-purple-700 ring-2 ring-purple-400';
      case 'sorted':
        return isDark
          ? 'bg-teal-500/20 border-teal-500 text-teal-300'
          : 'bg-teal-50 border-teal-500 text-teal-700';
      case 'pivot':
        return isDark
          ? 'bg-yellow-500/25 border-yellow-400 text-yellow-200 ring-2 ring-yellow-400/50'
          : 'bg-yellow-50 border-yellow-500 text-yellow-800 ring-2 ring-yellow-400';
      case 'result':
        return isDark
          ? 'bg-emerald-600/30 border-emerald-400 text-emerald-200 ring-4 ring-emerald-400/60 shadow-xl shadow-emerald-500/30 scale-105'
          : 'bg-emerald-100 border-emerald-600 text-emerald-800 ring-4 ring-emerald-400 shadow-lg scale-105';
      case 'eliminated':
        return isDark
          ? 'bg-slate-900/40 border-slate-800 text-slate-600 opacity-40 grayscale'
          : 'bg-slate-100 border-slate-300 text-slate-400 opacity-40 grayscale';
      default:
        return isDark
          ? 'bg-slate-800/80 border-slate-700/80 text-slate-200 hover:border-slate-600'
          : 'bg-slate-50 border-slate-300 text-slate-800 hover:border-slate-400 shadow-xs';
    }
  };

  const topPointers = pointers.filter(p => p.position !== 'bottom');
  const bottomPointers = pointers.filter(p => p.position === 'bottom');

  return (
    <div
      className={`w-full flex flex-col items-center justify-center p-6 rounded-3xl border shadow-xl backdrop-blur-md min-h-[300px] relative overflow-hidden transition-colors ${
        isDark
          ? 'bg-[#0a0c1a]/90 border-white/5 text-slate-200'
          : 'bg-white border-slate-200 text-slate-900 shadow-md'
      }`}
    >
      {/* Top subtle glow line */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent" />

      {label && (
        <div className={`text-xs font-semibold uppercase tracking-wider mb-4 flex items-center gap-2 ${
          isDark ? 'text-slate-400' : 'text-slate-600'
        }`}>
          <span className="w-2 h-2 rounded-full bg-indigo-500 inline-block shadow-[0_0_8px_rgba(79,70,229,0.8)]" />
          {label}
        </div>
      )}

      <div className="relative flex flex-col items-center max-w-full overflow-x-auto py-8 px-4">
        {/* Sliding Window Boundary Highlight if present */}
        {slidingWindow && (
          <div 
            className="absolute -top-3 h-[calc(100%+24px)] rounded-xl border-2 border-dashed border-indigo-400/70 bg-indigo-500/10 pointer-events-none transition-all duration-500 z-0 flex items-start justify-center pt-1"
            style={{
              left: `calc(16px + ${slidingWindow.startIndex * 76}px)`,
              width: `calc(${Math.max(1, slidingWindow.endIndex - slidingWindow.startIndex + 1) * 76}px - 8px)`
            }}
          >
            <span className={`text-[10px] font-mono font-medium px-2 py-0.5 rounded-full border -mt-3 shadow-sm ${
              isDark ? 'bg-indigo-900/90 text-indigo-200 border-indigo-500/40' : 'bg-indigo-100 text-indigo-800 border-indigo-300'
            }`}>
              {slidingWindow.label || `Window [${slidingWindow.startIndex}..${slidingWindow.endIndex}]`}
            </span>
          </div>
        )}

        {/* Top Pointer Row */}
        <div className="flex gap-3 mb-3 relative z-10">
          {array.map((_, idx) => {
            const pointingHere = topPointers.filter(p => p.index === idx);
            return (
              <div key={`top-ptr-${idx}`} className="w-16 h-8 flex flex-col items-center justify-end">
                {pointingHere.map((ptr, pIdx) => (
                  <motion.div
                    key={`ptr-${ptr.name}-${pIdx}`}
                    initial={{ y: -8, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="flex flex-col items-center"
                  >
                    <span 
                      className="text-[11px] font-bold px-2 py-0.5 rounded-md shadow-md text-white whitespace-nowrap"
                      style={{ backgroundColor: ptr.color || '#3b82f6' }}
                    >
                      {ptr.name}
                    </span>
                    <span className="text-xs" style={{ color: ptr.color || '#3b82f6' }}>▼</span>
                  </motion.div>
                ))}
              </div>
            );
          })}
        </div>

        {/* Main Array Elements */}
        <div className="flex gap-3 relative z-10">
          <AnimatePresence mode="popLayout">
            {array.map((elem, idx) => {
              const isMatched = elem.state === 'matched' || elem.state === 'result';
              return (
                <motion.div
                  key={elem.id ?? idx}
                  layout
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                  className={`relative flex flex-col items-center justify-center w-16 h-18 rounded-xl border-2 font-mono font-bold transition-all duration-300 ${getStateColors(
                    elem.state
                  )}`}
                >
                  {/* Element Value */}
                  <span className="text-xl">{elem.value}</span>

                  {/* SubValue or height indicator */}
                  {elem.subValue && (
                    <span className={`text-[10px] font-normal opacity-80 mt-0.5 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                      {elem.subValue}
                    </span>
                  )}

                  {/* Index badge at bottom right/corner */}
                  <span className={`absolute -bottom-2 text-[10px] font-sans font-medium px-1.5 py-0.2 rounded border ${
                    isDark ? 'bg-slate-950/80 text-slate-400 border-slate-800' : 'bg-slate-100 text-slate-600 border-slate-300'
                  }`}>
                    [{idx}]
                  </span>

                  {/* Status annotation badge on top */}
                  {elem.annotation && (
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className={`absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap text-[9px] font-sans font-semibold px-1.5 py-0.5 rounded-full border shadow-md ${
                        isDark ? 'bg-slate-900 border-slate-700 text-slate-200' : 'bg-white border-slate-300 text-slate-800'
                      }`}
                    >
                      {elem.annotation}
                    </motion.div>
                  )}

                  {/* Glow pulse for active elements */}
                  {isMatched && (
                    <span className="absolute inset-0 rounded-xl bg-emerald-400/20 animate-ping pointer-events-none" />
                  )}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Bottom Pointer Row (if any) */}
        {bottomPointers.length > 0 && (
          <div className="flex gap-3 mt-4 relative z-10">
            {array.map((_, idx) => {
              const pointingHere = bottomPointers.filter(p => p.index === idx);
              return (
                <div key={`bot-ptr-${idx}`} className="w-16 h-8 flex flex-col items-center justify-start">
                  {pointingHere.map((ptr, pIdx) => (
                    <motion.div
                      key={`bot-ptr-${ptr.name}-${pIdx}`}
                      initial={{ y: 8, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      className="flex flex-col items-center"
                    >
                      <span className="text-xs" style={{ color: ptr.color || '#ec4899' }}>▲</span>
                      <span 
                        className="text-[11px] font-bold px-2 py-0.5 rounded-md shadow-md text-white whitespace-nowrap"
                        style={{ backgroundColor: ptr.color || '#ec4899' }}
                      >
                        {ptr.name}
                      </span>
                    </motion.div>
                  ))}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Secondary Array if applicable */}
      {secondaryArray && secondaryArray.length > 0 && (
        <div className={`mt-6 pt-6 border-t w-full flex flex-col items-center ${isDark ? 'border-slate-800/80' : 'border-slate-200'}`}>
          {secondaryLabel && (
            <div className={`text-xs font-semibold uppercase tracking-wider mb-3 flex items-center gap-2 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" />
              {secondaryLabel}
            </div>
          )}
          <div className="flex gap-3 overflow-x-auto py-2">
            {secondaryArray.map((elem, idx) => (
              <motion.div
                key={elem.id ?? `sec-${idx}`}
                className={`relative flex flex-col items-center justify-center w-14 h-14 rounded-lg border font-mono font-bold ${getStateColors(
                  elem.state
                )}`}
              >
                <span className="text-base">{elem.value}</span>
                <span className={`text-[9px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>[{idx}]</span>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

