import React from 'react';
import { Clock, Cpu, Zap, ExternalLink } from 'lucide-react';
import { ProblemMetadata } from '../types';
import { useTheme } from '../context/ThemeContext';

interface ComplexityCardProps {
  problem: ProblemMetadata;
}

export const ComplexityCard: React.FC<ComplexityCardProps> = ({ problem }) => {
  const { isDark } = useTheme();

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy':
        return isDark
          ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30'
          : 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'Medium':
        return isDark
          ? 'bg-amber-500/10 text-amber-300 border-amber-500/30'
          : 'bg-amber-50 text-amber-700 border-amber-200';
      case 'Hard':
        return isDark
          ? 'bg-rose-500/10 text-rose-300 border-rose-500/30'
          : 'bg-rose-50 text-rose-700 border-rose-200';
      default:
        return isDark
          ? 'bg-white/5 text-slate-300 border-white/10'
          : 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  return (
    <div
      className={`w-full rounded-3xl p-6 border shadow-xl flex flex-col gap-4 relative overflow-hidden backdrop-blur-md transition-colors ${
        isDark
          ? 'bg-[#0a0c1a]/90 border-white/5 text-slate-200'
          : 'bg-white border-slate-200 text-slate-900 shadow-md'
      }`}
    >
      {/* Subtle top glow line */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent" />

      {/* Top Details & Header */}
      <div className={`flex flex-wrap items-center justify-between gap-3 border-b pb-4 ${isDark ? 'border-white/5' : 'border-slate-200'}`}>
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            {problem.number && (
              <span className="text-xs font-mono font-bold text-slate-400">
                #{problem.number}
              </span>
            )}
            <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${getDifficultyColor(problem.difficulty)}`}>
              {problem.difficulty}
            </span>
            <span className={`text-xs font-medium px-2 py-0.5 rounded-full border ${
              isDark ? 'text-slate-400 bg-white/5 border-white/5' : 'text-slate-600 bg-slate-100 border-slate-200'
            }`}>
              {problem.category}
            </span>
          </div>
          <h2 className={`text-xl font-bold tracking-tight flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            {problem.title}
            {problem.url && (
              <a
                href={problem.url}
                target="_blank"
                rel="noreferrer"
                className="text-slate-400 hover:text-indigo-400 transition-colors"
                title="View problem on LeetCode"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </h2>
        </div>

        {/* Key Pattern badge */}
        <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold ${
          isDark
            ? 'bg-indigo-500/10 border-indigo-500/30 text-indigo-300 shadow-[0_0_10px_rgba(79,70,229,0.2)]'
            : 'bg-indigo-50 border-indigo-200 text-indigo-700'
        }`}>
          <Zap className="w-4 h-4 text-indigo-500" />
          <span>{problem.keyPattern}</span>
        </div>
      </div>

      {/* Problem Description */}
      <p className={`text-xs sm:text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
        {problem.description}
      </p>

      {/* Complexity Breakdown Badges */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
        {/* Time Complexity */}
        <div className={`flex flex-col gap-1 p-3.5 rounded-2xl border ${
          isDark ? 'bg-[#111325]/70 border-white/5' : 'bg-slate-50 border-slate-200'
        }`}>
          <div className="flex items-center gap-1.5 text-xs font-semibold text-cyan-500">
            <Clock className="w-4 h-4" />
            <span className={isDark ? 'text-slate-300' : 'text-slate-700'}>Time Complexity:</span>
            <span className="font-mono font-bold text-xs ml-1 bg-cyan-500/10 text-cyan-600 px-2 py-0.5 rounded-full border border-cyan-500/30">
              {problem.timeComplexity}
            </span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1">
            {problem.timeComplexityDetails}
          </p>
        </div>

        {/* Space Complexity */}
        <div className={`flex flex-col gap-1 p-3.5 rounded-2xl border ${
          isDark ? 'bg-[#111325]/70 border-white/5' : 'bg-slate-50 border-slate-200'
        }`}>
          <div className="flex items-center gap-1.5 text-xs font-semibold text-purple-500">
            <Cpu className="w-4 h-4" />
            <span className={isDark ? 'text-slate-300' : 'text-slate-700'}>Space Complexity:</span>
            <span className="font-mono font-bold text-xs ml-1 bg-purple-500/10 text-purple-600 px-2 py-0.5 rounded-full border border-purple-500/30">
              {problem.spaceComplexity}
            </span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1">
            {problem.spaceComplexityDetails}
          </p>
        </div>
      </div>

      {/* Constraints & Tags */}
      <div className={`flex flex-wrap items-center justify-between gap-2 pt-2 border-t text-[11px] ${
        isDark ? 'border-white/5 text-slate-400' : 'border-slate-200 text-slate-500'
      }`}>
        <div className="flex items-center gap-1.5">
          <span className="font-semibold text-slate-400">Tags:</span>
          {problem.tags.map((tag) => (
            <span
              key={tag}
              className={`px-2.5 py-0.5 rounded-full border ${
                isDark ? 'bg-white/5 text-slate-300 border-white/5' : 'bg-slate-100 text-slate-700 border-slate-200'
              }`}
            >
              {tag}
            </span>
          ))}
        </div>

        {problem.sampleInput && (
          <div className="font-mono text-xs">
            Input: <span className="text-cyan-500 font-semibold">{problem.sampleInput}</span>
          </div>
        )}
      </div>
    </div>
  );
};


