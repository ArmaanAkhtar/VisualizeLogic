import React, { useState } from 'react';
import { Sparkles, Sliders, ArrowRight, Loader2 } from 'lucide-react';
import { ProblemMetadata } from '../types';
import { CURATED_PROBLEMS } from '../data/curatedProblems';
import { useTheme } from '../context/ThemeContext';

interface ProblemInputBarProps {
  currentProblem: ProblemMetadata;
  isLoading: boolean;
  onSelectCuratedProblem: (problem: ProblemMetadata) => void;
  onGenerateCustom: (problemInput: string, customInput?: string) => void;
  onOpenCustomModal: () => void;
}

export const ProblemInputBar: React.FC<ProblemInputBarProps> = ({
  currentProblem,
  isLoading,
  onSelectCuratedProblem,
  onGenerateCustom,
  onOpenCustomModal
}) => {
  const [inputValue, setInputValue] = useState('');
  const { isDark } = useTheme();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      onGenerateCustom(inputValue.trim());
    }
  };

  return (
    <div className="w-full flex flex-col gap-3">
      {/* Input Field Form with Immersive Gradient Glow */}
      <form onSubmit={handleSubmit} className="relative w-full group">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 rounded-full blur opacity-25 group-focus-within:opacity-60 transition duration-500"></div>

        <div className="relative flex items-center w-full">
          <input
            id="leetcode-url-input"
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Paste any LeetCode URL (e.g. leetcode.com/problems/binary-search/) or problem name / number..."
            disabled={isLoading}
            className={`w-full border rounded-full pl-6 pr-44 py-3 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none transition shadow-xl ${
              isDark
                ? 'bg-[#111325] border-white/10 text-indigo-100 placeholder:text-indigo-400/50'
                : 'bg-white border-slate-200 text-slate-900 placeholder:text-slate-400'
            }`}
          />

          <div className="absolute right-2 flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenCustomModal}
              title="Configure custom test input parameters"
              className={`hidden sm:flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                isDark
                  ? 'text-slate-400 hover:text-slate-200 bg-white/5 hover:bg-white/10 border-white/5'
                  : 'text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 border-slate-200'
              }`}
            >
              <Sliders className="w-3 h-3 text-indigo-500" />
              <span>Custom Input</span>
            </button>

            <button
              id="visualize-submit-btn"
              type="submit"
              disabled={isLoading || !inputValue.trim()}
              className="flex items-center gap-1.5 px-4 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-full text-xs font-medium transition shadow-[0_0_15px_rgba(79,70,229,0.5)] disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Visualizing...</span>
                </>
              ) : (
                <>
                  <span>Visualize</span>
                  <ArrowRight className="w-3 h-3" />
                </>
              )}
            </button>
          </div>
        </div>
      </form>

      {/* Quick Curated Problem Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 max-w-full text-xs no-scrollbar">
        <span className="text-[10px] font-mono font-semibold uppercase tracking-widest text-slate-500 whitespace-nowrap flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-indigo-400" />
          Featured:
        </span>
        {CURATED_PROBLEMS.map((prob) => {
          const isSelected = prob.id === currentProblem.id;
          return (
            <button
              key={prob.id}
              onClick={() => onSelectCuratedProblem(prob)}
              disabled={isLoading}
              className={`px-3 py-1.5 rounded-full font-medium whitespace-nowrap transition-all border text-xs ${
                isSelected
                  ? isDark
                    ? 'bg-indigo-500/20 border-indigo-500 text-indigo-200 shadow-[0_0_15px_rgba(79,70,229,0.3)]'
                    : 'bg-indigo-50 border-indigo-500 text-indigo-700 shadow-sm font-semibold'
                  : isDark
                  ? 'bg-[#0a0c1a]/90 border-white/5 text-slate-400 hover:bg-white/5 hover:text-slate-200'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900 shadow-xs'
              }`}
            >
              <span className="opacity-60 font-mono text-[10px] mr-1">#{prob.number}</span>
              {prob.title}
            </button>
          );
        })}
      </div>
    </div>
  );
};


