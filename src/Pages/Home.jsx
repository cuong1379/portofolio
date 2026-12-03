import React, { useEffect, useState, memo } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Instagram, Cpu, ArrowRight, ChevronDown } from "lucide-react";
import ReactorStage from "../components/reactor/ReactorStage";

// ---------------- Content ----------------
const ROLES = [
  "Building autonomous LLM agents",
  "Shipping RAG pipelines to prod",
  "Turning models into products",
  "Ex-Frontend. Now full-stack AI.",
];
const STACK = ["LLM Agents", "RAG", "Python", "PyTorch", "Vector DB", "MCP", "React", "TypeScript"];
const STATS = [
  { value: "6+", label: "Years shipping" },
  { value: "FE→AI", label: "Evolution" },
  { value: "∞", label: "Curiosity" },
];
const SOCIAL_LINKS = [
  { icon: Github, link: "https://github.com/cuong1379", label: "GitHub" },
  { icon: Linkedin, link: "https://www.linkedin.com/in/nguyen-cuong-825a98160/", label: "LinkedIn" },
  { icon: Instagram, link: "https://www.instagram.com/cuong_shawn", label: "Instagram" },
];

// ---------------- Small pieces ----------------
const useTypewriter = (words, { type = 55, erase = 28, pause = 1800 } = {}) => {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [erasing, setErasing] = useState(false);

  useEffect(() => {
    const word = words[i % words.length];
    let timeout;
    if (!erasing && text === word) timeout = setTimeout(() => setErasing(true), pause);
    else if (erasing && text === "") {
      setErasing(false);
      setI((v) => v + 1);
    } else {
      timeout = setTimeout(
        () => setText(erasing ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1)),
        erasing ? erase : type
      );
    }
    return () => clearTimeout(timeout);
  }, [text, erasing, i, words, type, erase, pause]);

  return text;
};

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24, filter: "blur(8px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
});

