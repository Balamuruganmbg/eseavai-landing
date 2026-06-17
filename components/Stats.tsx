"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

interface Stat {
  to: number;
  suffix?: string;
  decimals?: number;
  label: string;
  text?: string;
}

const stats: Stat[] = [
  { to: 15, suffix: "+", label: "Platform modules" },
  { to: 25, suffix: "+", label: "Built-in tools" },
  { to: 99.9, suffix: "%", decimals: 1, label: "Platform uptime" },
  { to: 0, text: "TLS 1.3", label: "Security certified" },
];

function Counter({ stat }: { stat: Stat }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView || stat.text) return;
    const dur = 1400;
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min((t - t0) / dur, 1);
      const e = 1 - Math.pow(1 - p, 3);
      setVal(stat.to * e);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, stat]);

  return (
    <div ref={ref}>
      <div className="bg-gradient-to-r from-cyan to-brand bg-clip-text font-sora text-[clamp(34px,4vw,52px)] font-extrabold text-transparent">
        {stat.text ?? `${val.toFixed(stat.decimals ?? 0)}${stat.suffix ?? ""}`}
      </div>
      <div className="mt-2 text-sm text-muted">{stat.label}</div>
    </div>
  );
}

export default function Stats() {
  return (
    <section className="py-[104px]">
      <div className="container-px">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="grid grid-cols-4 gap-6 rounded-[26px] border border-line bg-gradient-to-br from-panel to-[#0b1120]/50 px-8 py-[52px] text-center max-[760px]:grid-cols-2 max-[760px]:gap-9"
        >
          {stats.map((s) => (
            <Counter key={s.label} stat={s} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
