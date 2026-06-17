import Reveal from "./Reveal";

export default function SectionHeader({
  eyebrow,
  title,
  sub,
}: {
  eyebrow: string;
  title: React.ReactNode;
  sub: string;
}) {
  return (
    <Reveal className="mx-auto mb-14 max-w-[720px] text-center">
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="mb-3.5 mt-4 font-sora text-[clamp(30px,4vw,48px)] font-extrabold">
        {title}
      </h2>
      <p className="text-[17px] text-muted">{sub}</p>
    </Reveal>
  );
}
