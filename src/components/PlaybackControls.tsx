import React, { useEffect } from 'react';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  RotateCcw,
  Volume2,
  VolumeX,
  Repeat
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface PlaybackControlsProps {
  currentStepIndex: number;
  totalSteps: number;
  isPlaying: boolean;
  onPlayPause: () => void;
  onNext: () => void;
  onPrev: () => void;
  onJumpToStep: (index: number) => void;
  speed: number;
  onSpeedChange: (speed: number) => void;
  isAudioEnabled: boolean;
  onToggleAudio: () => void;
  isLooping: boolean;
  onToggleLoop: () => void;
}

export const PlaybackControls: React.FC<PlaybackControlsProps> = ({
  currentStepIndex,
  totalSteps,
  isPlaying,
  onPlayPause,
  onNext,
  onPrev,
  onJumpToStep,
  speed,
  onSpeedChange,
  isAudioEnabled,
  onToggleAudio,
  isLooping,
  onToggleLoop
}) => {
  const { isDark } = useTheme();

  // Keyboard navigation shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger if user is typing in an input or textarea
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) {
        return;
      }
      if (e.code === 'Space') {
        e.preventDefault();
        onPlayPause();
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        onNext();
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        onPrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onPlayPause, onNext, onPrev]);

  const speedOptions = [0.5, 1, 1.5, 2];
  const progressPercent = totalSteps > 1 ? (currentStepIndex / (totalSteps - 1)) * 100 : 100;

  return (
    <div
      className={`w-full rounded-3xl p-6 border shadow-xl backdrop-blur-md flex flex-col gap-4 relative overflow-hidden transition-colors ${
        isDark
          ? 'bg-[#0a0c1a]/90 border-white/5 text-slate-200'
          : 'bg-white border-slate-200 text-slate-900 shadow-md'
      }`}
    >
      {/* Subtle top glow line */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent" />

      {/* Scrubber Progress Slider with Glow */}
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between text-[11px] font-mono">
          <span className="text-indigo-500 font-semibold tracking-wider uppercase">
            Step {currentStepIndex + 1} of {totalSteps}
          </span>
          <span className={isDark ? 'text-slate-500' : 'text-slate-500'}>
            {Math.round(progressPercent)}% completed
          </span>
        </div>

        <div className="relative flex items-center h-4 group">
          {/* Custom background track */}
          <div className={`w-full h-1.5 rounded-full overflow-hidden ${isDark ? 'bg-slate-800/80' : 'bg-slate-200'}`}>
            <div
              className="h-full bg-gradient-to-r from-indigo-500 to-cyan-400 rounded-full shadow-[0_0_12px_rgba(79,70,229,0.8)] transition-all duration-200"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          {/* Actual range input transparent overlay for seamless scrubbing */}
          <input
            type="range"
            min={0}
            max={Math.max(0, totalSteps - 1)}
            value={currentStepIndex}
            onChange={(e) => onJumpToStep(parseInt(e.target.value, 10))}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
        </div>
      </div>

      {/* Main Buttons & Speed Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
        {/* Left: Step navigation buttons with circular play button */}
        <div className="flex items-center space-x-3 sm:space-x-4">
          <button
            id="jump-start-btn"
            onClick={() => onJumpToStep(0)}
            disabled={currentStepIndex === 0}
            title="Jump to Start"
            className={`p-2.5 rounded-full disabled:opacity-30 transition-colors ${
              isDark
                ? 'hover:bg-white/5 text-slate-400 hover:text-white'
                : 'hover:bg-slate-100 text-slate-500 hover:text-slate-900'
            }`}
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <button
            id="prev-step-btn"
            onClick={onPrev}
            disabled={currentStepIndex === 0}
            title="Previous Step (Left Arrow)"
            className={`p-2.5 rounded-full disabled:opacity-30 transition-colors ${
              isDark
                ? 'hover:bg-white/5 text-slate-400 hover:text-white'
                : 'hover:bg-slate-100 text-slate-500 hover:text-slate-900'
            }`}
          >
            <SkipBack className="w-4 h-4" />
          </button>

          {/* Central Prominent Play Button */}
          <button
            id="play-pause-btn"
            onClick={onPlayPause}
            title={isPlaying ? 'Pause (Space)' : 'Auto Play (Space)'}
            className={`w-12 h-12 rounded-full flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition duration-200 ${
              isDark
                ? 'bg-white hover:bg-slate-100 text-slate-950 shadow-[0_0_20px_rgba(255,255,255,0.25)]'
                : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-500/30'
            }`}
          >
            {isPlaying ? (
              <Pause className={`w-5 h-5 fill-current ${isDark ? 'text-slate-950' : 'text-white'}`} />
            ) : (
              <Play className={`w-5 h-5 fill-current ml-0.5 ${isDark ? 'text-slate-950' : 'text-white'}`} />
            )}
          </button>

          <button
            id="next-step-btn"
            onClick={onNext}
            disabled={currentStepIndex >= totalSteps - 1}
            title="Next Step (Right Arrow)"
            className={`p-2.5 rounded-full disabled:opacity-30 transition-colors ${
              isDark
                ? 'hover:bg-white/5 text-slate-400 hover:text-white'
                : 'hover:bg-slate-100 text-slate-500 hover:text-slate-900'
            }`}
          >
            <SkipForward className="w-4 h-4" />
          </button>
        </div>

        {/* Right: Controls for Speed, Audio Narration, and Loop */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          {/* Speed Selector */}
          <div className={`flex items-center rounded-full p-1 border shadow-inner ${
            isDark ? 'bg-[#111325] border-white/5' : 'bg-slate-100 border-slate-200'
          }`}>
            <span className="text-[10px] text-slate-500 font-mono pl-2 pr-1 uppercase hidden sm:inline">
              Speed
            </span>
            {speedOptions.map((s) => (
              <button
                key={`speed-${s}`}
                onClick={() => onSpeedChange(s)}
                className={`px-2.5 py-0.5 rounded-full text-xs font-mono font-medium transition-all ${
                  speed === s
                    ? 'bg-indigo-600 text-white shadow-[0_0_10px_rgba(79,70,229,0.5)]'
                    : isDark
                    ? 'text-slate-400 hover:text-slate-200'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {s}x
              </button>
            ))}
          </div>

          {/* Loop Toggle */}
          <button
            id="loop-btn"
            onClick={onToggleLoop}
            title={isLooping ? 'Looping enabled' : 'Enable loop'}
            className={`p-2 rounded-full border transition-all ${
              isLooping
                ? 'bg-indigo-500/20 border-indigo-500/50 text-indigo-400 shadow-[0_0_12px_rgba(79,70,229,0.4)]'
                : isDark
                ? 'bg-white/5 border-white/5 text-slate-400 hover:text-slate-200'
                : 'bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-900'
            }`}
          >
            <Repeat className="w-4 h-4" />
          </button>

          {/* Audio Voice Narration Toggle */}
          <button
            id="audio-narration-btn"
            onClick={onToggleAudio}
            title={isAudioEnabled ? 'Mute voice narration' : 'Enable voice narration tutor'}
            className={`px-3 py-1.5 rounded-full border flex items-center gap-1.5 text-xs font-medium transition-all ${
              isAudioEnabled
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.3)]'
                : isDark
                ? 'bg-white/5 border-white/5 text-slate-400 hover:text-slate-200'
                : 'bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-900'
            }`}
          >
            {isAudioEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline font-mono text-[11px]">{isAudioEnabled ? 'Voice ON' : 'Voice OFF'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};


