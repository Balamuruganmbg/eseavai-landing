"use client";

import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";

const steps = [
  { n: 1, title: "Create your account", desc: "Sign up as a center admin and securely log in. Your dashboard is ready in minutes." },
  { n: 2, title: "Set up services & staff", desc: "Configure your services, pricing and invite operators with the right roles." },
  { n: 3, title: "Serve & grow", desc: "Process applications, use the tools, collect payments and track revenue live." },
];

export default function Steps() {
  return (
    <section className="py-[104px]">
      <div className="container-px">
        <SectionHeader
          eyebrow="Get started"
          title="Live in three steps"
          sub="No installation, no technical setup. Start your free trial and serve customers the same day."
        />
        <div className="grid grid-cols-3 gap-[22px] max-[880px]:grid-cols-1">
          {steps.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-[20px] border border-line bg-panel p-8"
            >
              <div className="mb-[18px] grid h-10 w-10 place-items-center rounded-[11px] bg-gradient-to-br from-brand to-cyan font-sora text-[15px] font-extrabold text-[#06121f]">
                {s.n}
              </div>
              <h3 className="mb-2 font-sora text-[19px] font-semibold">{s.title}</h3>
              <p className="text-[14.5px] text-muted">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
