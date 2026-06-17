"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";

export default function Background() {
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], [0, 260]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 420]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, 160]);

  const [pos, setPos] = useState({ x: -500, y: -500 });
  useEffect(() => {
    const move = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <>
      {/* scroll progress bar */}
      <motion.div
        style={{ scaleX: scrollYProgress }}
        className="fixed left-0 top-0 z-[200] h-[3px] w-full origin-left bg-gradient-to-r from-cyan via-brand to-violet shadow-[0_0_12px_rgba(34,211,238,0.6)]"
      />

      {/* cursor spotlight */}
      <div
        className="pointer-events-none fixed z-0 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          left: pos.x,
          top: pos.y,
          background:
            "radial-gradient(circle, rgba(59,130,246,0.10), transparent 60%)",
        }}
      />

      {/* parallax orbs */}
      <div className="fixed inset-0 -z-20 overflow-hidden">
        <motion.div
          style={{ y: y1 }}
          className="absolute -left-32 -top-40 h-[620px] w-[620px] rounded-full bg-[#1d4ed8] opacity-45 blur-[110px]"
        />
        <motion.div
          style={{ y: y2 }}
          className="absolute -right-40 top-[34%] h-[520px] w-[520px] rounded-full bg-[#0e7490] opacity-45 blur-[110px]"
        />
        <motion.div
          style={{ y: y3 }}
          className="absolute left-[18%] top-[128%] h-[560px] w-[560px] rounded-full bg-[#6d28d9] opacity-45 blur-[110px]"
        />
      </div>

      {/* grid overlay */}
      <div
        className="fixed inset-0 -z-10"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.025) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.025) 1px,transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse 80% 60% at 50% 0%,#000 30%,transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 60% at 50% 0%,#000 30%,transparent 75%)",
        }}
      />
    </>
  );
}
