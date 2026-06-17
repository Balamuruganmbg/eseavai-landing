"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Play } from "lucide-react";
import { aioTools, toolTabs, type UtilTool } from "@/lib/data";
import SectionHeader from "./SectionHeader";
import Reveal from "./Reveal";
import ToolDemo from "./ToolDemo";
import ToolModal, { type ActiveTool } from "./ToolModal";

const ACCENTS = [
  { icon: "border-brand/30 bg-brand/15 text-brand", ring: "ring-brand/60", hover: "hover:border-brand/50", glow: "bg-brand" },
  { icon: "border-cyan/30 bg-cyan/15 text-cyan", ring: "ring-cyan/60", hover: "hover:border-cyan/50", glow: "bg-cyan" },
  { icon: "border-violet/30 bg-violet/15 text-violet", ring: "ring-violet/60", hover: "hover:border-violet/50", glow: "bg-violet" },
  { icon: "border-saffron/30 bg-saffron/15 text-saffron", ring: "ring-saffron/60", hover: "hover:border-saffron/50", glow: "bg-saffron" },
  { icon: "border-green/30 bg-green/15 text-green", ring: "ring-green/60", hover: "hover:border-green/50", glow: "bg-green" },
  { icon: "border-pink/30 bg-pink/15 text-pink", ring: "ring-pink/60", hover: "hover:border-pink/50", glow: "bg-pink" },
];

// give the masonry an organic, non-uniform rhythm
const SPANS = ["sm:row-span-2", "", "", "sm:row-span-2", "", "sm:row-span-2", "", "", "sm:row-span-2", "", "", ""];

