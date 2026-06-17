"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Users, Wand2, FileText, IndianRupee } from "lucide-react";
import type { MouseEvent } from "react";

const chips = [
  { icon: Users, title: "New customer", sub: "added in 20s", className: "left-[5%] top-[13%]", depth: 22, color: "bg-brand/20 text-brand" },
  { icon: IndianRupee, title: "₹38,400", sub: "revenue today", className: "right-[4%] top-[22%]", depth: -30, color: "bg-green/20 text-green" },
  { icon: Wand2, title: "Background removed", sub: "AI · 2s", className: "left-[8%] bottom-[24%]", depth: 34, color: "bg-violet/20 text-violet" },
  { icon: FileText, title: "PDF merged", sub: "4 files → 1", className: "right-[7%] bottom-[14%]", depth: -24, color: "bg-saffron/20 text-saffron" },
];

export default function Hero() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const rotX = useSpring(useTransform(my, [-0.5, 0.5], [15, 3]), { stiffness: 120, damping: 18 });
  const rotY = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), { stiffness: 120, damping: 18 });

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <section className="relative pb-20 pt-24 text-center">
      {/* floating chips */}
      <div className="pointer-events-none absolute inset-0 z-[1] hidden lg:block">
        {chips.map((c) => (
          <motion.div
            key={c.title}
            className={`absolute flex items-center gap-2.5 rounded-2xl border border-line bg-[#101728]/70 px-4 py-3 text-[13px] shadow-[0_20px_50px_-20px_rgba(0,0,0,0.7)] backdrop-blur ${c.className}`}
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5 + c.depth / 20, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className={`grid h-[30px] w-[30px] place-items-center rounded-[9px] ${c.color}`}>
              <c.icon className="h-4 w-4" />
            </span>
            <span className="text-left">
              <b className="block">{c.title}</b>
              <span className="text-[11px] text-muted2">{c.sub}</span>
            </span>
          </motion.div>
        ))}
      </div>

      <div className="container-px">
        <motion.span
          className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-saffron/25 bg-saffron/[0.08] py-2 pl-4 pr-2 text-[13.5px] font-semibold text-saffron"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="rounded-full bg-saffron px-2.5 py-0.5 text-[11.5px] font-bold text-[#1a1300]">
            FREE TRIAL
          </span>
          No credit card · full platform access
        </motion.span>

        <motion.h1
          className="mx-auto mb-5 max-w-[15ch] font-sora text-[clamp(38px,6vw,74px)] font-extrabold leading-[1.05]"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08 }}
        >
          Run your service center on{" "}
          <span className="grad-text">one smart platform</span>
        </motion.h1>

        <motion.p
          className="mx-auto mb-8 max-w-[640px] text-[clamp(16px,2vw,20px)] text-muted"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.16 }}
        >
          E-Sevai Pro brings customers, services, applications, wallet and revenue
          together — plus <b className="text-ink">25+ built-in PDF, image &amp; AI tools</b>.
          Digital services, simplified.
        </motion.p>

        <motion.div
          className="mb-4 flex flex-wrap justify-center gap-3.5"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.24 }}
        >
          <a href="#pricing" className="btn btn-primary">
            Start free trial →
          </a>
          <a href="#platform" className="btn btn-ghost">
            ▷ Explore the platform
          </a>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-4 text-[13.5px] text-muted2">
          <span>✓ Setup in 5 minutes</span>
          <span>✓ TLS 1.3 secured</span>
          <span>✓ Cancel anytime</span>
        </div>

        {/* dashboard mock */}
        <motion.div
          className="mx-auto mt-14 max-w-[1000px] [perspective:1800px]"
          onMouseMove={onMove}
          onMouseLeave={onLeave}
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3 }}
        >
          <motion.div
            style={{ rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d" }}
            className="animate-border-gradient rounded-[22px] p-[2px] shadow-[0_60px_120px_-40px_rgba(0,0,0,0.85)]"
          >
            <div className="overflow-hidden rounded-[20px] bg-gradient-to-br from-panel to-[#0b1120]">
              <div className="flex items-center gap-2 border-b border-line bg-white/[0.02] px-[18px] py-3">
                <span className="h-[11px] w-[11px] rounded-full bg-[#ff5f56]" />
                <span className="h-[11px] w-[11px] rounded-full bg-[#ffbd2e]" />
                <span className="h-[11px] w-[11px] rounded-full bg-[#27c93f]" />
                <span className="ml-3.5 rounded-md bg-black/35 px-3.5 py-1 text-xs text-muted2">
                  🔒 esevaipro.com/dashboard
                </span>
              </div>

              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/dashboard.png"
                alt="E-Sevai Pro dashboard"
                className="block w-full select-none"
                draggable={false}
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
