import React from 'react';
import { Sparkles, Code2, Heart, Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface FooterProps {
  onOpenCodeModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenCodeModal }) => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <footer className={`w-full border-t mt-12 py-8 transition-colors ${
      isDark ? 'border-white/5 bg-[#070914] text-slate-400' : 'border-slate-200 bg-white text-slate-600'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left: Brand & Tagline */}
        <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
          <div className="brand-icon-badge w-7 h-7 rounded-lg">
            <img
              src="/icon.svg"
              alt="VisualizeLogic Logo"
              className="w-4 h-4 drop-shadow"
            />
          </div>
          <div>
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <span className={`font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>VisualizeLogic</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                v2.0
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Interactive Algorithm Intelligence & Step-by-Step State Visualizer
            </p>
          </div>
        </div>

        {/* Center: Developed by Armaan Akhtar Badge */}
        <div className="flex items-center gap-2 px-4 py-2 rounded-full border shadow-sm transition-all text-xs font-medium bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-pink-500/10 border-indigo-500/20">
          <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 animate-pulse" />
          <span>Developed by <strong className={`font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>Armaan Akhtar</strong></span>
        </div>

        {/* Right: Actions & Theme Toggle */}
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenCodeModal}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
              isDark
                ? 'bg-white/5 border-white/10 hover:bg-white/10 text-slate-300'
                : 'bg-slate-100 border-slate-200 hover:bg-slate-200 text-slate-800'
            }`}
          >
            <Code2 className="w-3.5 h-3.5 text-indigo-400" />
            <span>View Code Files</span>
          </button>

          <button
            onClick={toggleTheme}
            title={isDark ? 'Switch to Bright/Light mode' : 'Switch to Dark mode'}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
              isDark
                ? 'bg-amber-500/10 border-amber-500/20 text-amber-300 hover:bg-amber-500/20'
                : 'bg-indigo-50 border-indigo-200 text-indigo-700 hover:bg-indigo-100'
            }`}
          >
            {isDark ? (
              <>
                <Sun className="w-3.5 h-3.5 text-amber-400" />
                <span>Bright Mode</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-indigo-600" />
                <span>Dark Mode</span>
              </>
            )}
          </button>
        </div>
      </div>
    </footer>
  );
};
