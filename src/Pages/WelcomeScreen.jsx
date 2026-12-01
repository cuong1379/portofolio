import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const BOOT_LINES = [
  "Initializing neural core",
  "Loading LLM modules",
  "Mounting vector memory",
  "Calibrating arc reactor",
  "Syncing agent protocols",
];

const DURATION = 3200; // ms

const WelcomeScreen = ({ onLoadingComplete }) => {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // warm up the 3D chunk while the boot sequence plays
    import("../components/reactor/ArcReactor");
    const start = performance.now();
    let raf;
    const tick = (now) => {
      const p = Math.min((now - start) / DURATION, 1);
      setProgress(Math.round((1 - Math.pow(1 - p, 2)) * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(() => setVisible(false), 450);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const linesDone = Math.floor((progress / 100) * BOOT_LINES.length);
  const R = 70;
  const C = 2 * Math.PI * R;

  return (
    <AnimatePresence onExitComplete={() => onLoadingComplete?.()}>
      {visible && (
        <motion.div
          key="boot"
          className="fixed inset-0 z-[100] bg-[#01060d] flex items-center justify-center overflow-hidden"
          exit={{ opacity: 0, scale: 1.15, filter: "blur(12px)" }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
        >
          <div className="absolute inset-0 hud-grid opacity-40" />
          <div className="absolute inset-0 scanlines opacity-10 pointer-events-none" />
          <div className="absolute w-[60vmin] h-[60vmin] rounded-full bg-cyan-400/10 blur-[100px]" />

          <div className="relative flex flex-col items-center gap-8 px-6">
            {/* mini reactor + progress ring */}
            <div className="relative w-44 h-44">
              <svg viewBox="0 0 160 160" className="absolute inset-0 -rotate-90">
                <circle cx="80" cy="80" r={R} fill="none" stroke="#0e2a3a" strokeWidth="6" />
                <circle
                  cx="80"
                  cy="80"
                  r={R}
                  fill="none"
                  stroke="#67e8f9"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray={C}
                  strokeDashoffset={C * (1 - progress / 100)}
                  style={{ filter: "drop-shadow(0 0 8px #22d3ee)" }}
                />
              </svg>
              <div className="absolute inset-5 rounded-full border-2 border-dashed border-cyan-300/50 animate-[spin_3s_linear_infinite]" />
              <div className="absolute inset-9 rounded-full border border-cyan-300/30 animate-[spin_5s_linear_infinite_reverse]" />
              <div
                className="absolute inset-[34%] rounded-full bg-cyan-50"
                style={{
                  boxShadow: `0 0 ${20 + progress * 0.6}px ${6 + progress * 0.2}px rgba(34,211,238,${0.4 + progress / 200})`,
                  opacity: 0.35 + progress / 160,
                }}
              />
            </div>

            <div className="text-center">
              <div className="font-orbitron text-4xl sm:text-5xl font-black text-white tabular-nums drop-shadow-[0_0_20px_rgba(34,211,238,0.8)]">
                {progress}
                <span className="text-cyan-300 text-2xl">%</span>
              </div>
              <div className="mt-2 font-hud tracking-[0.5em] text-xs sm:text-sm text-cyan-300/80">
                {progress >= 100 ? "SYSTEM ONLINE" : "BOOTING ARC CORE"}
              </div>
            </div>

            <div className="w-[min(88vw,380px)] font-hud text-xs sm:text-sm text-cyan-100/80 space-y-1">
              {BOOT_LINES.map((l, i) => (
                <div key={l} className={`flex justify-between transition-opacity duration-300 ${i <= linesDone ? "opacity-100" : "opacity-0"}`}>
                  <span>
                    <span className="text-cyan-400/60">&gt; </span>
                    {l}
                    {i === linesDone && progress < 100 && <span className="animate-blink">_</span>}
                  </span>
                  <span className={i < linesDone ? "text-cyan-300" : "text-cyan-300/40"}>{i < linesDone ? "[ OK ]" : "[ .. ]"}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default WelcomeScreen;
