import React, { memo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Lock, Send, ShieldCheck, Loader2, RotateCcw } from "lucide-react";

// Messages are appended to Shawn's Google Sheet through an Apps Script web app (the "/exec" deployment URL).
// Override at build time with VITE_INBOX_URL if the script is ever redeployed under a new URL.
const ENDPOINT = import.meta.env.VITE_INBOX_URL || "https://script.google.com/macros/s/AKfycbz6IV1CT2a0ATDXPWp-aBi8J3pVOp6xI5pFf7IhpiyZoRoH4a8x73ucMTYpov9gVWjC/exec";
const MAX = 1000;

const Inbox = () => {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [honey, setHoney] = useState("");
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const submit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !message.trim() || status === "sending") return;
    if (honey) return setStatus("sent"); // bot filled the hidden field
    setStatus("sending");
    try {
      // text/plain keeps this a "simple" CORS request: Apps Script cannot answer an OPTIONS preflight,
      // so sending application/json would be blocked by the browser before it ever reached the sheet.
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ name: name.trim(), email: "", message: message.trim() }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data || data.ok === false) throw new Error(data?.error || "failed");
      setStatus("sent");
      setName("");
      setMessage("");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="Inbox" className="relative px-[5%] lg:px-[10%] py-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center mb-12"
      >
        <div className="font-hud text-xs sm:text-sm tracking-[0.5em] text-cyan-300/70 mb-3">// 03 · ENCRYPTED CHANNEL</div>
        <h2 className="font-orbitron text-4xl md:text-5xl font-black text-gradient-arc">Secret Inbox</h2>
        <p className="mt-3 text-slate-400 max-w-xl mx-auto">
          Có gì muốn nói mà ngại nói thẳng? Cứ để lại tên và lời nhắn — chỉ mình Shawn đọc được thôi. 🤫
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.97 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto max-w-2xl"
      >
        <div className="absolute -inset-1 rounded-sm bg-gradient-to-r from-cyan-400/30 via-blue-500/20 to-cyan-400/30 blur-xl" />
        <div className="relative hud-cut border border-cyan-300/30 bg-[#030d18]/85 backdrop-blur-xl">
          {/* terminal bar */}
          <div className="flex items-center justify-between border-b border-cyan-300/20 px-5 py-3 font-hud text-xs tracking-[0.3em] text-cyan-300/70">
            <span className="flex items-center gap-2">
              <Lock className="w-3.5 h-3.5" /> SECURE://SHAWN.INBOX
            </span>
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_8px_#22d3ee] animate-pulse" /> AES-256 · ONLINE
            </span>
          </div>

          <div className="p-6 sm:p-8">
            <AnimatePresence mode="wait">
              {status === "sent" ? (
                <motion.div
                  key="sent"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center gap-4 py-10 text-center"
                >
                  <div className="relative">
                    <div className="absolute inset-0 rounded-full bg-cyan-400/40 blur-xl animate-pulse" />
                    <ShieldCheck className="relative w-16 h-16 text-cyan-200" />
                  </div>
                  <div className="font-orbitron text-xl text-white tracking-widest">TRANSMISSION RECEIVED</div>
                  <p className="text-slate-400">Tin nhắn đã được mã hoá và gửi tới Shawn. Cảm ơn bạn nhé!</p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="mt-2 inline-flex items-center gap-2 font-hud text-sm tracking-[0.25em] text-cyan-300 hover:text-white"
                  >
                    <RotateCcw className="w-4 h-4" /> GỬI THÊM
                  </button>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={submit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-6">
                  <input
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honey}
                    onChange={(e) => setHoney(e.target.value)}
                    className="hidden"
                    aria-hidden="true"
                  />
                  <label className="block">
                    <span className="mb-2 block font-hud text-xs tracking-[0.3em] text-cyan-300/80">&gt; TÊN / CODENAME</span>
                    <input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      maxLength={60}
                      required
                      disabled={status === "sending"}
                      placeholder="Người bí ẩn..."
                      className="w-full border-b-2 border-cyan-300/25 bg-transparent px-1 py-2 font-hud text-lg text-white placeholder-slate-500 outline-none transition-colors focus:border-cyan-300 disabled:opacity-50"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-2 flex justify-between font-hud text-xs tracking-[0.3em] text-cyan-300/80">
                      <span>&gt; NỘI DUNG</span>
                      <span className="text-slate-500 tracking-normal">
                        {message.length}/{MAX}
                      </span>
                    </span>
                    <textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value.slice(0, MAX))}
                      required
                      rows={5}
                      disabled={status === "sending"}
                      placeholder="Điều bạn muốn nói với Shawn..."
                      className="w-full resize-none border border-cyan-300/20 bg-cyan-400/[0.03] p-4 text-base text-white placeholder-slate-500 outline-none transition-all focus:border-cyan-300/70 focus:shadow-[0_0_25px_rgba(34,211,238,0.15)] disabled:opacity-50"
                    />
                  </label>

                  {status === "error" && (
                    <p className="font-hud text-sm tracking-wider text-red-400">
                      ⚠ Truyền tin thất bại. Thử lại sau giây lát nhé.
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "sending" || !name.trim() || !message.trim()}
                    className="group relative w-full overflow-hidden hud-cut bg-cyan-300 py-4 font-hud text-base font-bold tracking-[0.35em] text-[#01060d] transition-all hover:bg-white hover:shadow-[0_0_40px_rgba(165,243,252,0.7)] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <span className="relative z-10 flex items-center justify-center gap-3">
                      {status === "sending" ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" /> ĐANG MÃ HOÁ...
                        </>
                      ) : (
                        <>
                          GỬI BÍ MẬT <Send className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                        </>
                      )}
                    </span>
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default memo(Inbox);
