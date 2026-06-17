"use client";

import { motion } from "framer-motion";

export type DemoKey =
  | "merge" | "split" | "delete" | "reorder" | "view" | "rotate"
  | "crop" | "resize" | "adjust" | "sign" | "text" | "watermark"
  | "pagenum" | "addimage" | "removebg" | "fixscan" | "photostudio"
  | "convert-pdf-img" | "convert-pdf-word" | "convert-img-pdf" | "convert-img"
  | "compress-pdf" | "compress-img";

const loop = { duration: 4, repeat: Infinity, repeatDelay: 0.3, ease: "easeInOut" as const };

function Doc({ label, tone = "bg-white/90", labelColor = "text-cyan" }: { label?: string; tone?: string; labelColor?: string }) {
  return (
    <div className={`relative flex h-20 w-16 flex-col gap-1.5 rounded-md border border-black/10 ${tone} p-2 shadow-xl`}>
      <div className="h-1 w-3/4 rounded bg-slate-400/70" />
      <div className="h-1 w-full rounded bg-slate-300/60" />
      <div className="h-1 w-full rounded bg-slate-300/60" />
      <div className="h-1 w-2/3 rounded bg-slate-300/60" />
      <div className="mt-auto h-1 w-1/2 rounded bg-brand/40" />
      {label && (
        <span className={`absolute -bottom-2.5 left-1/2 -translate-x-1/2 rounded border border-line bg-bg2 px-1.5 py-0.5 text-[8px] font-bold ${labelColor}`}>
          {label}
        </span>
      )}
    </div>
  );
}

function Badge({ tone, children, t = [0, 0.5, 0.62, 0.9, 1] }: { tone: string; children: React.ReactNode; t?: number[] }) {
  return (
    <motion.div
      className={`absolute -bottom-1 flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold ${tone}`}
      animate={{ opacity: [0, 0, 1, 1, 0], y: [8, 8, 0, 0, 0] }}
      transition={{ ...loop, times: t }}
    >
      {children}
    </motion.div>
  );
}

const Center = ({ children }: { children: React.ReactNode }) => (
  <div className="relative grid h-full place-items-center">{children}</div>
);

/* ------- individual demos ------- */

const Merge = () => (
  <Center>
    <motion.div className="absolute" animate={{ x: [-52, -52, 0, 0], y: [10, 10, 0, 0], rotate: [-12, -12, 0, 0] }} transition={{ ...loop, times: [0, 0.25, 0.6, 1] }}><Doc /></motion.div>
    <motion.div className="absolute" animate={{ y: [-44, -44, 0, 0], rotate: [6, 6, 0, 0] }} transition={{ ...loop, times: [0, 0.25, 0.6, 1] }}><Doc tone="bg-white/95" /></motion.div>
    <motion.div className="absolute" animate={{ x: [52, 52, 0, 0], y: [10, 10, 0, 0], rotate: [12, 12, 0, 0] }} transition={{ ...loop, times: [0, 0.25, 0.6, 1] }}><Doc /></motion.div>
    <Badge tone="border border-green/30 bg-green/15 text-green">✓ Merged into 1 PDF</Badge>
  </Center>
);

const Split = () => (
  <Center>
    <Doc />
    <motion.div className="absolute" animate={{ x: [0, 0, 64], opacity: [0, 0, 1] }} transition={{ ...loop, times: [0, 0.4, 0.75] }}><Doc tone="bg-white" label="Page 3" /></motion.div>
    <Badge tone="border border-cyan/30 bg-cyan/15 text-cyan">✂ Page extracted</Badge>
  </Center>
);

const DeletePage = () => (
  <Center>
    <div className="flex gap-3">
      <Doc />
      <motion.div animate={{ opacity: [1, 1, 0, 0, 1], scale: [1, 1, 0.5, 0.5, 1], rotate: [0, -6, -6, 0, 0] }} transition={{ ...loop, times: [0, 0.3, 0.55, 0.9, 1] }}>
        <Doc tone="bg-rose-200/90" />
      </motion.div>
      <Doc />
    </div>
    <Badge tone="border border-rose-400/30 bg-rose-400/15 text-rose-300">🗑 Page removed</Badge>
  </Center>
);

