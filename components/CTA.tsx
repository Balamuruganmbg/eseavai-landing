import Reveal from "./Reveal";

export default function CTA() {
  return (
    <section className="pb-[104px]">
      <div className="container-px">
        <Reveal>
          <div className="relative overflow-hidden rounded-[30px] border border-line bg-gradient-to-br from-[#15213f] to-[#0a1326] px-10 py-[72px] text-center">
            <div className="absolute -top-52 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-brand opacity-25 blur-[110px]" />
            <h2 className="relative z-[2] mb-3.5 font-sora text-[clamp(30px,4vw,46px)] font-extrabold">
              Digital services, <span className="grad-text">simplified</span>
            </h2>
            <p className="relative z-[2] mx-auto mb-[30px] max-w-[540px] text-[17px] text-muted">
              Join the E-Sevai centers running smarter with one secure, all-in-one platform.
            </p>
            <div className="relative z-[2] mb-4 flex flex-wrap justify-center gap-3.5">
              <a href="#" className="btn btn-primary">
                Start free trial →
              </a>
              <a href="#" className="btn btn-ghost">
                Log In Securely
              </a>
            </div>
            <div className="relative z-[2] flex flex-wrap justify-center gap-4 text-[13.5px] text-muted2">
              <span>✓ No credit card</span>
              <span>✓ Setup in 5 minutes</span>
              <span>✓ Cancel anytime</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
