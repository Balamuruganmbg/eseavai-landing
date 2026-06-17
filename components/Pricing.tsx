"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import SectionHeader from "./SectionHeader";

interface Plan {
  name: string;
  desc: string;
  price: string;
  per?: string;
  note: string;
  features: string[];
  cta: string;
  popular?: boolean;
  ghost?: boolean;
}

const plans: Plan[] = [
  {
    name: "Free Trial",
    desc: "Explore the whole platform, no card needed.",
    price: "₹0",
    note: "Free to start",
    features: [
      "Dashboard, Customers & Services",
      "Applications & Wallet",
      "25+ utility tools (free trial)",
      "TLS 1.3 security",
    ],
    cta: "Start free",
    ghost: true,
  },
  {
    name: "Pro",
    desc: "For active centers that want everything.",
    price: "₹499",
    per: "/mo",
    note: "Free trial included",
    features: [
      "Everything in Free, plus:",
      "All-in-One suites — Card Cutter, Image & PDF Editor, Photo Printing",
      "Revenue & Expenses tracking",
      "Service Seller Config & billing",
      "Priority support",
    ],
    cta: "Start free trial",
    popular: true,
  },
  {
    name: "Premium",
    desc: "For multi-staff centers & franchises.",
    price: "Custom",
    note: "Let's talk",
    features: [
      "Everything in Pro, plus:",
      "Employee Management (PRM)",
      "Multiple operators & branches",
      "Refer & Earn rewards",
      "Onboarding & dedicated support",
    ],
    cta: "Contact sales",
    ghost: true,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-[104px]">
      <div className="container-px">
        <SectionHeader
          eyebrow="Pricing"
          title="Start free, upgrade when you grow"
          sub="Try the full platform free. Tools are pay-per-use, with Pro unlocking the built-in suites."
        />

        <div className="grid grid-cols-3 items-stretch gap-[22px] max-[880px]:grid-cols-1">
          {plans.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -5 }}
              className={`relative flex flex-col rounded-[20px] border p-[34px] ${
                p.popular
                  ? "border-indigo-500/50 bg-gradient-to-br from-[#15203c] to-[#0c1426] shadow-[0_40px_80px_-40px_rgba(99,102,241,0.5)]"
                  : "border-line bg-panel"
              }`}
            >
              {p.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-br from-brand to-cyan px-[18px] py-1.5 text-xs font-bold text-[#06121f]">
                  Most popular
                </span>
              )}
              <h3 className="mb-1.5 font-sora text-xl font-semibold">{p.name}</h3>
              <p className="mb-5 min-h-10 text-[13.5px] text-muted2">{p.desc}</p>
              <div className="font-sora text-[42px] font-extrabold leading-none">
                {p.price}
                {p.per && <span className="text-[15px] font-medium text-muted2"> {p.per}</span>}
              </div>
              <div className="mb-6 mt-1 text-[13px] font-semibold text-saffron">{p.note}</div>
              <ul className="mb-7 flex flex-1 flex-col gap-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-muted">
                    <Check className="mt-0.5 h-[18px] w-[18px] flex-shrink-0 text-green" />
                    {f}
                  </li>
                ))}
              </ul>
              <a href="#" className={`btn w-full ${p.ghost ? "btn-ghost" : "btn-primary"}`}>
                {p.cta}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