const Reorder = () => (
  <Center>
    <motion.div className="absolute" animate={{ x: [-30, -30, 30, 30, -30] }} transition={{ ...loop, times: [0, 0.3, 0.55, 0.85, 1] }}><Doc label="A" /></motion.div>
    <motion.div className="absolute" animate={{ x: [30, 30, -30, -30, 30] }} transition={{ ...loop, times: [0, 0.3, 0.55, 0.85, 1] }}><Doc tone="bg-white" label="B" /></motion.div>
  </Center>
);

const View = () => (
  <Center>
    <div className="h-24 w-20 overflow-hidden rounded-md border border-black/10 bg-white/90 p-2 shadow-xl">
      <motion.div className="space-y-1.5" animate={{ y: [0, -40, -40, 0] }} transition={{ ...loop, times: [0, 0.45, 0.7, 1] }}>
        {Array.from({ length: 10 }).map((_, i) => (
          <div key={i} className={`h-1 rounded bg-slate-300/70 ${i % 3 === 0 ? "w-3/4" : "w-full"}`} />
        ))}
      </motion.div>
    </div>
    <motion.div className="absolute right-8 h-3 w-3 rounded-full border-2 border-cyan bg-cyan/30" animate={{ y: [20, -16, -16, 20] }} transition={{ ...loop, times: [0, 0.45, 0.7, 1] }} />
  </Center>
);

