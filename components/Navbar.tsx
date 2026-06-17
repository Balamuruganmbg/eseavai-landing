"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";

const links = [
  { href: "#platform", label: "Platform" },
  { href: "#tools", label: "Tools" },
  { href: "#security", label: "Security" },
  { href: "#pricing", label: "Pricing" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-[80] border-b backdrop-blur-xl transition-colors ${
        scrolled ? "border-line bg-bg/70" : "border-transparent bg-bg/40"
      }`}
    >
      <div className="container-px">
        <nav className="flex h-[74px] items-center justify-between">
          <Logo showBeta />

          <div className="hidden items-center gap-8 md:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-[15px] font-medium text-muted transition-colors hover:text-ink"
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <a href="#" className="btn btn-ghost">
              Log In
            </a>
            <a href="#pricing" className="btn btn-primary">
              Start Free Trial
            </a>
          </div>

          <button
            className="text-ink md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label="menu"
          >
            {open ? <X /> : <Menu />}
          </button>
        </nav>
      </div>

      {open && (
        <div className="border-t border-line bg-bg2 px-6 py-5 md:hidden">
          <div className="flex flex-col gap-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-muted hover:text-ink"
              >
                {l.label}
              </a>
            ))}
            <a href="#pricing" className="btn btn-primary mt-2">
              Start Free Trial
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
