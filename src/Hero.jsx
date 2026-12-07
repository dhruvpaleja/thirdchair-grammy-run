import { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { easeOut, Arrow } from "./motion.jsx";
import { CATS, SHOW } from "./data.js";

function useNow() {
  const [now, set] = useState(() => Date.now());
  useEffect(() => { const id = setInterval(() => set(Date.now()), 1000); return () => clearInterval(id); }, []);
  return now;
}

export function Countdown({ className = "" }) {
  const now = useNow();
  const left = Math.max(0, SHOW - now);
  const d = Math.floor(left / 864e5), h = Math.floor(left / 36e5) % 24, m = Math.floor(left / 6e4) % 60, s = Math.floor(left / 1e3) % 60;
  const p = (n) => String(n).padStart(2, "0");
  return (
    <span className={`mono tnum ${className}`} aria-label={`${d} days to Grammy night`}>
      {d}d {p(h)}h {p(m)}m <span className="opacity-70">{p(s)}s</span>
    </span>
  );
}

function Swap() {
  const [i, set] = useState(0);
  const reduce = useReducedMotion();
  useEffect(() => { if (reduce) return; const id = setInterval(() => set((n) => (n + 1) % CATS.length), 2600); return () => clearInterval(id); }, [reduce]);
  return (
    <span className="relative block min-h-[1.9em]">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span key={i} className="it inline-block text-amber"
          initial={{ opacity: 0, y: "0.35em", filter: "blur(10px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: "-0.35em", filter: "blur(10px)" }} transition={{ duration: 0.6, ease: easeOut }}>
          {CATS[i].name}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

const W = ["Social", "already", "voted", "for"];

export default function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 800], [0, 160]);
  const scale = useTransform(scrollY, [0, 800], [1.08, 1.2]);
  return (
    <section className="relative overflow-hidden bg-deep text-ice">
      <motion.img src="./img/glow.png" alt="" aria-hidden style={{ y, scale }}
        className="absolute inset-0 h-[120%] w-full object-cover opacity-90" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#030e11aa] via-[#0e3f4f66] to-[#030e11ee]" />
      <div className="relative mx-auto max-w-6xl px-5 pb-20 pt-28 sm:px-8 sm:pb-28 sm:pt-36">
        <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: easeOut }}
          className="mono text-[12px] text-ice/75 sm:text-[13px]">
          Grammy night, live in <Countdown className="text-ice" />
        </motion.p>
        <h1 className="kin mt-5 max-w-5xl text-[clamp(2.7rem,8.4vw,7.2rem)] leading-[0.95]">
          {W.map((w, i) => (
            <motion.span key={w} className="mr-[0.22em] inline-block"
              initial={{ opacity: 0, y: 30, filter: "blur(12px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 1, delay: 0.1 + i * 0.08, ease: easeOut }}>{w}</motion.span>
          ))}
                    <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.8 }}><Swap /></motion.span>
        </h1>
        <motion.div initial={{ opacity: 0, y: 18, filter: "blur(8px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1, delay: 0.55, ease: easeOut }} className="mt-8 max-w-2xl text-[17px] leading-relaxed text-ice/85 sm:text-[19px]">
          Your scoreboard knows who social picked. But your three Grammy blog posts never mention it, and the
          scoreboard page says <span className="mono text-ice">“Nominee A”</span>. Here is the whole Grammy run, finished, from now to the morning after.
        </motion.div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-10 flex flex-wrap items-center gap-3">
          <a href="#scoreboard" className="group inline-flex items-center gap-2 rounded-full bg-ice px-6 py-3 text-[15px] font-semibold text-teal">
            Try the new scoreboard <Arrow className="h-4 w-4 transition group-hover:translate-x-1" />
          </a>
          <a href="#today" className="inline-flex items-center gap-2 rounded-full bg-teal px-6 py-3 text-[15px] font-semibold text-ice">
            What I found
          </a>
        </motion.div>
        <p className="mt-14 max-w-md text-[13px] leading-relaxed text-ice/60">
          A sample for the Founding Marketer role, by Dhruv Paleja. Real nominees from grammy.com. No social scores are shown: those are yours.
        </p>
      </div>
    </section>
  );
}
