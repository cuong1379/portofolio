import React, { Component, Suspense, lazy, useEffect, useState } from "react";

const ArcReactor = lazy(() => import("./ArcReactor"));

/* Pure-CSS reactor used while the 3D chunk loads, or if WebGL is unavailable */
const CssReactor = () => (
  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
    <div className="relative w-56 h-56 sm:w-72 sm:h-72">
      <div className="absolute inset-0 rounded-full border-[10px] border-[#132231] shadow-[0_0_80px_rgba(34,211,238,0.45),inset_0_0_40px_rgba(34,211,238,0.5)]" />
      <div className="absolute inset-6 rounded-full border-4 border-dashed border-cyan-300/70 animate-[spin_6s_linear_infinite]" />
      <div className="absolute inset-[30%] rounded-full bg-cyan-100 shadow-[0_0_60px_20px_rgba(34,211,238,0.8)] animate-pulse" />
    </div>
  </div>
);

class WebGLBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(err) {
    console.warn("3D reactor disabled:", err?.message);
  }
  render() {
    return this.state.failed ? <CssReactor /> : this.props.children;
  }
}

const hasWebGL = () => {
  try {
    const c = document.createElement("canvas");
    return !!(window.WebGL2RenderingContext && c.getContext("webgl2")) || !!c.getContext("webgl");
  } catch {
    return false;
  }
};

/* Live-updating readout numbers for the HUD */
const useTelemetry = (charging) => {
  const [t, setT] = useState({ output: 3.2, stability: 99.7, temp: 412, tokens: 0 });
  useEffect(() => {
    const id = setInterval(() => {
      setT((p) => ({
        output: +(charging ? 7.4 + Math.random() * 1.2 : 3.0 + Math.random() * 0.5).toFixed(2),
        stability: +(charging ? 92 + Math.random() * 4 : 99.4 + Math.random() * 0.5).toFixed(1),
        temp: Math.round(charging ? 980 + Math.random() * 90 : 405 + Math.random() * 15),
        tokens: p.tokens + Math.round(charging ? 4000 + Math.random() * 3000 : 300 + Math.random() * 500),
      }));
    }, 180);
    return () => clearInterval(id);
  }, [charging]);
  return t;
};

const Readout = ({ label, value, unit, className = "" }) => (
  <div className={`absolute font-hud text-[10px] sm:text-xs tracking-[0.2em] text-cyan-200/80 ${className}`}>
    <div className="text-cyan-400/60">{label}</div>
    <div className="font-orbitron text-sm sm:text-base text-cyan-100 drop-shadow-[0_0_6px_rgba(34,211,238,0.9)] tabular-nums">
      {value}
      <span className="ml-1 text-[10px] text-cyan-400/70">{unit}</span>
    </div>
  </div>
);

const Bracket = ({ className }) => (
  <svg viewBox="0 0 40 40" className={`absolute w-8 h-8 sm:w-10 sm:h-10 text-cyan-300/70 ${className}`}>
    <path d="M2 16 V2 H16" fill="none" stroke="currentColor" strokeWidth="2" />
  </svg>
);

/* SVG HUD rings drawn on top of the 3D canvas */
const HudRings = ({ charging }) => (
  <svg viewBox="0 0 400 400" className="absolute inset-0 m-auto w-[92%] h-[92%] pointer-events-none">
    <defs>
      <linearGradient id="hudGrad" x1="0" x2="1">
        <stop offset="0%" stopColor="#22d3ee" stopOpacity="0" />
        <stop offset="50%" stopColor="#67e8f9" stopOpacity="0.9" />
        <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
      </linearGradient>
    </defs>
    <g className="origin-center animate-[spin_40s_linear_infinite]" style={{ transformOrigin: "200px 200px" }}>
      <circle cx="200" cy="200" r="194" fill="none" stroke="#22d3ee" strokeOpacity="0.25" strokeWidth="1" strokeDasharray="2 6" />
    </g>
    <g className="animate-[spin_18s_linear_infinite_reverse]" style={{ transformOrigin: "200px 200px" }}>
      <circle cx="200" cy="200" r="184" fill="none" stroke="url(#hudGrad)" strokeWidth="2" strokeDasharray="90 260 30 200" />
    </g>
    <g className={charging ? "animate-[spin_1.5s_linear_infinite]" : "animate-[spin_10s_linear_infinite]"} style={{ transformOrigin: "200px 200px" }}>
      <path d="M200 6 A194 194 0 0 1 337 63" fill="none" stroke="#a5f3fc" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
      <path d="M200 394 A194 194 0 0 1 63 337" fill="none" stroke="#a5f3fc" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
    </g>
    {/* crosshair */}
    <g stroke="#22d3ee" strokeOpacity="0.35">
      <line x1="200" y1="0" x2="200" y2="22" />
      <line x1="200" y1="378" x2="200" y2="400" />
      <line x1="0" y1="200" x2="22" y2="200" />
      <line x1="378" y1="200" x2="400" y2="200" />
    </g>
  </svg>
);

const ReactorStage = ({ className = "w-full max-w-[640px]" }) => {
  const [charging, setCharging] = useState(false);
  const [webgl] = useState(() => (typeof window !== "undefined" ? hasWebGL() : false));
  const t = useTelemetry(charging);

  return (
    <div className={`relative aspect-square mx-auto ${className}`}>
      {/* backdrop glow */}
      <div
        className={`absolute inset-[12%] rounded-full bg-cyan-400/20 blur-[90px] transition-all duration-500 ${
          charging ? "scale-125 bg-cyan-300/40" : "scale-100"
        }`}
      />

      {webgl ? (
        <WebGLBoundary>
          <Suspense fallback={<CssReactor />}>
            <ArcReactor onCharge={setCharging} />
          </Suspense>
        </WebGLBoundary>
      ) : (
        <CssReactor />
      )}

      <div className="absolute inset-0 pointer-events-none">
        <HudRings charging={charging} />
        <Bracket className="top-0 left-0" />
        <Bracket className="top-0 right-0 rotate-90" />
        <Bracket className="bottom-0 right-0 rotate-180" />
        <Bracket className="bottom-0 left-0 -rotate-90" />

        <Readout label="CORE OUTPUT" value={t.output.toFixed(2)} unit="GJ/s" className="top-[6%] left-[4%]" />
        <Readout label="STABILITY" value={t.stability.toFixed(1)} unit="%" className="top-[6%] right-[4%] text-right" />
        <Readout label="CORE TEMP" value={t.temp} unit="K" className="bottom-[6%] left-[4%]" />
        <Readout label="TOKENS / SESSION" value={t.tokens.toLocaleString("en-US")} unit="tk" className="bottom-[6%] right-[4%] text-right" />

        <div className="absolute left-1/2 -translate-x-1/2 bottom-[-4%] sm:bottom-[-2%] font-hud text-[10px] sm:text-xs tracking-[0.35em] text-cyan-300/70 whitespace-nowrap">
          {charging ? (
            <span className="text-cyan-100 animate-pulse">⚡ OVERCHARGE ENGAGED ⚡</span>
          ) : (
            <span>[ HOLD TO OVERCHARGE ]</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReactorStage;
