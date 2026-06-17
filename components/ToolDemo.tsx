"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Play } from "lucide-react";
import ToolStage, { type DemoKey } from "./ToolStage";

export interface DemoTool {
  title: string;
  desc: string;
  demo: DemoKey;
  ai?: boolean;
}

export default function ToolDemo({ tool }: { tool: DemoTool }) {
  const slug = tool.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

  return (
    <div className="lg:sticky lg:top-28">
      <div className="overflow-hidden rounded-[18px] border border-line bg-gradient-to-br from-panel to-[#0b1120] shadow-[0_40px_90px_-40px_rgba(0,0,0,0.8)]">
        {/* chrome */}
        <div className="flex items-center gap-2 border-b border-line bg-white/[0.02] px-4 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
          <span className="ml-2 truncate text-[11px] text-muted2">{slug}.mp4</span>
          <span
            className={`ml-auto flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[9px] font-bold tracking-wider ${
              tool.ai ? "border-violet/30 bg-violet/15 text-violet" : "border-pink/30 bg-pink/15 text-pink"
            }`}
          >
            <span className={`h-1.5 w-1.5 animate-pulse rounded-full ${tool.ai ? "bg-violet" : "bg-pink"}`} />
            {tool.ai ? "AI DEMO" : "LIVE DEMO"}
          </span>
        </div>

        {/* stage */}
        <div className="relative h-[260px] overflow-hidden bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.10),transparent_60%)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={tool.title}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.35 }}
              className="absolute inset-0"
            >
              <ToolStage demo={tool.demo} />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* timeline */}
        <div className="flex items-center gap-3 border-t border-line bg-white/[0.02] px-4 py-3">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br from-brand to-cyan text-[#06121f]">
            <Play className="h-3.5 w-3.5 fill-current" />
          </span>
          <div className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
            <motion.div
              key={tool.title + "-bar"}
              className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-cyan to-brand"
              animate={{ width: ["0%", "100%"] }}
              transition={{ duration: 4.3, repeat: Infinity, ease: "linear" }}
            />
          </div>
          <span className="font-sora text-[11px] tabular-nums text-muted2">0:04</span>
        </div>
      </div>

      {/* caption */}
      <AnimatePresence mode="wait">
        <motion.div
          key={tool.title + "-cap"}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="mt-4 px-1"
        >
          <h4 className="font-sora text-base font-semibold">{tool.title}</h4>
          <p className="text-[13.5px] text-muted">{tool.desc}</p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
