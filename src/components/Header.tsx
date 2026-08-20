import React from 'react';
import { Layers, Sun, Moon, Code2, Sparkles } from 'lucide-react';
import { ProblemMetadata } from '../types';
import { useTheme } from '../context/ThemeContext';

interface HeaderProps {
  currentProblem: ProblemMetadata;
  selectedApproachIndex: number;
  onSelectApproach: (index: number) => void;
  isLoading?: boolean;
  onOpenCodeModal?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentProblem,
  selectedApproachIndex,
  onSelectApproach,
  isLoading = false,
  onOpenCodeModal
}) => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <header
      className={`w-full border-b backdrop-blur-md sticky top-0 z-40 transition-colors ${
        isDark ? 'border-white/5 bg-[#0a0c1a]/90' : 'border-slate-200 bg-white/90 shadow-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
        {/* Left: Brand Logo & Title & Author credit */}
        <div className="flex items-center space-x-3">
          <div className="brand-icon-badge">
            <img
              src="/icon.svg"
              alt="VisualizeLogic Icon"
              className="w-5 h-5 drop-shadow"
            />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className={`text-lg font-bold tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
                VisualizeLogic
              </h1>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 uppercase tracking-wider hidden sm:inline-block">
                Interactive Visualizer
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-slate-500">
              <span>Developed by</span>
              <span className={`font-semibold ${isDark ? 'text-indigo-300' : 'text-indigo-600'}`}>
                Armaan Akhtar
              </span>
            </div>
          </div>
        </div>

        {/* Center/Right: Approach Switcher, Mode Toggle & Status */}
        <div className="flex items-center flex-wrap gap-2 sm:gap-3">
          {/* Approach Switcher */}
          {currentProblem.approaches && currentProblem.approaches.length > 1 && (
            <div
              className={`flex items-center gap-1 rounded-full p-1 border shadow-inner ${
                isDark ? 'bg-[#111325] border-white/5' : 'bg-slate-100 border-slate-200'
              }`}
            >
              <div className="flex items-center gap-1 text-[10px] font-semibold text-slate-400 px-2 uppercase tracking-wider">
                <Layers className="w-3 h-3 text-indigo-400" />
                <span className="hidden sm:inline">Approach:</span>
              </div>
              {currentProblem.approaches.map((appr, idx) => (
                <button
                  key={appr.name}
                  onClick={() => onSelectApproach(idx)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                    selectedApproachIndex === idx
                      ? 'bg-indigo-600 text-white shadow-[0_0_10px_rgba(79,70,229,0.5)]'
                      : isDark
                      ? 'text-slate-400 hover:text-slate-200'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {appr.name}
                  {appr.isOptimal && (
                    <span className="ml-1 text-[9px] text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 px-1 py-0.2 rounded-full">
                      Optimal
                    </span>
                  )}
                </button>
              ))}
            </div>
          )}

          {/* View Code Files Modal Trigger */}
          {onOpenCodeModal && (
            <button
              onClick={onOpenCodeModal}
              title="View and export project source code files"
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                isDark
                  ? 'bg-white/5 border-white/10 hover:bg-white/10 text-slate-300'
                  : 'bg-slate-100 border-slate-200 hover:bg-slate-200 text-slate-800'
              }`}
            >
              <Code2 className="w-3.5 h-3.5 text-indigo-400" />
              <span className="hidden md:inline">Source Code</span>
            </button>
          )}

          {/* 2-Mode Toggle (Bright / Dark) */}
          <button
            onClick={toggleTheme}
            title={isDark ? 'Switch to Bright (Light) Mode' : 'Switch to Dark Mode'}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all shadow-sm ${
              isDark
                ? 'bg-amber-500/10 border-amber-500/20 text-amber-300 hover:bg-amber-500/20 shadow-[0_0_10px_rgba(245,158,11,0.2)]'
                : 'bg-indigo-50 border-indigo-200 text-indigo-700 hover:bg-indigo-100'
            }`}
          >
            {isDark ? (
              <>
                <Sun className="w-3.5 h-3.5 text-amber-400" />
                <span className="hidden sm:inline">Bright</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-indigo-600" />
                <span className="hidden sm:inline">Dark</span>
              </>
            )}
          </button>

          {/* Status Badge */}
          <div className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono uppercase tracking-widest flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>{isLoading ? 'Processing' : 'Ready'}</span>
          </div>
        </div>
      </div>
    </header>
  );
};


