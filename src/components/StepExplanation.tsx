import React from 'react';
import { Volume2, Sparkles, AlertCircle, CheckCircle2, RefreshCw } from 'lucide-react';
import { AlgorithmStep } from '../types';
import { audioNarrator } from '../utils/audioNarration';
import { useTheme } from '../context/ThemeContext';

interface StepExplanationProps {
  step: AlgorithmStep;
  totalSteps: number;
}

export const StepExplanation: React.FC<StepExplanationProps> = ({ step, totalSteps }) => {
  const { isDark } = useTheme();

  const getBadge = () => {
    switch (step.badgeStatus) {
      case 'initial':
        return {
          icon: Sparkles,
          label: 'Initialization',
          color: isDark
            ? 'bg-indigo-500/10 text-indigo-300 border-indigo-500/30'
            : 'bg-indigo-50 text-indigo-700 border-indigo-200'
        };
      case 'calculating':
        return {
          icon: RefreshCw,
          label: 'Processing',
          color: isDark
            ? 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30'
            : 'bg-cyan-50 text-cyan-700 border-cyan-200'
        };
      case 'decision':
        return {
          icon: AlertCircle,
          label: 'Condition Check',
          color: isDark
            ? 'bg-purple-500/10 text-purple-300 border-purple-500/30'
            : 'bg-purple-50 text-purple-700 border-purple-200'
        };
      case 'success':
      case 'done':
        return {
          icon: CheckCircle2,
          label: 'Result / Solved',
          color: isDark
            ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30 shadow-[0_0_10px_rgba(16,185,129,0.2)]'
            : 'bg-emerald-50 text-emerald-700 border-emerald-200 shadow-xs'
        };
      default:
        return {
          icon: Sparkles,
          label: `Step ${step.stepNumber}`,
          color: isDark
            ? 'bg-white/5 text-slate-300 border-white/10'
            : 'bg-slate-100 text-slate-700 border-slate-200'
        };
    }
  };

  const badge = getBadge();
  const Icon = badge.icon;

  const handleSpeak = () => {
    audioNarrator.speak(step.audioNarration || step.explanation);
  };

  return (
    <div
      className={`w-full rounded-3xl p-6 border shadow-xl flex flex-col gap-3 relative overflow-hidden backdrop-blur-md transition-colors ${
        isDark
          ? 'bg-[#0a0c1a]/90 border-white/5 text-slate-200'
          : 'bg-white border-slate-200 text-slate-900 shadow-md'
      }`}
    >
      {/* Top accent gradient line */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />

      {/* Title Bar with Step Status and Read Aloud Button */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${badge.color}`}>
            <Icon className="w-3.5 h-3.5" />
            <span>{badge.label}</span>
          </div>
          <h3 className={`text-base sm:text-lg font-bold tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
            {step.title}
          </h3>
        </div>

        <button
          onClick={handleSpeak}
          title="Listen to step explanation audio"
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-colors shrink-0 ${
            isDark
              ? 'bg-white/5 hover:bg-white/10 text-slate-300 border-white/5'
              : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200'
          }`}
        >
          <Volume2 className="w-3.5 h-3.5 text-cyan-500" />
          <span className="hidden sm:inline">Narrate</span>
        </button>
      </div>

      {/* Main Plain-English Intuition Explanation */}
      <p className={`text-sm sm:text-base leading-relaxed font-sans ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>
        {step.explanation}
      </p>
    </div>
  );
};


