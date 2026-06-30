"use client";

import { useRef, useEffect, useState } from "react";
import { useInView } from "framer-motion";
import RevealOnScroll from "./RevealOnScroll";

interface AnimatedNumberProps {
  target: number;
  decimals?: number;
  suffix: string;
}

function AnimatedNumber({ target, decimals = 0, suffix }: AnimatedNumberProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 2000;
    const start = performance.now();

    const animate = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(target * eased);
      if (progress < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }, [inView, target]);

  const display = decimals > 0 ? value.toFixed(decimals) : Math.floor(value).toLocaleString();

  return (
    <span ref={ref}>
      <span className="font-display text-[3.5rem] font-normal text-gold leading-none">
        {display}
      </span>
      <span className="font-display text-2xl text-gold align-super">
        {suffix}
      </span>
    </span>
  );
}

const stats = [
  { target: 2.8, decimals: 1, suffix: "B+", label: "Total Sales Volume" },
  { target: 1200, suffix: "+", label: "Properties Sold" },
  { target: 20, suffix: "+", label: "Years of Excellence" },
  { target: 98, suffix: "%", label: "Client Satisfaction" },
];

export default function Stats() {
  return (
    <section className="py-20 bg-dark-2 border-y border-white/[0.04]">
      <div className="max-w-[1280px] mx-auto px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {stats.map((stat, i) => (
            <RevealOnScroll key={stat.label} delay={i * 0.1}>
              <div className="p-4">
                <AnimatedNumber
                  target={stat.target}
                  decimals={stat.decimals}
                  suffix={stat.suffix}
                />
                <span className="block mt-2 text-[0.8rem] font-normal tracking-[0.1em] uppercase text-warm-gray-dark">
                  {stat.label}
                </span>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
