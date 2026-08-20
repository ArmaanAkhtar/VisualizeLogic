import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrayElement } from '../../types';

interface StackQueueVisualizerProps {
  stack?: ArrayElement[];
  queue?: ArrayElement[];
  stackLabel?: string;
  queueLabel?: string;
}

export const StackQueueVisualizer: React.FC<StackQueueVisualizerProps> = ({
  stack,
  queue,
  stackLabel = 'Call / Monotonic Stack (LIFO)',
  queueLabel = 'FIFO Queue State'
}) => {
  return (
    <div className="w-full flex flex-col md:flex-row items-center justify-center gap-8 p-6 bg-[#0a0c1a]/90 rounded-3xl border border-white/5 shadow-2xl backdrop-blur-md min-h-[300px] relative overflow-hidden">
      {/* Top subtle glow line */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-pink-500/30 to-transparent" />
      {/* Stack (Vertical Container) */}
      {stack && (
        <div className="flex flex-col items-center">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-pink-500 inline-block" />
            {stackLabel}
          </div>

          <div className="relative w-28 min-h-[220px] max-h-[280px] rounded-b-xl border-2 border-t-0 border-pink-500/50 bg-slate-950/60 flex flex-col-reverse items-center p-2 gap-2 overflow-y-auto shadow-inner">
            {stack.length === 0 ? (
              <div className="absolute inset-0 flex items-center justify-center text-xs font-mono text-slate-600 italic">
                (Empty Stack)
              </div>
            ) : (
              <AnimatePresence mode="popLayout">
                {stack.map((item, idx) => {
                  const isTop = idx === stack.length - 1;
                  return (
                    <motion.div
                      key={item.id ?? idx}
                      layout
                      initial={{ y: -30, opacity: 0, scale: 0.8 }}
                      animate={{ y: 0, opacity: 1, scale: 1 }}
                      exit={{ y: -30, opacity: 0, scale: 0.8 }}
                      className={`relative w-full py-2.5 rounded-lg border font-mono font-bold text-center text-sm shadow-md transition-all ${
                        isTop
                          ? 'bg-pink-600/30 border-pink-400 text-pink-200 ring-2 ring-pink-500/40'
                          : 'bg-slate-800/90 border-slate-700 text-slate-200'
                      }`}
                    >
                      {item.value}
                      {isTop && (
                        <span className="absolute -left-12 top-1/2 -translate-y-1/2 text-[10px] font-sans font-bold px-1.5 py-0.5 rounded bg-pink-600 text-white shadow">
                          TOP ➔
                        </span>
                      )}
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            )}
          </div>
          <div className="text-[10px] text-slate-500 font-mono mt-2">
            Size: {stack.length} item{stack.length === 1 ? '' : 's'}
          </div>
        </div>
      )}

      {/* Queue (Horizontal Conduit) */}
      {queue && (
        <div className="flex flex-col items-center">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-500 inline-block" />
            {queueLabel}
          </div>

          <div className="relative min-w-[200px] h-16 rounded-xl border-2 border-cyan-500/50 bg-slate-950/60 flex items-center px-3 gap-2 overflow-x-auto shadow-inner">
            {queue.length === 0 ? (
              <div className="w-full text-center text-xs font-mono text-slate-600 italic">
                (Empty Queue)
              </div>
            ) : (
              <AnimatePresence mode="popLayout">
                {queue.map((item, idx) => {
                  const isFront = idx === 0;
                  const isBack = idx === queue.length - 1;
                  return (
                    <motion.div
                      key={item.id ?? idx}
                      layout
                      initial={{ x: 20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      exit={{ x: -20, opacity: 0 }}
                      className={`relative min-w-[48px] h-10 flex items-center justify-center rounded-lg border font-mono font-bold text-sm ${
                        isFront
                          ? 'bg-cyan-600/30 border-cyan-400 text-cyan-200 ring-2 ring-cyan-500/40'
                          : 'bg-slate-800 border-slate-700 text-slate-200'
                      }`}
                    >
                      {item.value}
                      {isFront && (
                        <span className="absolute -top-4 text-[9px] font-bold text-cyan-400">
                          FRONT
                        </span>
                      )}
                      {isBack && queue.length > 1 && (
                        <span className="absolute -bottom-4 text-[9px] font-bold text-slate-400">
                          BACK
                        </span>
                      )}
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            )}
          </div>
          <div className="text-[10px] text-slate-500 font-mono mt-2">
            FIFO Buffer ({queue.length} elements)
          </div>
        </div>
      )}
    </div>
  );
};
