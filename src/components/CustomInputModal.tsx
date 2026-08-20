import React, { useState } from 'react';
import { X, Sparkles } from 'lucide-react';

interface CustomInputModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (customInput: string) => void;
  currentInput?: string;
  problemTitle: string;
}

export const CustomInputModal: React.FC<CustomInputModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  currentInput = '',
  problemTitle
}) => {
  const [inputVal, setInputVal] = useState(currentInput);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputVal.trim()) {
      onSubmit(inputVal.trim());
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-lg bg-[#0a0c1a] border border-white/10 rounded-3xl p-6 shadow-2xl flex flex-col gap-4 overflow-hidden">
        {/* Top subtle glow line */}
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-indigo-500/40 to-transparent" />

        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/5 pb-3">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-indigo-400" />
            <h3 className="text-lg font-bold text-white">Custom Test Case Input</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-xs text-slate-300">
          Enter custom test parameters for <span className="text-indigo-400 font-semibold">{problemTitle}</span>. The visualizer will trace the step-by-step algorithm animation with your custom input.
        </p>

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-slate-400">
              Input Parameters (e.g. array, target, string)
            </label>
            <textarea
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="e.g. nums = [3, 2, 4], target = 6"
              rows={3}
              className="w-full bg-[#111325] border border-white/5 rounded-2xl p-3 font-mono text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder:text-slate-600"
            />
          </div>

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-full text-xs font-medium text-slate-400 hover:text-slate-200 hover:bg-white/5 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs shadow-[0_0_15px_rgba(79,70,229,0.5)] transition-all"
            >
              Re-generate Visualization
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

