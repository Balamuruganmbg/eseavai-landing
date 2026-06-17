import { Check } from "lucide-react";

export default function Logo({ showBeta = false }: { showBeta?: boolean }) {
  return (
    <a href="#" className="flex items-center gap-3 font-sora text-[19px] font-extrabold">
      <span className="relative grid h-9 w-9 place-items-center rounded-[11px] bg-gradient-to-br from-brand to-cyan text-[19px] font-extrabold text-[#06121f] shadow-[0_6px_18px_-6px_rgba(34,211,238,0.7)]">
        e
        <span className="absolute -bottom-1.5 -right-1.5 grid h-[18px] w-[18px] place-items-center rounded-full border-2 border-bg bg-green text-[#04130c]">
          <Check className="h-2.5 w-2.5" strokeWidth={3.5} />
        </span>
      </span>
      <span>
        E-Sevai{" "}
        <span className="bg-gradient-to-r from-cyan to-green bg-clip-text text-transparent">
          Pro
        </span>
      </span>
      {showBeta && (
        <span className="ml-0.5 rounded-md border border-cyan/40 px-1.5 py-0.5 text-[9.5px] font-bold tracking-widest text-cyan">
          BETA
        </span>
      )}
    </a>
  );
}
