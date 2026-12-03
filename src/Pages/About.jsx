import React, { memo } from "react";
import { motion } from "framer-motion";
import { Shield, Gamepad2, Spade, Feather, Dumbbell, Crown, Plane, Code2, Brain, Sparkles } from "lucide-react";

const HOBBIES = [
  { label: "Marvel", icon: Shield, color: "#f87171" },
  { label: "Game", icon: Gamepad2, color: "#a78bfa" },
  { label: "Poker", icon: Spade, color: "#e5e7eb" },
  { label: "Badminton", icon: Feather, color: "#4ade80" },
  { label: "Gym", icon: Dumbbell, color: "#fb923c" },
  { label: "Chinese Chess", icon: Crown, color: "#facc15" },
  { label: "Travel", icon: Plane, color: "#38bdf8" },
  { label: "Software", icon: Code2, color: "#22d3ee" },
  { label: "AI", icon: Brain, color: "#f472b6" },
];

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
});

const HobbyChip = ({ label, icon: Icon, color }) => (
  <div
    className="group shrink-0 mr-4 flex items-center gap-3 px-5 py-3 hud-chip transition-all duration-300 hover:-translate-y-1"
    style={{ "--c": color }}
  >
    <span
      className="flex h-9 w-9 items-center justify-center rounded-full border transition-transform duration-500 group-hover:rotate-[360deg]"
      style={{ borderColor: `${color}66`, background: `${color}1a`, boxShadow: `0 0 18px ${color}40` }}
    >
      <Icon className="h-4 w-4" style={{ color }} />
    </span>
    <span className="font-hud text-base sm:text-lg font-semibold tracking-wider text-white/90 group-hover:text-white whitespace-nowrap">
      {label}
    </span>
  </div>
);

/* Infinite marquee: content is duplicated so the -50% translate loops seamlessly */
const Marquee = ({ items, reverse, duration = 32 }) => (
  <div className="marquee group/m relative overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
    <div
      className="marquee-track flex w-max"
      style={{ animationDuration: `${duration}s`, animationDirection: reverse ? "reverse" : "normal" }}
    >
      {[...items, ...items].map((h, i) => (
        <HobbyChip key={`${h.label}-${i}`} {...h} />
      ))}
    </div>
  </div>
);

const ProfileImage = memo(() => (
  <motion.div {...reveal(0.2)} className="relative mx-auto w-72 h-72 sm:w-80 sm:h-80">
    {/* rotating HUD rings */}
    <div className="absolute -inset-6 rounded-full border border-dashed border-cyan-300/30 animate-[spin_30s_linear_infinite]" />
    <div className="absolute -inset-3 rounded-full border-2 border-transparent border-t-cyan-300/70 border-b-cyan-300/40 animate-[spin_8s_linear_infinite]" />
    <div className="absolute inset-0 rounded-full bg-cyan-400/20 blur-3xl" />
    <div className="relative h-full w-full overflow-hidden rounded-full border-2 border-cyan-300/40 shadow-[0_0_60px_rgba(34,211,238,0.35)] group">
      <img
        src="/Photo.png"
        alt="Shawn"
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#01060d]/60 via-transparent to-cyan-400/10" />
    </div>
    <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 hud-chip px-3 py-1 font-hud text-[10px] tracking-[0.3em] text-cyan-200 whitespace-nowrap">
      ID VERIFIED · SHAWN
    </div>
  </motion.div>
));

const AboutPage = () => (
  <section id="About" className="relative px-[5%] lg:px-[10%] py-24 text-white overflow-hidden">
    <motion.div {...reveal()} className="text-center mb-14">
      <div className="font-hud text-xs sm:text-sm tracking-[0.5em] text-cyan-300/70 mb-3">// 01 · PROFILE</div>
      <h2 className="font-orbitron text-4xl md:text-5xl font-black text-gradient-arc">About Me</h2>
      <p className="mt-3 text-slate-400 flex items-center justify-center gap-2">
        <Sparkles className="w-4 h-4 text-cyan-300" />
        Pixels by day, prompts by night
        <Sparkles className="w-4 h-4 text-cyan-300" />
      </p>
    </motion.div>

    <div className="grid lg:grid-cols-[1.2fr_1fr] gap-14 items-center">
      <div className="space-y-6 order-2 lg:order-1">
        <motion.h3 {...reveal(0.1)} className="font-orbitron text-3xl sm:text-4xl font-bold">
          <span className="text-gradient-arc">Hello, I&apos;m</span>
          <span className="block mt-2 text-white">Shawn</span>
        </motion.h3>
        <motion.p {...reveal(0.2)} className="text-base sm:text-lg text-slate-300/80 leading-relaxed">
          Started out as a Frontend Engineer obsessed with pixel-perfect, buttery-smooth interfaces — then fell down
          the AI rabbit hole and never came back. Today I build LLM-powered products end to end: agents, retrieval
          pipelines, evals and the UI that makes it all feel effortless.
        </motion.p>
        <motion.p {...reveal(0.3)} className="text-base sm:text-lg text-slate-300/80 leading-relaxed">
          Off the keyboard you&apos;ll find me re-watching Marvel, smashing shuttlecocks, grinding at the gym, or
          planning the next trip.
        </motion.p>
      </div>
      <div className="order-1 lg:order-2 py-6">
        <ProfileImage />
      </div>
    </div>

    <motion.div {...reveal(0.2)} className="mt-20">
      <div className="mb-5 flex items-center gap-4">
        <span className="font-hud text-xs sm:text-sm tracking-[0.4em] text-cyan-300/70 whitespace-nowrap">
          POWER-UPS &amp; OBSESSIONS
        </span>
        <span className="h-px flex-1 bg-gradient-to-r from-cyan-300/40 to-transparent" />
      </div>
      <div className="space-y-3">
        <Marquee items={HOBBIES} duration={34} />
        <Marquee items={[...HOBBIES].reverse()} reverse duration={40} />
      </div>
    </motion.div>
  </section>
);

export default memo(AboutPage);
