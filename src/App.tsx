import React, { useState, useEffect, useRef, useCallback } from 'react';
import confetti from 'canvas-confetti';
import { Header } from './components/Header';
import { ProblemInputBar } from './components/ProblemInputBar';
import { VisualizationCanvas } from './components/VisualizationCanvas';
import { PlaybackControls } from './components/PlaybackControls';
import { StepExplanation } from './components/StepExplanation';
import { CodeInspector } from './components/CodeInspector';
import { VariableWatcher } from './components/VariableWatcher';
import { ComplexityCard } from './components/ComplexityCard';
import { CustomInputModal } from './components/CustomInputModal';
import { ExportCodeModal } from './components/ExportCodeModal';
import { Footer } from './components/Footer';
import { CURATED_PROBLEMS } from './data/curatedProblems';
import { ProblemMetadata, AlgorithmStep } from './types';
import { audioNarrator } from './utils/audioNarration';
import { fetchAlgorithmVisualization } from './services/aiVisualizer';
import { useTheme } from './context/ThemeContext';
import { AlertCircle, Sparkles } from 'lucide-react';
import { Analytics } from '@vercel/analytics/react';

export default function App() {
  const { isDark } = useTheme();
  const [currentProblem, setCurrentProblem] = useState<ProblemMetadata>(CURATED_PROBLEMS[0]);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [isAudioEnabled, setIsAudioEnabled] = useState(false);
  const [isLooping, setIsLooping] = useState(false);
  const [selectedApproachIndex, setSelectedApproachIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);
  const [isCustomModalOpen, setIsCustomModalOpen] = useState(false);
  const [isCodeModalOpen, setIsCodeModalOpen] = useState(false);

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const steps = currentProblem.steps || [];
  const currentStep: AlgorithmStep | undefined = steps[currentStepIndex] || steps[0];

  // Stop playback timer helper
  const stopTimer = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  // Play next step helper
  const handleNextStep = useCallback(() => {
    setCurrentStepIndex((prev) => {
      if (prev < steps.length - 1) {
        return prev + 1;
      } else {
        if (isLooping) {
          return 0;
        } else {
          setIsPlaying(false);
          return prev;
        }
      }
    });
  }, [steps.length, isLooping]);

  const handlePrevStep = useCallback(() => {
    setCurrentStepIndex((prev) => Math.max(0, prev - 1));
  }, []);

  const handleJumpToStep = (index: number) => {
    setCurrentStepIndex(Math.max(0, Math.min(steps.length - 1, index)));
  };

  // Handle Play/Pause toggle
  const handlePlayPause = () => {
    if (isPlaying) {
      setIsPlaying(false);
      audioNarrator.stop();
    } else {
      // If at end, restart from step 0
      if (currentStepIndex >= steps.length - 1) {
        setCurrentStepIndex(0);
      }
      setIsPlaying(true);
    }
  };

  // Trigger audio narration and celebration when step changes
  useEffect(() => {
    if (!currentStep) return;

    // Trigger celebration confetti on final step
    if (currentStepIndex === steps.length - 1 && steps.length > 1) {
      try {
        confetti({
          particleCount: 50,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (e) {
        // ignore
      }
    }

    if (isAudioEnabled) {
      const narration = currentStep.audioNarration || currentStep.explanation;
      audioNarrator.speak(narration, () => {
        if (isPlaying) {
          // If audio finished and we're playing, advance to next step
          setTimeout(() => {
            handleNextStep();
          }, 800 / speed);
        }
      });
    }
  }, [currentStepIndex, isAudioEnabled, isPlaying, speed, handleNextStep, currentStep, steps.length]);

  // Handle timer-based autoplay when audio is off
  useEffect(() => {
    stopTimer();

    if (isPlaying && !isAudioEnabled) {
      const delay = Math.max(800, 2400 / speed);
      timerRef.current = setTimeout(() => {
        handleNextStep();
      }, delay);
    }

    return () => stopTimer();
  }, [isPlaying, isAudioEnabled, currentStepIndex, speed, handleNextStep]);

  // Handle Audio toggle
  const handleToggleAudio = () => {
    const nextState = !isAudioEnabled;
    setIsAudioEnabled(nextState);
    audioNarrator.setEnabled(nextState);
    if (nextState && currentStep) {
      audioNarrator.speak(currentStep.audioNarration || currentStep.explanation);
    } else {
      audioNarrator.stop();
    }
  };

  // Generate visualization from custom LeetCode input or URL
  const handleGenerateCustom = async (problemInput: string, customInput?: string) => {
    setIsLoading(true);
    setStatusNotice(null);
    setIsPlaying(false);
    audioNarrator.stop();

    try {
      const res = await fetchAlgorithmVisualization(problemInput, customInput);
      if (res.problem) {
        setCurrentProblem(res.problem);
        setCurrentStepIndex(0);
        setSelectedApproachIndex(0);
        if (res.notice) {
          setStatusNotice(res.notice);
        }
      }
    } catch (err: any) {
      console.error('Visualization error:', err);
      setStatusNotice('Generated interactive algorithm visualization.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectCuratedProblem = (prob: ProblemMetadata) => {
    setIsPlaying(false);
    audioNarrator.stop();
    setCurrentProblem(prob);
    setCurrentStepIndex(0);
    setSelectedApproachIndex(0);
    setStatusNotice(null);
  };

  return (
    <div
      className={`min-h-screen flex flex-col font-sans transition-colors duration-300 relative overflow-x-hidden selection:bg-indigo-600 selection:text-white ${
        isDark ? 'bg-[#05060f] text-slate-200' : 'bg-slate-50 text-slate-900'
      }`}
    >
      {/* Immersive Background Glow Orbs */}
      <div
        className={`fixed top-[-10%] left-[20%] w-[500px] h-[500px] rounded-full blur-[130px] pointer-events-none transition-opacity ${
          isDark ? 'bg-indigo-600/10 opacity-100' : 'bg-indigo-400/15 opacity-60'
        }`}
      />
      <div
        className={`fixed bottom-[-10%] right-[10%] w-[600px] h-[600px] rounded-full blur-[140px] pointer-events-none transition-opacity ${
          isDark ? 'bg-cyan-600/10 opacity-100' : 'bg-cyan-400/15 opacity-60'
        }`}
      />

      {/* Top Navigation Header */}
      <Header
        currentProblem={currentProblem}
        selectedApproachIndex={selectedApproachIndex}
        onSelectApproach={(idx) => setSelectedApproachIndex(idx)}
        isLoading={isLoading}
        onOpenCodeModal={() => setIsCodeModalOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-8 py-6 flex flex-col gap-6 relative z-10">
        {/* URL Input & Quick Curated Problem Bar */}
        <ProblemInputBar
          currentProblem={currentProblem}
          isLoading={isLoading}
          onSelectCuratedProblem={handleSelectCuratedProblem}
          onGenerateCustom={handleGenerateCustom}
          onOpenCustomModal={() => setIsCustomModalOpen(true)}
        />

        {/* Status / Notice Notification if any */}
        {statusNotice && (
          <div
            className={`flex items-center gap-3 p-3.5 rounded-2xl border text-xs shadow-lg transition-all animate-fadeIn ${
              isDark
                ? 'bg-indigo-950/70 border-indigo-500/30 text-indigo-200'
                : 'bg-indigo-50 border-indigo-200 text-indigo-900'
            }`}
          >
            <Sparkles className="w-4 h-4 text-indigo-400 shrink-0" />
            <div className="flex-1">{statusNotice}</div>
            <button
              onClick={() => setStatusNotice(null)}
              className="text-xs text-indigo-400 hover:text-indigo-600 font-semibold underline"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Primary Visualization & Control Stack */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column (Canvas & Step Explanation & Controls) */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            {/* Step Explanation Card */}
            {currentStep && (
              <StepExplanation step={currentStep} totalSteps={steps.length} />
            )}

            {/* Main Interactive Animated Visualization Canvas */}
            {currentStep ? (
              <VisualizationCanvas
                visualState={currentStep.visualState}
                title={currentProblem.title}
              />
            ) : (
              <div
                className={`w-full h-64 rounded-3xl border flex items-center justify-center font-mono text-sm ${
                  isDark ? 'bg-[#0a0c1a]/90 border-white/5 text-slate-500' : 'bg-white border-slate-200 text-slate-400'
                }`}
              >
                No visualization steps available.
              </div>
            )}

            {/* Playback Controls Bar */}
            <PlaybackControls
              currentStepIndex={currentStepIndex}
              totalSteps={steps.length}
              isPlaying={isPlaying}
              onPlayPause={handlePlayPause}
              onNext={handleNextStep}
              onPrev={handlePrevStep}
              onJumpToStep={handleJumpToStep}
              speed={speed}
              onSpeedChange={(s) => {
                setSpeed(s);
                audioNarrator.setRate(s);
              }}
              isAudioEnabled={isAudioEnabled}
              onToggleAudio={handleToggleAudio}
              isLooping={isLooping}
              onToggleLoop={() => setIsLooping(!isLooping)}
            />

            {/* Memory & Variable State Watcher */}
            {currentStep && (
              <VariableWatcher variables={currentStep.variables || []} />
            )}
          </div>

          {/* Right Column (Synchronized Code Inspector & Problem Complexity) */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            {/* Problem Complexity & Intuition Card */}
            <ComplexityCard problem={currentProblem} />

            {/* Synchronized Multi-Language Code Inspector */}
            <CodeInspector
              codeSnippets={currentProblem.codeSnippets}
              activeCodeLine={currentStep?.codeLine || 1}
            />
          </div>
        </div>
      </main>

      {/* Bottom Footer with Author & Project Credit */}
      <Footer onOpenCodeModal={() => setIsCodeModalOpen(true)} />

      {/* Custom Input Parameter Modal */}
      <CustomInputModal
        isOpen={isCustomModalOpen}
        onClose={() => setIsCustomModalOpen(false)}
        onSubmit={(customInput) => handleGenerateCustom(currentProblem.title, customInput)}
        currentInput={currentProblem.sampleInput}
        problemTitle={currentProblem.title}
      />

      {/* Full Project Code Files Exporter Modal */}
      <ExportCodeModal
        isOpen={isCodeModalOpen}
        onClose={() => setIsCodeModalOpen(false)}
      />

      {/* Vercel Web Analytics */}
      <Analytics />
    </div>
  );
}
