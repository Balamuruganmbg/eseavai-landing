import { navServices } from "@/lib/data";

export default function Marquee() {
  const row = [...navServices, ...navServices];
  return (
    <div className="relative overflow-hidden border-y border-line bg-bg2/60 py-6">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-[2] w-32 bg-gradient-to-r from-bg to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-[2] w-32 bg-gradient-to-l from-bg to-transparent" />
      <div className="flex w-max animate-marquee gap-3.5 hover:[animation-play-state:paused]">
        {row.map((s, i) => (
          <span
            key={i}
            className="rounded-full border border-line bg-white/[0.03] px-[18px] py-2.5 text-sm text-muted"
          >
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}
