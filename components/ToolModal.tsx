"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { X, Play, ArrowRight } from "lucide-react";
import ToolStage, { type DemoKey } from "./ToolStage";

export interface ActiveTool {
  title: string;
  desc: string;
  demo: DemoKey;
  ai?: boolean;
}

function slugify(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

/**
 * Real screen-recordings to use instead of the built-in animation.
 * Drop a file in /public/demos/<slug>.mp4 (or .webm) and add its slug here.
 * e.g. "pdf-merge", "remove-background". Empty = always use the animated demo.
 */
const AVAILABLE_VIDEOS = new Set<string>([]);

export default function ToolModal({
  tool,
  onClose,
}: {
  tool: ActiveTool;
  onClose: () => void;
}) {
  const slug = slugify(tool.title);
  const [videoOk, setVideoOk] = useState(AVAILABLE_VIDEOS.has(slug));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[300] grid place-items-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />

      <motion.div
        className="relative z-[2] w-full max-w-[560px] overflow-hidden rounded-2xl border border-line bg-gradient-to-br from-panel to-[#0b1120] shadow-[0_60px_120px_-30px_rgba(0,0,0,0.9)]"
        initial={{ scale: 0.94, y: 20, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.96, y: 10, opacity: 0 }}
        transition={{ duration: 0.28, ease: [0.2, 0.7, 0.2, 1] }}
      >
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
          <button onClick={onClose} className="ml-2 text-muted2 transition-colors hover:text-ink" aria-label="close">
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* stage */}
        <div className="relative h-[300px] overflow-hidden bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.12),transparent_60%)]">
          {videoOk ? (
            <video
              key={slug}
              className="h-full w-full object-cover"
              autoPlay
              muted
              loop
              playsInline
              onError={() => setVideoOk(false)}
            >
              <source src={`/demos/${slug}.webm`} type="video/webm" />
              <source src={`/demos/${slug}.mp4`} type="video/mp4" />
            </video>
          ) : (
            <ToolStage demo={tool.demo} />
          )}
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
              transition={{ duration: 4.3, repeat: Infinity, ease: "linear" }}
            />
          </div>
          <span className="font-sora text-[11px] tabular-nums text-muted2">0:04</span>
        </div>

        {/* caption */}
        <div className="flex items-end justify-between gap-4 px-5 py-4">
          <div>
            <h4 className="font-sora text-lg font-semibold">{tool.title}</h4>
            <p className="text-[13.5px] text-muted">{tool.desc}</p>
          </div>
          <a href="#" className="btn btn-primary shrink-0 px-4 py-2.5 text-sm">
            Try it <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}