export default function Tools() {
  const [active, setActive] = useState(toolTabs[0].id);
  const [sel, setSel] = useState<UtilTool>(toolTabs[0].tools[0]);
  const [modalTool, setModalTool] = useState<ActiveTool | null>(null);
  const current = toolTabs.find((t) => t.id === active)!;
  const demoRef = useRef<HTMLDivElement>(null);

  const changeTab = (id: string) => {
    setActive(id);
    const t = toolTabs.find((x) => x.id === id)!;
    setSel(t.tools[0]);
  };

  const pick = (t: UtilTool) => {
    setSel(t);
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      demoRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <section id="tools" className="relative border-y border-line bg-bg2/50 py-[104px]">
      <div className="container-px">
        <SectionHeader
          eyebrow="Center essential tools"
          title="Integrated utilities, built right in"
          sub="Speed up customer applications and document processing without ever leaving the platform — no extra software, no extra subscriptions."
        />

        {/* All-in-One */}
        <Reveal className="text-center">
          <h3 className="font-sora text-lg font-semibold">
            ⚡ All-in-One Tools{" "}
            <span className="align-middle rounded-md border border-green/30 bg-green/[0.12] px-1.5 py-0.5 text-[9px] font-bold tracking-wider text-green">
              BUILT-IN
            </span>
          </h3>
          <p className="mb-8 mt-2 text-sm text-muted2">Powerful suites included with your Pro plan — click to preview</p>
        </Reveal>

        <div className="mb-14 grid grid-cols-4 gap-[18px] max-[980px]:grid-cols-2 max-[520px]:grid-cols-1">
          {aioTools.map((t, i) => (
            <motion.button
              key={t.title}
              type="button"
              onClick={() => setModalTool(t)}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.06 }}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-[18px] border border-line bg-gradient-to-br from-[#13203b] to-[#0b1426] p-[26px] text-left transition-colors hover:border-cyan/45"
            >
              <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-cyan opacity-20 blur-[70px] transition-opacity group-hover:opacity-30" />
              <span className="absolute right-4 top-4 z-[2] flex items-center gap-1 rounded-full border border-cyan/30 bg-cyan/15 px-2 py-1 text-[9px] font-bold text-cyan opacity-0 transition-opacity group-hover:opacity-100">
                <Play className="h-2.5 w-2.5 fill-current" /> PLAY
              </span>
              <div className="relative z-[2] mb-4 grid h-[50px] w-[50px] place-items-center rounded-[13px] border border-cyan/30 bg-cyan/[0.12] text-cyan">
                <t.icon className="h-6 w-6" />
              </div>
              <h3 className="relative z-[2] mb-2 font-sora text-lg font-semibold">{t.title}</h3>
              <p className="relative z-[2] text-[13.5px] text-muted">{t.desc}</p>
            </motion.button>
          ))}
        </div>

        {/* Utility tools */}
        <Reveal className="text-center">
          <h3 className="font-sora text-lg font-semibold">
            🧰 Professional Utility Tools{" "}
            <span className="align-middle rounded-md border border-saffron/30 bg-saffron/[0.12] px-1.5 py-0.5 text-[9px] font-bold tracking-wider text-saffron">
              PAY-PER-USE · FREE TRIAL
            </span>
          </h3>
          <p className="mb-8 mt-2 text-sm text-muted2">
            25+ document, image &amp; AI tools — click any tool to watch it run in the player →
          </p>
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-[1.55fr_1fr]">
          <div>
            <div className="mb-8 flex flex-wrap gap-2.5">
              {toolTabs.map((t) => (
                <button
                  key={t.id}
                  onClick={() => changeTab(t.id)}
                  className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors ${
                    active === t.id
                      ? "border-transparent bg-gradient-to-br from-brand to-cyan text-[#06121f]"
                      : "border-line bg-white/[0.04] text-muted hover:text-ink"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="grid grid-flow-row-dense auto-rows-[104px] grid-cols-2 gap-3.5 sm:grid-cols-3"
              >
                {current.tools.map((t, i) => {
                  const a = ACCENTS[i % ACCENTS.length];
                  const span = SPANS[i % SPANS.length];
                  const tall = span.includes("row-span");
                  const isSel = sel.title === t.title;
                  return (
                    <motion.button
                      key={t.title}
                      type="button"
                      onClick={() => pick(t)}
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.35, delay: (i % 6) * 0.04 }}
                      whileHover={{ y: -4 }}
                      className={`group relative flex flex-col gap-2 overflow-hidden rounded-2xl border bg-panel p-4 text-left transition-all ${span} ${
                        isSel ? `border-transparent ring-2 ${a.ring}` : `border-line ${a.hover}`
                      }`}
                    >
                      <div className={`absolute -right-8 -top-8 h-24 w-24 rounded-full blur-2xl transition-opacity ${a.glow} ${isSel ? "opacity-25" : "opacity-0 group-hover:opacity-20"}`} />
                      <span className={`relative grid h-10 w-10 place-items-center rounded-[11px] border ${a.icon}`}>
                        <t.icon className="h-[18px] w-[18px] transition-opacity group-hover:opacity-0" />
                        <Play className="absolute h-4 w-4 fill-current opacity-0 transition-opacity group-hover:opacity-100" />
                      </span>
                      <div className="relative mt-auto">
                        <h4 className="font-sora text-[14px] font-semibold leading-tight">{t.title}</h4>
                        {tall && <p className="mt-1.5 text-xs leading-relaxed text-muted2">{t.desc}</p>}
                      </div>
                      {isSel ? (
                        <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full border border-pink/30 bg-pink/15 px-2 py-0.5 text-[8.5px] font-bold tracking-wider text-pink">
                          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-pink" /> PLAYING
                        </span>
                      ) : (
                        <span
                          className={`absolute right-3 top-3 rounded-md border px-1.5 py-0.5 text-[8.5px] font-bold tracking-wide ${
                            t.ai ? "border-violet/25 bg-violet/10 text-violet" : "border-green/25 bg-green/10 text-green"
                          }`}
                        >
                          {t.ai ? "AI" : "FREE"}
                        </span>
                      )}
                    </motion.button>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>

          <div ref={demoRef}>
            <ToolDemo tool={sel} />
          </div>
        </div>
      </div>

      <AnimatePresence>
        {modalTool && <ToolModal tool={modalTool} onClose={() => setModalTool(null)} />}
      </AnimatePresence>
    </section>
  );
}
