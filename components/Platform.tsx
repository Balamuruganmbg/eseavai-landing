"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { modules, type Badge } from "@/lib/data";
import SectionHeader from "./SectionHeader";
import DashboardDemo from "./DashboardDemo";

const badgeStyle: Record<Badge, string> = {
  PRO: "text-saffron bg-saffron/[0.12] border-saffron/30",
  PRM: "text-violet bg-violet/[0.12] border-violet/30",
  NEW: "text-green bg-green/[0.12] border-green/30",
};

export default function Platform() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const blobY = useTransform(scrollYProgress, [0, 1], [60, -160]);

  return (
    <section id="platform" ref={ref} className="relative overflow-hidden py-[104px]">
      {/* parallax decorative blob */}
      <motion.div
        style={{ y: blobY }}
        className="pointer-events-none absolute -right-32 top-20 -z-10 h-[460px] w-[460px] rounded-full bg-brand opacity-[0.12] blur-[120px]"
      />

      <div className="container-px">
        <SectionHeader
          eyebrow="The platform"
          title="One dashboard to run the whole center"
          sub="Every module your center needs — operations, finance and management — in a single, secure workspace."
        />

        <div className="grid items-start gap-10 lg:grid-cols-[1.55fr_1fr]">
          {/* modules grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {modules.map((m, i) => (
              <motion.div
                key={m.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: (i % 2) * 0.06 }}
                whileHover={{ y: -5 }}
                className={`group relative flex flex-col overflow-hidden rounded-2xl border p-[18px] transition-colors ${
                  m.featured
                    ? "border-cyan/30 bg-gradient-to-br from-[#13203b] to-[#0b1426]"
                    : "border-line bg-gradient-to-br from-panel to-[#0b1120]/60 hover:border-brand/40"
                }`}
              >
                <div
                  className={`mb-3 grid h-10 w-10 place-items-center rounded-xl border ${
                    m.featured
                      ? "border-cyan/30 bg-cyan/[0.14] text-cyan"
                      : "border-brand/25 bg-brand/[0.12] text-cyan"
                  }`}
                >
                  <m.icon className="h-[18px] w-[18px]" />
                </div>
                <h3 className="mb-1 flex flex-wrap items-center gap-1.5 font-sora text-[15px] font-semibold">
                  {m.title}
                  {m.badge && (
                    <span className={`rounded border px-1.5 py-0.5 text-[9px] font-bold tracking-wider ${badgeStyle[m.badge]}`}>
                      {m.badge}
                    </span>
                  )}
                </h3>
                <p className="text-[13px] text-muted">{m.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* side box: live dashboard demo (sticky) */}
          <div className="lg:sticky lg:top-24">
            <DashboardDemo />
            <div className="mt-4 px-1">
              <h4 className="font-sora text-base font-semibold">Your live command center</h4>
              <p className="text-[13.5px] text-muted">
                Applications, revenue and customers updating in real time.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
