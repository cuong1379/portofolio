import React, { memo } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Paperclip, Fingerprint } from "lucide-react";

/* ------------------------------------------------------------------
 * Projects as classified case files from the "S.H.A.W.N." archives —
 * Strategic Hub for AI & Web iNitiatives.
 * Wrap text in <R>…</R> to redact it (revealed on hover / tap).
 * ---------------------------------------------------------------- */

const R = ({ children }) => (
  <span className="redact" tabIndex={0} title="Hover to declassify">
    {children}
  </span>
);

const FILES = [
  {
    no: "001",
    name: "TRAVAS",
    url: "https://travas.site",
    domain: "travas.site",
    image: "/projects/travas.jpg",
    codename: "TRAVA",
    field: "AI Travel Planner · Vietnam",
    status: "ACTIVE — DEPLOYED",
    stamp: "TOP SECRET",
    brief: (
      <>
        Organising a group trip shouldn&apos;t mean <R>two weeks buried in Excel</R>. Travas&apos;s AI assistant,{" "}
        <b>Trava</b>, turns a destination, dates, group size, kids&apos; ages, budget and travel style into an{" "}
        <b>hour-by-hour itinerary</b> — meals, hotels, costs and a <R>rainy-day Plan B</R> included — in a few minutes.
        The whole plan lives behind a single link that opens on any phone, <R>no app install required</R>.
      </>
    ),
    capabilities: [
      "Hour-by-hour AI itineraries, down to every meal, with a rainy-day Plan B",
      "Hotel picks with room prices at planning time & book-ahead alerts",
      "Shared to-do list with deadlines for the whole crew",
      "Check-in spots with photo angles and the best time windows",
      "Budget tracker by category, split per adult",
      "Check-in map of 34 provinces to collect trip memories",
    ],
    intel: [
      { v: "47", k: "Destinations" },
      { v: "34", k: "Provinces mapped" },
      { v: "3", k: "Steps to a plan" },
      { v: "0", k: "Apps to install" },
    ],
    stack: ["Claude AI", "Supabase", "Vercel", "Railway", "Cloudflare R2"],
  },
  {
    no: "002",
    name: "ENGBLOOM",
    url: "https://engbloom.online",
    domain: "engbloom.online",
    image: "/projects/engbloom.jpg",
    codename: "BLOOM",
    field: "AI English Learning · EdTech",
    status: "ACTIVE — 50K+ AGENTS TRAINED",
    stamp: "CLASSIFIED",
    brief: (
      <>
        &ldquo;Nurture vocabulary, let English bloom.&rdquo; EngBloom teaches English to Vietnamese speakers the way
        children acquire language — <R>constant exposure, deliberate repetition</R> and real-world context. An{" "}
        <b>AI tutor</b> listens to you speak and gives instant feedback on pronunciation and grammar, while an{" "}
        <b>adaptive spaced-repetition</b> engine makes sure <R>15,000+ words</R> never slip away.
      </>
    ),
    capabilities: [
      "AI speaking practice with instant pronunciation & grammar feedback",
      "15K+ word bank with real examples and memory techniques",
      "Adaptive spaced-repetition review for long-term retention",
      "Real-life scenarios for daily life, work and travel",
      "Interactive video lessons with clickable subtitles",
      "12 levels — from Foundation to Business English & IELTS / TOEIC",
    ],
    intel: [
      { v: "50K+", k: "Learners" },
      { v: "15K+", k: "Words" },
      { v: "12", k: "Levels" },
      { v: "96%", k: "Retention" },
    ],
    stack: ["AI Speech Coach", "Spaced Repetition", "Video Lessons", "Progress Dashboard"],
  },
];

/* Original emblem (not a real agency logo) */
const Emblem = ({ className = "" }) => (
  <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
    <defs>
      <path id="emblemText" d="M60 60 m-46 0 a46 46 0 1 1 92 0 a46 46 0 1 1 -92 0" />
    </defs>
    <circle cx="60" cy="60" r="57" fill="none" stroke="currentColor" strokeWidth="2.5" />
    <circle cx="60" cy="60" r="36" fill="none" stroke="currentColor" strokeWidth="2" />
    <text fontSize="9.5" fontFamily="Special Elite, monospace" letterSpacing="2.2" fill="currentColor">
      <textPath href="#emblemText">STRATEGIC HUB · AI &amp; WEB INITIATIVES ·</textPath>
    </text>
    {Array.from({ length: 8 }, (_, i) => (
      <rect
        key={i}
        x="56"
        y="30"
        width="8"
        height="12"
        fill="currentColor"
        transform={`rotate(${i * 45} 60 60)`}
      />
    ))}
    <circle cx="60" cy="60" r="11" fill="currentColor" />
  </svg>
);

