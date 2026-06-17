import { Lock, Shield, ClipboardList, CloudUpload, ShieldCheck } from "lucide-react";
import Reveal from "./Reveal";

const feats = [
  { icon: Lock, title: "TLS 1.3 encryption everywhere", desc: "Every request uses the latest transport-security standard." },
  { icon: Shield, title: "Role-based access control", desc: "Owners keep full visibility; staff see only their work." },
  { icon: ClipboardList, title: "Complete audit trail", desc: "Every transaction & login is time-stamped and logged." },
  { icon: CloudUpload, title: "Automatic cloud backups", desc: "Your records are backed up and recoverable — always." },
];

const badges = ["TLS 1.3 Certified", "256-bit Encryption", "Daily Backups", "Audit Logging"];

export default function Security() {
  return (
    <section id="security" className="py-[104px]">
      <div className="container-px">
        <div className="grid grid-cols-2 items-center gap-14 max-[900px]:grid-cols-1 max-[900px]:gap-10">
          <Reveal>
            <span className="eyebrow">Security first</span>
            <h2 className="mb-7 mt-4 font-sora text-[clamp(26px,3.4vw,40px)] font-extrabold">
              Citizen data, protected like a bank
            </h2>
            <div className="space-y-6">
              {feats.map((f) => (
                <div key={f.title} className="flex gap-4">
                  <div className="grid h-11 w-11 flex-shrink-0 place-items-center rounded-xl border border-green/25 bg-green/[0.12] text-green">
                    <f.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-sora text-[17px] font-semibold">{f.title}</h4>
                    <p className="text-[14.5px] text-muted">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="relative overflow-hidden rounded-[26px] border border-line bg-gradient-to-br from-[#0f1830] to-[#0a1120] p-[50px] text-center">
              <div className="absolute -top-28 left-1/2 h-[360px] w-[360px] -translate-x-1/2 rounded-full bg-green opacity-[0.16] blur-[110px]" />
              <div className="relative z-[2] mx-auto mb-6 grid h-24 w-24 place-items-center rounded-[26px] border border-green/30 bg-gradient-to-br from-green/20 to-cyan/15 text-green">
                <ShieldCheck className="h-11 w-11" />
              </div>
              <h3 className="relative z-[2] mb-2.5 font-sora text-2xl font-bold">
                Enterprise Security Enabled
              </h3>
              <p className="relative z-[2] mb-6 text-muted">
                So you and your customers can trust every transaction, every time.
              </p>
              <div className="relative z-[2] flex flex-wrap justify-center gap-2.5">
                {badges.map((b) => (
                  <span
                    key={b}
                    className="rounded-full border border-green/25 bg-green/10 px-3.5 py-2 text-[12.5px] font-semibold text-green"
                  >
                    {b}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
