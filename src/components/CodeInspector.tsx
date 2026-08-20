import React, { useState } from 'react';
import { Copy, Check, Code2 } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface CodeInspectorProps {
  codeSnippets: {
    python: string;
    javascript: string;
    java: string;
    cpp: string;
  };
  activeCodeLine: number;
}

type SupportedLanguage = 'python' | 'javascript' | 'java' | 'cpp';

export const CodeInspector: React.FC<CodeInspectorProps> = ({
  codeSnippets,
  activeCodeLine
}) => {
  const { isDark } = useTheme();
  const [selectedLang, setSelectedLang] = useState<SupportedLanguage>('python');
  const [copied, setCopied] = useState(false);

  const rawCode = codeSnippets[selectedLang] || codeSnippets.python || '';
  const lines = rawCode.split('\n');

  const handleCopy = () => {
    navigator.clipboard.writeText(rawCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const languages: { id: SupportedLanguage; label: string }[] = [
    { id: 'python', label: 'Python' },
    { id: 'javascript', label: 'JavaScript' },
    { id: 'java', label: 'Java' },
    { id: 'cpp', label: 'C++' }
  ];

  return (
    <div
      className={`w-full rounded-3xl overflow-hidden border shadow-xl flex flex-col h-full relative backdrop-blur-md transition-colors ${
        isDark
          ? 'bg-[#0a0c1a]/90 border-white/5 text-slate-200'
          : 'bg-white border-slate-200 text-slate-900 shadow-md'
      }`}
    >
      {/* Top subtle glow line */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />

      {/* Header with Language Tabs and Copy Button */}
      <div
        className={`flex items-center justify-between px-5 py-3 border-b ${
          isDark ? 'bg-[#0d1024]/80 border-white/5' : 'bg-slate-50 border-slate-200'
        }`}
      >
        <div className="flex items-center gap-2">
          <Code2 className="w-4 h-4 text-cyan-500" />
          <span className={`text-xs font-semibold ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            Code Sync
          </span>
          <div className={`flex rounded-full p-0.5 border ml-2 ${
            isDark ? 'bg-[#111325] border-white/5' : 'bg-slate-200/70 border-slate-300'
          }`}>
            {languages.map((lang) => (
              <button
                key={lang.id}
                onClick={() => setSelectedLang(lang.id)}
                className={`px-2.5 py-0.5 text-xs font-medium rounded-full transition-all ${
                  selectedLang === lang.id
                    ? 'bg-indigo-600 text-white shadow-[0_0_10px_rgba(79,70,229,0.5)]'
                    : isDark
                    ? 'text-slate-400 hover:text-slate-200'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {lang.label}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={handleCopy}
          title="Copy code"
          className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border transition-colors ${
            isDark
              ? 'bg-white/5 hover:bg-white/10 text-slate-300 border-white/5'
              : 'bg-white hover:bg-slate-100 text-slate-700 border-slate-300'
          }`}
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>

      {/* Code Viewer with Synchronized Line Highlighting */}
      <div
        className={`p-4 font-mono text-xs overflow-x-auto overflow-y-auto max-h-[380px] leading-6 select-text ${
          isDark ? 'bg-[#070814] text-slate-300' : 'bg-slate-900 text-slate-200'
        }`}
      >
        {lines.map((lineText, idx) => {
          const lineNumber = idx + 1;
          const isActive = lineNumber === activeCodeLine;

          return (
            <div
              key={`line-${lineNumber}`}
              className={`flex items-center transition-colors rounded-lg px-2 -mx-1 py-0.5 ${
                isActive
                  ? 'bg-cyan-500/15 text-cyan-300 font-semibold border-l-2 border-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.1)]'
                  : 'hover:bg-white/[0.04]'
              }`}
            >
              {/* Line Number & Active Marker */}
              <div className="flex items-center gap-1.5 w-9 shrink-0 select-none text-slate-500 font-mono text-[11px]">
                {isActive ? (
                  <span className="text-cyan-400 text-xs font-bold animate-pulse">➔</span>
                ) : (
                  <span className="w-2.5" />
                )}
                <span>{lineNumber}</span>
              </div>

              {/* Code text */}
              <div className="whitespace-pre flex-1 pl-2">
                {lineText || ' '}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};