const StatusBadge = memo(() => (
  <motion.div {...fadeUp(0.1)} className="inline-flex items-center gap-3 px-4 py-1.5 hud-chip">
    <span className="relative flex h-2.5 w-2.5">
      <span className="absolute inline-flex h-full w-full rounded-full bg-cyan-300 opacity-75 animate-ping" />
      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-cyan-300 shadow-[0_0_10px_#22d3ee]" />
    </span>
    <span className="font-hud text-xs sm:text-sm tracking-[0.3em] text-cyan-200">SYSTEM ONLINE · ARC CORE v5.0</span>
  </motion.div>
));

const Title = memo(() => (
  <motion.h1 {...fadeUp(0.25)} className="font-orbitron font-black leading-[0.95] tracking-tight">
    <span className="block font-hud font-semibold text-base sm:text-lg tracking-[0.4em] text-cyan-300/80 mb-3">
      HI, I&apos;M SHAWN —
    </span>
    <span className="glitch block text-5xl sm:text-6xl xl:text-7xl text-white" data-text="AI ENGINEER">
      AI ENGINEER
    </span>
    <span className="mt-3 flex items-center gap-3 text-2xl sm:text-3xl xl:text-4xl">
      <span className="text-gradient-arc">PRO MAX</span>
      <span className="hud-chip px-2 py-0.5 font-hud text-[10px] sm:text-xs tracking-[0.25em] text-cyan-200 font-semibold">
        MK-V
      </span>
    </span>
  </motion.h1>
));

const CTA = ({ href, children, primary, icon: Icon }) => (
  <a
    href={href}
    className={`group relative inline-flex items-center gap-2 px-6 py-3 font-hud font-bold tracking-[0.2em] text-sm uppercase transition-all duration-300 hud-cut ${
      primary
        ? "bg-cyan-300 text-[#01060d] hover:bg-white shadow-[0_0_30px_rgba(34,211,238,0.55)] hover:shadow-[0_0_50px_rgba(165,243,252,0.9)]"
        : "bg-cyan-400/5 text-cyan-200 border border-cyan-300/40 hover:bg-cyan-400/15 hover:text-white"
    }`}
  >
    <span className="absolute inset-0 overflow-hidden hud-cut">
      <span className="absolute -left-full top-0 h-full w-1/2 bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-[-20deg] shine-bar" />
    </span>
    <span className="relative">{children}</span>
    <Icon className="relative w-4 h-4 transition-transform group-hover:translate-x-1" />
  </a>
);

// ---------------- Page ----------------
const Home = () => {
  const role = useTypewriter(ROLES);

  return (
    <section id="Home" className="relative min-h-screen overflow-hidden">
      {/* scanlines */}
      <div className="pointer-events-none absolute inset-0 z-20 scanlines opacity-[0.07]" />

      <div className="relative z-10 mx-auto max-w-[1400px] px-[5%] lg:px-[6%] pt-24 pb-16 lg:pt-24 lg:pb-20 min-h-screen grid lg:grid-cols-[1.05fr_1fr] items-center gap-6 lg:gap-4">
        {/* Reactor — first on mobile */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 lg:order-2 w-full max-w-[min(92vw,640px)] mx-auto"
        >
          <ReactorStage />
        </motion.div>

        {/* Copy */}
        <div className="order-2 lg:order-1 space-y-7 text-left">
          <StatusBadge />
          <Title />

          <motion.div {...fadeUp(0.45)} className="flex items-center gap-3 font-hud text-lg sm:text-xl text-cyan-100/90 h-8">
            <Cpu className="w-5 h-5 text-cyan-300 shrink-0" />
            <span className="text-cyan-400/70">&gt;</span>
            <span>{role}</span>
            <span className="w-[3px] h-5 bg-cyan-300 shadow-[0_0_8px_#22d3ee] animate-blink" />
          </motion.div>

          <motion.p {...fadeUp(0.6)} className="max-w-xl text-base sm:text-lg leading-relaxed text-slate-300/80">
            Forged as a <span className="text-white font-medium">Frontend Engineer</span>, upgraded to{" "}
            <span className="text-cyan-300 font-medium">AI Engineer</span>. I design and ship intelligent systems —
            LLM agents, RAG pipelines and the interfaces that make them feel like magic.
          </motion.p>

          <motion.div {...fadeUp(0.75)} className="flex flex-wrap gap-2">
            {STACK.map((s, i) => (
              <span
                key={s}
                className="hud-chip px-3 py-1 font-hud text-xs sm:text-sm tracking-wider text-cyan-100/80 hover:text-white hover:border-cyan-300/70 transition-colors"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                {s}
              </span>
            ))}
          </motion.div>

          <motion.div {...fadeUp(0.9)} className="flex flex-wrap gap-4 pt-1">
            <CTA href="#Projects" primary icon={ArrowRight}>
              Projects
            </CTA>
            <CTA href="#Inbox" icon={Mail}>
              Secret Inbox
            </CTA>
          </motion.div>

          <motion.div {...fadeUp(1.05)} className="flex items-center gap-6 sm:gap-10 pt-2">
            {STATS.map((s) => (
              <div key={s.label}>
                <div className="font-orbitron text-2xl sm:text-3xl font-bold text-white drop-shadow-[0_0_12px_rgba(34,211,238,0.6)]">
                  {s.value}
                </div>
                <div className="font-hud text-[10px] sm:text-xs tracking-[0.25em] uppercase text-cyan-300/60">{s.label}</div>
              </div>
            ))}
            <div className="hidden sm:block h-10 w-px bg-cyan-300/20" />
            <div className="hidden sm:flex gap-3">
              {SOCIAL_LINKS.map(({ icon: Icon, link, label }) => (
                <a
                  key={label}
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="p-2.5 hud-chip text-cyan-200/70 hover:text-white hover:shadow-[0_0_20px_rgba(34,211,238,0.5)] transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <a
        href="#About"
        className="absolute z-10 bottom-6 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-1 font-hud text-[10px] tracking-[0.4em] text-cyan-300/60 hover:text-cyan-200"
      >
        SCROLL
        <ChevronDown className="w-4 h-4 animate-bounce" />
      </a>
    </section>
  );
};

export default memo(Home);
