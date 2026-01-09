
import React, { useState, useEffect } from 'react';

const Hero: React.FC = () => {
  const [headlineIndex, setHeadlineIndex] = useState(0);
  const [isCollabSequence, setIsCollabSequence] = useState(false);
  const [collabStep, setCollabStep] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [chaosLevel, setChaosLevel] = useState(0);
  const [isRebooting, setIsRebooting] = useState(false);

  const headlines = [
    "Math is just spicy counting.",
    "Currently debugging my life in production.",
    "Actually just three linear regressions in a trench coat.",
    "Wait, did I leave the GPU on?",
    "Building the future, one typo at a time.",
    "A Series of Interesting Diversions.",
    "Probably thinking about 4D espresso.",
    "Architecting intelligence."
  ];

  const collabSteps = [
    "Establishing Neural Link...",
    "Scanning for Synergy... [HIGH]",
    "Verifying Logic Gates... [OK]",
    "Checking Coffee Reserves... [READY]",
    "Compiling Proposal..."
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setHeadlineIndex((prev) => (prev + 1) % headlines.length);
    }, 3500);
    return () => clearInterval(interval);
  }, [headlines.length]);

  const handleDontClick = () => {
    if (isRebooting) return;
    setChaosLevel(prev => prev + 1);
    
    if (chaosLevel === 3) {
      setIsRebooting(true);
      setTimeout(() => {
        setChaosLevel(0);
        setIsRebooting(false);
      }, 3000);
    }
  };

  const handleCollab = () => {
    setIsCollabSequence(true);
    setCollabStep(0);
    const interval = setInterval(() => {
      setCollabStep(prev => {
        if (prev >= collabSteps.length - 1) {
          clearInterval(interval);
          setTimeout(() => {
            setIsCollabSequence(false);
            setIsModalOpen(true);
          }, 800);
          return prev;
        }
        return prev + 1;
      });
    }, 500);
  };

  const scrollToContact = () => {
    setIsModalOpen(false);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const getChaosClass = () => {
    switch (chaosLevel) {
      case 1: return 'animate-[pulse_0.4s_infinite] text-red-500';
      case 2: return 'skew-y-1 scale-95 blur-[0.3px] opacity-90';
      case 3: return 'invert rotate-1 blur-sm scale-105';
      default: return '';
    }
  };

  return (
    <section className={`min-h-[70vh] flex flex-col justify-center transition-all duration-500 relative ${getChaosClass()}`}>
      {isRebooting && (
        <div className="fixed inset-0 bg-black text-green-500 z-[1000] p-10 font-mono text-xs overflow-hidden flex flex-col">
          <p className="mb-2">SACHIT_OS: KERNEL PANIC</p>
          <p className="mb-2">Reason: CURIOSITY_LIMIT_EXCEEDED</p>
          {Array.from({ length: 30 }).map((_, i) => (
            <p key={i} className="opacity-40">0x{Math.random().toString(16).slice(2, 10).toUpperCase()} DUMPING_CORE_{i}</p>
          ))}
          <p className="mt-auto animate-pulse">REBOOTING LATENT SPACE...</p>
        </div>
      )}

      <div className="space-y-6">
        <div className="mono text-[9px] md:text-[10px] uppercase tracking-[0.5em] opacity-40 flex items-center gap-2">
          <span className={`w-2 h-2 rounded-full bg-current ${chaosLevel > 0 ? 'animate-ping' : 'animate-pulse'}`}></span>
          {chaosLevel === 0 ? 'STATUS: ACTIVE_CONSCIOUSNESS' : `WARNING: CHAOS_LEVEL_${chaosLevel}`}
        </div>
        
        <div className="min-h-[140px] md:min-h-[180px] lg:min-h-[220px] flex items-start">
          <h1 className="text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter leading-[0.85] max-w-5xl transition-all duration-700">
            {headlines[headlineIndex].split(' ').map((word, i) => (
              <span key={i} className={i % 2 === 1 ? "italic font-light text-zinc-500 dark:text-zinc-500" : ""}>
                {word}{' '}
              </span>
            ))}
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
          <div className="space-y-8">
            <div className="space-y-4">
               <p className="text-xl md:text-2xl font-light opacity-70 leading-snug max-w-lg">
                Hi, I'm Sachit. I design systems where <span className="text-current border-b border-current border-opacity-30 border-dotted pb-1">elegance</span> meets <span className="italic">entropy</span>.
              </p>
              <p className="mono text-[10px] md:text-[12px] opacity-40 uppercase tracking-[0.2em]">
                Built different. Optimized for curious browsers.
              </p>
            </div>
            
            <div className="flex flex-wrap gap-4">
               <button 
                 onClick={handleCollab}
                 disabled={isCollabSequence}
                 className="mono text-[10px] border border-current px-6 py-3 hover:bg-current hover:text-white dark:hover:text-black transition-all active:scale-95 disabled:opacity-50 tracking-widest"
               >
                 {isCollabSequence ? `[ ${collabSteps[collabStep]} ]` : '[ START_COLLAB ]'}
               </button>
               <button 
                 onClick={handleDontClick}
                 className={`mono text-[10px] border border-current px-6 py-3 transition-all active:scale-95 tracking-widest ${chaosLevel > 0 ? 'bg-red-500 text-white border-red-500 animate-pulse' : 'opacity-30 hover:opacity-100'}`}
               >
                 {chaosLevel === 0 ? "[ VOID_BUTTON ]" : chaosLevel === 1 ? "[ I_WARNED_YOU ]" : chaosLevel === 2 ? "[ EMERGENCY_STOP ]" : "[ DISCONNECTING ]"}
               </button>
            </div>
          </div>
          
          <div className="hidden md:flex flex-col justify-end items-end text-right">
            <div className="mono text-[10px] uppercase tracking-[0.3em] opacity-30 space-y-2">
              <p>Loc: 43.46° N // Waterloo</p>
              <p>Buffer: 0x{Math.floor(Math.random() * 65535).toString(16).toUpperCase()}</p>
              <p>Neural_Load: {Math.floor(Math.random() * 100)}%</p>
            </div>
          </div>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-white/60 dark:bg-black/60 backdrop-blur-xl">
          <div className="max-w-md w-full bg-white dark:bg-black border border-current p-10 shadow-2xl space-y-8 animate-in fade-in zoom-in duration-300">
            <div className="mono text-[10px] uppercase tracking-[0.4em] opacity-40 border-b border-current pb-2">Establish_Connection_v4.0</div>
            <h2 className="text-4xl font-bold tracking-tighter italic">Alpha detected.</h2>
            <p className="text-sm opacity-60 leading-relaxed">
              I'm always looking for researchers and engineers who enjoy solving non-trivial problems. Whether it's optimization or a better way to brew coffee, let's sync.
            </p>
            <div className="flex gap-4 pt-4">
               <button onClick={scrollToContact} className="flex-1 mono text-[11px] bg-current text-white dark:text-black py-4 hover:opacity-80 transition-opacity">
                 [ INITIALIZE_SYNC ]
               </button>
               <button onClick={() => setIsModalOpen(false)} className="px-6 mono text-[11px] border border-current py-4 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors">
                 [ ABORT ]
               </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Hero;