const Field = ({ label, children }) => (
  <div className="flex gap-3 border-b border-dashed border-[#2a2217]/25 py-1.5">
    <span className="w-28 shrink-0 font-typewriter text-[11px] sm:text-xs tracking-[0.15em] text-[#2a2217]/60">{label}</span>
    <span className="font-mono text-sm font-bold uppercase tracking-wide">{children}</span>
  </div>
);

const Dossier = memo(({ file, index }) => {
  const flip = index % 2 === 1;
  return (
    <motion.article
      initial={{ opacity: 0, y: 80, rotate: flip ? 2 : -2 }}
      whileInView={{ opacity: 1, y: 0, rotate: flip ? 0.6 : -0.6 }}
      viewport={{ once: true, margin: "-120px" }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="dossier relative mx-auto max-w-6xl [perspective:2000px]"
    >
      {/* folder tab */}
      <div
        className={`paper absolute -top-9 ${flip ? "right-8" : "left-8"} h-12 w-56 sm:w-64 px-5 pt-2 font-typewriter text-sm tracking-[0.2em]`}
        style={{ clipPath: "polygon(10% 0, 90% 0, 100% 100%, 0 100%)", boxShadow: "none" }}
      >
        FILE Nº {file.no} · {file.name}
      </div>

      <div className="paper relative rounded-sm p-5 sm:p-8 lg:p-10 overflow-hidden">
        {/* cover that flips open when the file scrolls into view */}
        <motion.div
          initial={{ rotateX: 0 }}
          whileInView={{ rotateX: -105, opacity: 0 }}
          viewport={{ once: true, margin: "-200px" }}
          transition={{ duration: 1.1, delay: 0.35, ease: [0.65, 0, 0.35, 1] }}
          style={{ transformOrigin: "top center", backfaceVisibility: "hidden" }}
          className="paper-cover absolute inset-0 z-30 flex flex-col items-center justify-center gap-4 pointer-events-none"
        >
          <Emblem className="w-24 h-24 text-[#2a2217]/70" />
          <div className="stamp text-3xl sm:text-5xl text-[#9b1c1c] -rotate-6">{file.stamp}</div>
          <div className="font-typewriter tracking-[0.3em] text-sm">S.H.A.W.N. · FILE Nº {file.no}</div>
        </motion.div>

        {/* header */}
        <div className="flex flex-wrap items-start justify-between gap-4 border-b-2 border-[#2a2217] pb-4">
          <div className="flex items-center gap-4">
            <Emblem className="w-14 h-14 sm:w-16 sm:h-16 text-[#2a2217]" />
            <div>
              <div className="font-typewriter text-[10px] sm:text-xs tracking-[0.3em] text-[#2a2217]/70">
                S.H.A.W.N. — STRATEGIC HUB FOR AI &amp; WEB INITIATIVES
              </div>
              <h3 className="font-typewriter text-3xl sm:text-5xl tracking-[0.12em]">OPERATION: {file.name}</h3>
            </div>
          </div>
          <div className="sm:text-right font-typewriter text-[10px] sm:text-xs leading-5 tracking-[0.2em] text-[#2a2217]/70">
            CLEARANCE: LEVEL 7
            <br />
            CASE Nº SH-{file.no}-26
            <br />
            AGENT IN CHARGE: SHAWN
          </div>
        </div>

        <div className={`mt-8 grid gap-10 lg:grid-cols-[0.95fr_1.05fr] ${flip ? "lg:[&>*:first-child]:order-2" : ""}`}>
          {/* evidence photo */}
          <div>
           <div className="relative">
            <a
              href={file.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`group block bg-white p-3 pb-10 shadow-[0_15px_40px_-10px_rgba(0,0,0,0.6)] transition-transform duration-500 hover:rotate-0 hover:scale-[1.02] ${
                flip ? "rotate-2" : "-rotate-2"
              }`}
            >
              <div className="relative overflow-hidden">
                <img
                  src={file.image}
                  alt={`${file.name} — ${file.domain}`}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover object-top grayscale-[35%] sepia-[25%] transition-all duration-700 group-hover:grayscale-0 group-hover:sepia-0"
                />
                <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,rgba(0,0,0,0.06)_0_1px,transparent_1px_3px)]" />
              </div>
              <div className="absolute bottom-2 left-3 right-3 flex justify-between font-typewriter text-xs text-[#2a2217]/80">
                <span>EXHIBIT A — {file.domain}</span>
                <span className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  OPEN <ExternalLink className="w-3 h-3" />
                </span>
              </div>
            </a>
            <Paperclip
              className={`absolute -top-5 ${flip ? "right-10" : "left-10"} h-14 w-14 text-slate-500 drop-shadow-md rotate-12`}
              strokeWidth={1.5}
            />
            <div
              className={`stamp absolute -bottom-12 ${flip ? "left-2" : "right-2"} rotate-[-10deg] text-lg sm:text-xl text-[#9b1c1c]`}
            >
              {file.stamp}
            </div>
           </div>
            <div className="mt-14 grid grid-cols-2 gap-[2px] border-2 border-[#2a2217] bg-[#2a2217]">
              {file.intel.map((s) => (
                <div key={s.k} className="bg-[#e9dcbc] p-3 sm:p-4 text-center">
                  <div className="font-typewriter text-3xl sm:text-4xl">{s.v}</div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#2a2217]/70">{s.k}</div>
                </div>
              ))}
            </div>
          </div>

          {/* intel */}
          <div className="space-y-6">
            <div>
              <Field label="CODENAME">“{file.codename}”</Field>
              <Field label="FIELD">{file.field}</Field>
              <Field label="STATUS">
                <span className="text-[#166534]">● {file.status}</span>
              </Field>
            </div>

            <div>
              <h4 className="font-typewriter text-sm tracking-[0.3em] mb-2">MISSION BRIEF</h4>
              <p className="font-mono text-[15px] leading-7 text-[#2a2217]/90">{file.brief}</p>
            </div>

            <div>
              <h4 className="font-typewriter text-sm tracking-[0.3em] mb-2">KNOWN CAPABILITIES</h4>
              <ul className="space-y-1.5 font-mono text-sm">
                {file.capabilities.map((c) => (
                  <li key={c} className="flex gap-2">
                    <span className="mt-0.5 font-bold text-[#9b1c1c]">[✓]</span>
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* intel strip */}
        {/* footer */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-5 border-t-2 border-[#2a2217] pt-6">
          <div className="flex flex-wrap gap-2">
            {file.stack.map((t) => (
              <span key={t} className="border border-[#2a2217]/60 px-2 py-0.5 font-mono text-xs uppercase tracking-wider">
                {t}
              </span>
            ))}
          </div>
          <a
            href={file.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 bg-[#2a2217] px-5 py-3 font-typewriter text-sm tracking-[0.25em] text-[#ece0c2] transition-all hover:bg-[#9b1c1c] hover:shadow-[0_10px_30px_-8px_rgba(155,28,28,0.7)]"
          >
            <Fingerprint className="w-4 h-4" />
            ACCESS {file.domain.toUpperCase()}
            <ExternalLink className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5" />
          </a>
        </div>

        <div className="pointer-events-none absolute bottom-3 right-5 font-typewriter text-[10px] tracking-[0.3em] text-[#2a2217]/40">
          HOVER BLACK BARS TO DECLASSIFY
        </div>
      </div>
    </motion.article>
  );
});

const Projects = () => (
  <section id="Projects" className="relative px-[5%] lg:px-[8%] py-24 overflow-hidden">
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="text-center mb-24"
    >
      <div className="font-hud text-xs sm:text-sm tracking-[0.5em] text-cyan-300/70 mb-3">// 02 · CLASSIFIED ARCHIVE</div>
      <h2 className="font-orbitron text-4xl md:text-5xl font-black text-gradient-arc">Projects</h2>
      <p className="mt-3 text-slate-400 font-hud tracking-[0.2em] uppercase text-sm">
        Access granted · Clearance level 7 · {FILES.length} files found
      </p>
    </motion.div>

    <div className="space-y-32">
      {FILES.map((f, i) => (
        <Dossier key={f.no} file={f} index={i} />
      ))}
    </div>
  </section>
);

export default memo(Projects);
