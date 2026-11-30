import React, { useState, useEffect } from 'react';
import { Terminal, Check } from 'lucide-react';

export const TerminalCard: React.FC = () => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timer1 = setTimeout(() => setStep(1), 400);
    const timer2 = setTimeout(() => setStep(2), 900);
    const timer3 = setTimeout(() => setStep(3), 1400);
    const timer4 = setTimeout(() => setStep(4), 1900);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, []);

  return (
    <div className="w-full max-w-md bg-[#0c121e]/90 border border-slate-800 rounded-xl overflow-hidden shadow-2xl backdrop-blur-sm">
      {/* Terminal Title Bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#090d16] border-b border-slate-800/80">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full bg-rose-500/80"></div>
          <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
          <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
        </div>
        <div className="flex items-center space-x-1.5 text-xs text-slate-400 font-mono">
          <Terminal size={13} className="text-emerald-400" />
          <span>portfolio-admin</span>
        </div>
        <div className="w-12"></div>
      </div>

      {/* Terminal Output */}
      <div className="p-5 font-mono text-xs sm:text-sm space-y-2.5 text-slate-300">
        <div className="flex items-center space-x-2 text-emerald-400">
          <span className="text-slate-500 font-semibold">$</span>
          <span className="text-slate-200">portfolio.init()</span>
        </div>

        {step >= 1 && (
          <div className="flex items-center space-x-2 text-emerald-400 transition-opacity duration-300">
            <Check size={14} className="text-emerald-400" />
            <span className="text-slate-300">Profile management ready</span>
          </div>
        )}

        {step >= 2 && (
          <div className="flex items-center space-x-2 text-emerald-400 transition-opacity duration-300">
            <Check size={14} className="text-emerald-400" />
            <span className="text-slate-300">Skills management ready</span>
          </div>
        )}

        {step >= 3 && (
          <div className="flex items-center space-x-2 text-emerald-400 transition-opacity duration-300">
            <Check size={14} className="text-emerald-400" />
            <span className="text-slate-300">Project management ready</span>
          </div>
        )}

        {step >= 4 && (
          <div className="flex items-center space-x-2 pt-1 text-slate-400">
            <span className="text-emerald-400 font-semibold">$</span>
            <span className="inline-block w-2.5 h-4 bg-emerald-400 terminal-cursor ml-1"></span>
          </div>
        )}
      </div>
    </div>
  );
};
