"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Play, Users, FileText, IndianRupee, type LucideIcon } from "lucide-react";

const feed: { icon: LucideIcon; text: string; amt: string; color: string }[] = [
  { icon: FileText, text: "Aadhaar update · Rahul K.", amt: "+₹150", color: "text-cyan" },
  { icon: Users, text: "New customer · Priya S.", amt: "", color: "text-brand" },
  { icon: IndianRupee, text: "PAN card · Kumar", amt: "+₹250", color: "text-green" },
  { icon: FileText, text: "Income cert · Devi", amt: "+₹60", color: "text-cyan" },
  { icon: IndianRupee, text: "Bill payment · Anand", amt: "+₹40", color: "text-green" },
];

const bars = [45, 70, 55, 88, 62, 96, 74];

export default function DashboardDemo() {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 1800);
    return () => clearInterval(id);
  }, []);
  const rows = [0, 1, 2].map((i) => feed[(tick + i) % feed.length]);

  return (
    <div className="overflow-hidden rounded-[18px] border border-line bg-gradient-to-br from-panel to-[#0b1120] shadow-[0_40px_90px_-40px_rgba(0,0,0,0.8)]">
      {/* chrome */}
      <div className="flex items-center gap-2 border-b border-line bg-white/[0.02] px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
        <span className="ml-2 truncate text-[11px] text-muted2">esevaipro.com/dashboard</span>
        <span className="ml-auto flex items-center gap-1.5 rounded-full border border-green/30 bg-green/15 px-2 py-0.5 text-[9px] font-bold tracking-wider text-green">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-green" /> LIVE
        </span>
      </div>

      {/* body */}
      <div className="p-4">
        {/* KPIs */}
        <div className="mb-3 grid grid-cols-3 gap-2.5">
          {[
            { n: "142", l: "Applications", c: "" },
            { n: "₹38.4k", l: "Revenue", c: "text-green" },
            { n: "96", l: "Customers", c: "text-cyan" },
          ].map((k) => (
            <motion.div
              key={k.l}
              className="rounded-xl border border-line bg-white/[0.03] p-3"
              animate={{ opacity: [0.85, 1, 0.85] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <div className={`font-sora text-lg font-bold ${k.c}`}>{k.n}</div>
              <div className="mt-0.5 text-[10.5px] text-muted2">{k.l}</div>
            </motion.div>
          ))}
        </div>

        {/* chart */}
        <div className="mb-3 flex h-24 items-end gap-2 rounded-xl border border-line bg-white/[0.02] p-3">
          {bars.map((h, i) => (
            <motion.div
              key={i}
              className="flex-1 rounded-t bg-gradient-to-b from-cyan to-brand/15"
              animate={{ height: [`${h * 0.55}%`, `${h}%`, `${h * 0.7}%`] }}
              transition={{ duration: 2.4 + i * 0.15, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }}
            />
          ))}
        </div>

        {/* live activity */}
        <div className="space-y-2">
          <AnimatePresence mode="popLayout">
            {rows.map((r, i) => (
              <motion.div
                key={`${tick}-${i}`}
                layout
                initial={{ opacity: 0, x: -14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="flex items-center justify-between rounded-lg border border-line bg-white/[0.03] px-3 py-2 text-[12px]"
              >
                <span className="flex items-center gap-2.5">
                  <span className="grid h-6 w-6 place-items-center rounded-md bg-brand/15 text-cyan">
                    <r.icon className="h-3.5 w-3.5" />
                  </span>
                  {r.text}
                </span>
                {r.amt && <span className={`font-semibold ${r.color}`}>{r.amt}</span>}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* timeline */}
      <div className="flex items-center gap-3 border-t border-line bg-white/[0.02] px-4 py-3">
        <span className="grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br from-brand to-cyan text-[#06121f]">
          <Play className="h-3.5 w-3.5 fill-current" />
        </span>
        <div className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
          <motion.div
            className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-cyan to-brand"
            animate={{ width: ["0%", "100%"] }}
            transition={{ duration: 5.4, repeat: Infinity, ease: "linear" }}
          />
        </div>
        <span className="font-sora text-[11px] tabular-nums text-muted2">live</span>
      </div>
    </div>
  );
}
