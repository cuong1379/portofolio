import React, { useEffect, useState, memo } from "react";
import { motion } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  Instagram,
  Cpu,
  ArrowRight,
  ChevronDown,
} from "lucide-react";
import ReactorStage from "../components/reactor/ReactorStage";

// ---------------- Content ----------------
const ROLES = [
  "Building autonomous LLM agents",
  "Shipping RAG pipelines to prod",
  "Turning models into products",
  "Ex-Frontend. Now full-stack AI.",
];
const STACK = [
  "LLM Agents",
  "RAG",
  "Python",
  "PyTorch",
  "Vector DB",
  "MCP",
  "React",
  "TypeScript",
];
const SOCIAL_LINKS = [
  { icon: Github, link: "https://github.com/cuong1379", label: "GitHub" },
  {
    icon: Linkedin,
    link: "https://www.linkedin.com/in/nguyen-cuong-825a98160/",
    label: "LinkedIn",
  },
  {
    icon: Instagram,
    link: "https://www.instagram.com/cuong_shawn",
    label: "Instagram",
  },
];

// ---------------- Small pieces ----------------
const useTypewriter = (words, { type = 55, erase = 28, pause = 1800 } = {}) => {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [erasing, setErasing] = useState(false);

  useEffect(() => {
    const word = words[i % words.length];
    let timeout;
    if (!erasing && text === word)
      timeout = setTimeout(() => setErasing(true), pause);
    else if (erasing && text === "") {
      setErasing(false);
      setI((v) => v + 1);
    } else {
      timeout = setTimeout(
        () =>
          setText(
            erasing
              ? word.slice(0, text.length - 1)
              : word.slice(0, text.length + 1),
          ),
        erasing ? erase : type,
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
  <motion.div
    {...fadeUp(0.1)}
    className="inline-flex items-center gap-3 px-4 py-1.5 hud-chip"
  >
    <span className="relative flex h-2.5 w-2.5">
      <span className="absolute inline-flex h-full w-full rounded-full bg-cyan-300 opacity-75 animate-ping" />
      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-cyan-300 shadow-[0_0_10px_#22d3ee]" />
    </span>
    <span className="font-hud text-xs sm:text-sm tracking-[0.3em] text-cyan-200 whitespace-nowrap">
      SYSTEM ONLINE<span className="hidden sm:inline"> · ARC CORE v5.0</span>
    </span>
  </motion.div>
));

const CTA = ({ href, children, primary, icon: Icon }) => (
  <a
    href={href}
    className={`group relative inline-flex items-center gap-2 px-5 sm:px-6 py-3 font-hud font-bold tracking-[0.2em] text-sm uppercase transition-all duration-300 hud-cut ${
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

// Giant headline that sits on the layer *behind* the reactor, drifting against the cursor
const BackTitle = () => {
  const [p, setP] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const move = (e) =>
      setP({
        x: e.clientX / window.innerWidth - 0.5,
        y: e.clientY / window.innerHeight - 0.5,
      });
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 1.15, filter: "blur(16px)" }}
      animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
      transition={{ duration: 1.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none absolute inset-0 z-0 hidden md:flex flex-col items-center justify-center select-none"
      style={{ transform: `translate3d(${p.x * -30}px, ${p.y * -18}px, 0)` }}
      aria-hidden="true"
    >
      <div className="giant-title font-orbitron font-black leading-[0.9] text-center text-[12.5vw] md:text-[13.5vw]">
        <span className="block md:inline">AI</span>{" "}
        <span className="block md:inline">ENGINEER</span>
      </div>
      <div className="mt-1 md:mt-3 flex items-center gap-4 self-end mr-[4vw] md:mr-[3.5vw] font-orbitron font-bold text-lg sm:text-3xl md:text-4xl tracking-[0.3em]">
        <span className="h-px w-10 sm:w-24 bg-gradient-to-r from-transparent to-cyan-300/70" />
        <span className="text-gradient-arc">PRO MAX</span>
        <span className="h-px w-10 sm:w-24 bg-gradient-to-l from-transparent to-cyan-300/70" />
      </div>
    </motion.div>
  );
};

const SideRail = ({ side, children }) => (
  <div
    className={`pointer-events-none absolute top-1/2 hidden xl:flex items-center gap-4 font-hud text-[11px] tracking-[0.5em] text-cyan-300/50 whitespace-nowrap ${
      side === "left"
        ? "left-8 -translate-x-1/2 -rotate-90 origin-center"
        : "right-8 translate-x-1/2 rotate-90 origin-center"
    }`}
  >
    <span className="h-px w-16 bg-cyan-300/30" />
    {children}
    <span className="h-px w-16 bg-cyan-300/30" />
  </div>
);

// ---------------- Page ----------------
const Home = () => {
  const role = useTypewriter(ROLES);

  return (
    <section
      id="Home"
      className="relative min-h-[100svh] overflow-hidden flex flex-col"
    >
      {/* scanlines */}
      <div className="pointer-events-none absolute inset-0 z-30 scanlines opacity-[0.06]" />

      <SideRail side="left">EX · FRONTEND ENGINEER</SideRail>
      <SideRail side="right">NOW · BUILDING WITH LLMs</SideRail>

      {/* ===== Stage: giant title (back layer) + reactor (front layer) ===== */}
      <div className="relative flex-1 flex items-center justify-center pt-20 md:pt-16">
        <BackTitle />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10"
        >
          <ReactorStage className="w-[min(94vw,64svh)] max-w-[820px]" />
        </motion.div>

        <div className="absolute top-20 left-1/2 -translate-x-1/2 z-20 [@media(min-width:768px)_and_(max-height:820px)]:hidden">
          <StatusBadge />
        </div>
      </div>

      {/* ===== Info panel (bottom layer of the composition) ===== */}
      <div className="relative z-20 mt-6 md:mt-4 pb-8 px-[5%]">
        <div className="mx-auto max-w-3xl flex flex-col items-center text-center gap-3">
          <motion.div
            {...fadeUp(0.5)}
            className="font-hud text-sm sm:text-base tracking-[0.45em] text-cyan-300/80"
          >
            HI, I&apos;M <span className="text-white font-bold">SHAWN</span>
          </motion.div>
          {/* on phones the giant back title is hidden, so the headline lives here */}
          <motion.h1
            {...fadeUp(0.55)}
            className="md:hidden font-orbitron font-black leading-none"
          >
            <span className="giant-title block text-[13vw]">AI ENGINEER</span>
            <span className="text-gradient-arc text-lg tracking-[0.35em]">
              PRO MAX
            </span>
          </motion.h1>

          <motion.div
            {...fadeUp(0.6)}
            className="flex items-center justify-center gap-3 font-hud text-lg sm:text-2xl text-cyan-50 h-8"
          >
            <Cpu className="w-5 h-5 text-cyan-300 shrink-0" />
            <span className="text-cyan-400/70">&gt;</span>
            <span>{role}</span>
            <span className="w-[3px] h-6 bg-cyan-300 shadow-[0_0_8px_#22d3ee] animate-blink" />
          </motion.div>

          <motion.p
            {...fadeUp(0.7)}
            className="max-w-2xl text-sm sm:text-base leading-relaxed text-slate-300/75"
          >
            Forged as a{" "}
            <span className="text-white font-medium">Frontend Engineer</span>,
            upgraded to{" "}
            <span className="text-cyan-300 font-medium">AI Engineer</span> —
            shipping LLM agents, RAG pipelines and the interfaces that make them
            feel like magic.
          </motion.p>

          <motion.div
            {...fadeUp(0.85)}
            className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 pt-1"
          >
            <div className="flex gap-3 sm:gap-4">
              <CTA href="#Projects" primary icon={ArrowRight}>
                Projects
              </CTA>
              <CTA href="#Inbox" icon={Mail}>
                Secret Inbox
              </CTA>
            </div>
            <div className="flex gap-2 sm:ml-1">
              {SOCIAL_LINKS.map(({ icon: Icon, link, label }) => (
                <a
                  key={label}
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="p-3 hud-chip text-cyan-200/70 hover:text-white hover:shadow-[0_0_20px_rgba(34,211,238,0.5)] transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            {...fadeUp(1)}
            className="hidden [@media(min-width:640px)_and_(min-height:960px)]:flex flex-wrap justify-center gap-x-3 gap-y-1 pt-2 font-hud text-xs tracking-[0.3em] text-cyan-300/45 uppercase"
          >
            {STACK.map((s, i) => (
              <span key={s}>
                {s}
                {i < STACK.length - 1 && (
                  <span className="ml-3 text-cyan-300/25">/</span>
                )}
              </span>
            ))}
          </motion.div>
        </div>

        <a
          href="#About"
          className="absolute bottom-3 right-[5%] hidden lg:flex flex-col items-center gap-1 font-hud text-[10px] tracking-[0.4em] text-cyan-300/60 hover:text-cyan-200"
        >
          SCROLL
          <ChevronDown className="w-4 h-4 animate-bounce" />
        </a>
      </div>
    </section>
  );
};

export default memo(Home);
