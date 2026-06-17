import Logo from "./Logo";

const cols = [
  { h: "Platform", links: ["Modules", "Tools", "Security", "Pricing"] },
  { h: "Company", links: ["About", "Contact", "Support", "Refer & Earn"] },
  { h: "Legal", links: ["Privacy Policy", "Terms of Service", "Data Protection"] },
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-bg2/60 pb-8 pt-16">
      <div className="container-px">
        <div className="mb-12 grid grid-cols-[1.6fr_1fr_1fr_1fr] gap-10 max-[760px]:grid-cols-2 max-[480px]:grid-cols-1">
          <div>
            <Logo />
            <p className="mt-3.5 max-w-[300px] text-sm text-muted">
              The all-in-one operating system built for E-Sevai &amp; Common Service
              Centers across India. Digital services, simplified.
            </p>
          </div>
          {cols.map((c) => (
            <div key={c.h}>
              <h5 className="mb-4 font-sora text-sm font-semibold">{c.h}</h5>
              {c.links.map((l) => (
                <a
                  key={l}
                  href="#"
                  className="mb-2.5 block text-sm text-muted transition-colors hover:text-cyan"
                >
                  {l}
                </a>
              ))}
            </div>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-7 text-[13.5px] text-muted2">
          <span>© 2026 E-Sevai Pro. All rights reserved.</span>
          <span>🔒 Enterprise Security Enabled · TLS 1.3 Certified</span>
        </div>
      </div>
    </footer>
  );
}