const Rotate = () => (
  <Center>
    <motion.div animate={{ rotate: [0, 0, 90, 90, 180, 180, 270, 270] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", times: [0, 0.1, 0.3, 0.4, 0.6, 0.7, 0.9, 1] }}>
      <Doc />
    </motion.div>
    <Badge tone="border border-cyan/30 bg-cyan/15 text-cyan" t={[0, 0.2, 0.3, 0.9, 1]}>⟳ Rotated</Badge>
  </Center>
);

const photo = "absolute inset-4 overflow-hidden rounded-lg bg-gradient-to-br from-indigo-500/70 via-cyan/50 to-emerald-400/60";

const Crop = () => (
  <Center>
    <div className={photo}>
      <div className="absolute bottom-3 left-3 h-8 w-8 rounded-full bg-amber-300/80 blur-[2px]" />
    </div>
    <motion.div
      className="relative rounded-md border-2 border-cyan/90 shadow-[0_0_0_2000px_rgba(7,10,18,0.55)]"
      style={{ width: 200, height: 140 }}
      animate={{ width: [200, 200, 120, 120, 200], height: [140, 140, 96, 96, 140] }}
      transition={{ ...loop, times: [0, 0.2, 0.55, 0.8, 1] }}
    >
      <div className="absolute left-1/3 top-0 h-full w-px bg-cyan/40" />
      <div className="absolute left-2/3 top-0 h-full w-px bg-cyan/40" />
      <div className="absolute left-0 top-1/3 h-px w-full bg-cyan/40" />
      <div className="absolute left-0 top-2/3 h-px w-full bg-cyan/40" />
      {["-left-1.5 -top-1.5", "-right-1.5 -top-1.5", "-bottom-1.5 -left-1.5", "-bottom-1.5 -right-1.5"].map((p) => (
        <span key={p} className={`absolute h-2.5 w-2.5 rounded-[3px] border-2 border-cyan bg-bg ${p}`} />
      ))}
    </motion.div>
  </Center>
);

const Resize = () => (
  <Center>
    <motion.div
      className="overflow-hidden rounded-lg bg-gradient-to-br from-indigo-500/70 via-cyan/50 to-emerald-400/60"
      style={{ width: 180, height: 120 }}
      animate={{ width: [180, 180, 96, 96, 180], height: [120, 120, 64, 64, 120] }}
      transition={{ ...loop, times: [0, 0.25, 0.6, 0.85, 1] }}
    />
    <motion.span
      className="absolute -bottom-1 rounded-md border border-line bg-bg2 px-2 py-0.5 text-[10px] font-bold text-cyan"
      animate={{ opacity: [1, 1, 1] }} transition={loop}
    >
      1920×1280 → 800×533
    </motion.span>
  </Center>
);

const Adjust = () => (
  <Center>
    <div className="relative overflow-hidden rounded-lg" style={{ width: 170, height: 120 }}>
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/70 via-cyan/50 to-emerald-400/60" />
      <motion.div className="absolute inset-0 bg-black" animate={{ opacity: [0.45, 0.45, 0, 0, 0.45] }} transition={{ ...loop, times: [0, 0.2, 0.5, 0.85, 1] }} />
    </div>
    <div className="absolute -bottom-1 h-1.5 w-32 rounded-full bg-white/10">
      <motion.div className="absolute -top-1 h-3.5 w-3.5 rounded-full border-2 border-cyan bg-bg" animate={{ left: ["5%", "5%", "85%", "85%", "5%"] }} transition={{ ...loop, times: [0, 0.2, 0.5, 0.85, 1] }} />
    </div>
  </Center>
);

const Sign = () => (
  <Center>
    <div className="relative flex h-24 w-32 flex-col justify-end rounded-md border border-black/10 bg-white/90 p-3 shadow-xl">
      <svg viewBox="0 0 120 50" className="h-12 w-full">
        <motion.path d="M6 38 C18 8 26 46 38 24 S60 6 72 30 S96 40 114 14" fill="none" stroke="#0b3a66" strokeWidth="3" strokeLinecap="round"
          initial={{ pathLength: 0 }} animate={{ pathLength: [0, 1, 1, 0] }} transition={{ ...loop, times: [0, 0.55, 0.85, 1] }} />
      </svg>
      <div className="mt-1 h-px w-full bg-slate-300" />
    </div>
    <Badge tone="border border-green/30 bg-green/15 text-green" t={[0, 0.55, 0.65, 0.9, 1]}>✓ Signed</Badge>
  </Center>
);

const TextAnno = () => (
  <Center>
    <div className="relative flex h-24 w-20 flex-col gap-1.5 rounded-md border border-black/10 bg-white/90 p-2 shadow-xl">
      <div className="h-1 w-3/4 rounded bg-slate-300/60" />
      <div className="flex items-center">
        <motion.div className="h-2 rounded bg-cyan/70" animate={{ width: [0, 0, 44, 44, 0] }} transition={{ ...loop, times: [0, 0.25, 0.6, 0.85, 1] }} />
        <motion.span className="h-3 w-px bg-cyan" animate={{ opacity: [1, 0, 1, 0, 1] }} transition={{ duration: 0.8, repeat: Infinity }} />
      </div>
      <div className="h-1 w-2/3 rounded bg-slate-300/60" />
    </div>
    <Badge tone="border border-cyan/30 bg-cyan/15 text-cyan" t={[0, 0.55, 0.65, 0.9, 1]}>＋ Text added</Badge>
  </Center>
);

const Watermark = () => (
  <Center>
    <div className="relative h-24 w-20 overflow-hidden rounded-md border border-black/10 bg-white/90 p-2 shadow-xl">
      <div className="space-y-1.5">
        {Array.from({ length: 6 }).map((_, i) => <div key={i} className="h-1 w-full rounded bg-slate-300/60" />)}
      </div>
      <motion.div
        className="absolute inset-0 grid place-items-center"
        animate={{ opacity: [0, 0, 0.8, 0.8, 0] }} transition={{ ...loop, times: [0, 0.3, 0.55, 0.85, 1] }}
      >
        <span className="-rotate-[30deg] text-[13px] font-extrabold tracking-wider text-rose-500/60">E-SEVAI</span>
      </motion.div>
    </div>
    <Badge tone="border border-cyan/30 bg-cyan/15 text-cyan" t={[0, 0.55, 0.65, 0.9, 1]}>💧 Watermarked</Badge>
  </Center>
);

const PageNum = () => (
  <Center>
    <div className="relative flex h-24 w-20 flex-col gap-1.5 rounded-md border border-black/10 bg-white/90 p-2 shadow-xl">
      {Array.from({ length: 6 }).map((_, i) => <div key={i} className="h-1 w-full rounded bg-slate-300/60" />)}
      <motion.span
        className="absolute bottom-1 left-1/2 -translate-x-1/2 text-[10px] font-bold text-brand"
        animate={{ opacity: [0, 1, 0, 1, 0, 1] }} transition={{ duration: 4, repeat: Infinity, times: [0, 0.16, 0.33, 0.5, 0.66, 0.83] }}
      >
        — 1 —
      </motion.span>
    </div>
  </Center>
);

const AddImage = () => (
  <Center>
    <div className="relative flex h-24 w-20 flex-col gap-1.5 rounded-md border border-black/10 bg-white/90 p-2 shadow-xl">
      <div className="h-1 w-3/4 rounded bg-slate-300/60" />
      <motion.div
        className="mx-auto mt-1 h-9 w-12 rounded bg-gradient-to-br from-indigo-500 to-cyan shadow-md"
        animate={{ y: [-60, -60, 0, 0], opacity: [0, 1, 1, 1] }} transition={{ ...loop, times: [0, 0.25, 0.55, 1] }}
      />
      <div className="mt-auto h-1 w-2/3 rounded bg-slate-300/60" />
    </div>
    <Badge tone="border border-green/30 bg-green/15 text-green" t={[0, 0.55, 0.65, 0.9, 1]}>🖼 Image placed</Badge>
  </Center>
);

const Convert = ({ from, to }: { from: string; to: string }) => (
  <Center>
    <div className="flex items-center gap-3">
      <Doc label={from} />
      <motion.span className="text-2xl text-cyan" animate={{ x: [0, 6, 0], opacity: [0.5, 1, 0.5] }} transition={{ duration: 1.2, repeat: Infinity }}>→</motion.span>
      <motion.div animate={{ opacity: [0, 0, 1, 1, 0], scale: [0.8, 0.8, 1, 1, 0.8] }} transition={{ ...loop, times: [0, 0.4, 0.6, 0.9, 1] }}>
        <Doc label={to} tone="bg-white" labelColor="text-green" />
      </motion.div>
    </div>
  </Center>
);

const Compress = ({ kind }: { kind: string }) => (
  <Center>
    <motion.div animate={{ scale: [1, 1, 0.66, 0.66, 1] }} transition={{ ...loop, times: [0, 0.25, 0.6, 0.85, 1] }}>
      <Doc tone={kind === "Image" ? "bg-gradient-to-br from-indigo-400 to-cyan" : "bg-white/90"} />
    </motion.div>
    <motion.span
      className="absolute -bottom-1 rounded-md border border-green/30 bg-green/15 px-2 py-0.5 text-[10px] font-bold text-green"
      animate={{ opacity: [0, 0, 1, 1, 0] }} transition={{ ...loop, times: [0, 0.3, 0.5, 0.85, 1] }}
    >
      4.8 MB → 0.9 MB
    </motion.span>
  </Center>
);

const checker = {
  backgroundColor: "#0f1626",
  backgroundImage:
    "linear-gradient(45deg,#1b2336 25%,transparent 25%),linear-gradient(-45deg,#1b2336 25%,transparent 25%),linear-gradient(45deg,transparent 75%,#1b2336 75%),linear-gradient(-45deg,transparent 75%,#1b2336 75%)",
  backgroundSize: "16px 16px",
  backgroundPosition: "0 0,0 8px,8px -8px,-8px 0",
};

const Subject = () => (
  <svg viewBox="0 0 150 180" className="absolute inset-0 h-full w-full">
    <circle cx="75" cy="62" r="30" fill="#0b1120" opacity="0.92" />
    <path d="M30 180 C30 130 50 108 75 108 C100 108 120 130 120 180 Z" fill="#0b1120" opacity="0.92" />
    <circle cx="75" cy="62" r="30" fill="none" stroke="#22d3ee" strokeOpacity="0.5" />
  </svg>
);

const RemoveBg = () => (
  <Center>
    <div className="relative h-[170px] w-[145px] overflow-hidden rounded-lg">
      <div className="absolute inset-0" style={checker} />
      <motion.div className="absolute inset-0 bg-gradient-to-br from-rose-500/70 via-orange-400/60 to-amber-300/70" animate={{ opacity: [1, 1, 0, 0, 1] }} transition={{ ...loop, times: [0, 0.25, 0.55, 0.9, 1] }} />
      <Subject />
      <motion.div className="absolute left-0 h-[3px] w-full bg-gradient-to-r from-transparent via-cyan to-transparent shadow-[0_0_14px_2px_rgba(34,211,238,0.7)]" animate={{ top: ["0%", "100%", "100%", "0%"] }} transition={{ ...loop, times: [0, 0.55, 0.9, 1] }} />
    </div>
    <Badge tone="border border-violet/30 bg-violet/15 text-violet" t={[0, 0.55, 0.62, 0.9, 1]}>🪄 Background removed</Badge>
  </Center>
);

const FixScan = () => (
  <Center>
    <motion.div animate={{ filter: ["blur(4px)", "blur(4px)", "blur(0px)", "blur(0px)", "blur(4px)"] }} transition={{ ...loop, times: [0, 0.3, 0.6, 0.9, 1] }}>
      <Doc tone="bg-amber-50/90" />
    </motion.div>
    <Badge tone="border border-violet/30 bg-violet/15 text-violet" t={[0, 0.55, 0.65, 0.9, 1]}>✨ Scan enhanced</Badge>
  </Center>
);

const PhotoStudio = () => (
  <Center>
    <div className="relative h-[170px] w-[145px] overflow-hidden rounded-lg">
      <motion.div
        className="absolute inset-0"
        animate={{ backgroundColor: ["#ef4444", "#3b82f6", "#10b981", "#f59e0b", "#ef4444"] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        style={{ opacity: 0.7 }}
      />
      <Subject />
    </div>
    <Badge tone="border border-violet/30 bg-violet/15 text-violet" t={[0, 0.4, 0.5, 0.9, 1]}>📸 Studio backdrop</Badge>
  </Center>
);

export default function ToolStage({ demo }: { demo: DemoKey }) {
  switch (demo) {
    case "merge": return <Merge />;
    case "split": return <Split />;
    case "delete": return <DeletePage />;
    case "reorder": return <Reorder />;
    case "view": return <View />;
    case "rotate": return <Rotate />;
    case "crop": return <Crop />;
    case "resize": return <Resize />;
    case "adjust": return <Adjust />;
    case "sign": return <Sign />;
    case "text": return <TextAnno />;
    case "watermark": return <Watermark />;
    case "pagenum": return <PageNum />;
    case "addimage": return <AddImage />;
    case "removebg": return <RemoveBg />;
    case "fixscan": return <FixScan />;
    case "photostudio": return <PhotoStudio />;
    case "convert-pdf-img": return <Convert from="PDF" to="JPG" />;
    case "convert-pdf-word": return <Convert from="PDF" to="DOC" />;
    case "convert-img-pdf": return <Convert from="JPG" to="PDF" />;
    case "convert-img": return <Convert from="PNG" to="WEBP" />;
    case "compress-pdf": return <Compress kind="PDF" />;
    case "compress-img": return <Compress kind="Image" />;
    default: return <Merge />;
  }
}
