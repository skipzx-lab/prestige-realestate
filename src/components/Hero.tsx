"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import SearchBar from "./SearchBar";

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] as const },
});

export default function Hero() {
  return (
    <header className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Video background */}
      <div className="absolute inset-0 z-0 bg-dark">
        <video
          className="w-full h-full object-cover"
          poster="/videos/hero-poster.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        >
          {/* Lighter 1080p source for phones, full 4K for larger screens */}
          <source
            src="/videos/hero-mobile.mp4"
            type="video/mp4"
            media="(max-width: 768px)"
          />
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-dark/50 via-dark/30 via-70% to-dark/95" />
      </div>

      {/* Content */}
      <div className="relative z-[2] text-center px-8 -mt-16">
        <motion.div
          {...fadeUp(0.3)}
          className="inline-block text-[0.75rem] font-medium tracking-[0.25em] uppercase text-gold border border-gold/30 px-6 py-2 mb-8"
        >
          Est. 2005 &mdash; Melbourne
        </motion.div>

        <h1 className="font-display font-normal leading-[1.05] tracking-tight mb-6">
          <motion.span
            {...fadeUp(0.45)}
            className="block text-[clamp(3.5rem,10vw,8rem)]"
          >
            Defining
          </motion.span>
          <motion.span
            {...fadeUp(0.6)}
            className="block text-[clamp(3.5rem,10vw,8rem)] italic text-gold"
          >
            Luxury
          </motion.span>
          <motion.span
            {...fadeUp(0.75)}
            className="block text-[clamp(3.5rem,10vw,8rem)]"
          >
            Living
          </motion.span>
        </h1>

        <motion.p
          {...fadeUp(0.9)}
          className="text-lg font-light text-warm-gray max-w-[520px] mx-auto mb-10 leading-relaxed"
        >
          Melbourne&apos;s most prestigious address in premium property sales,
          leasing &amp; management.
        </motion.p>

        <motion.div
          {...fadeUp(1.05)}
          className="flex gap-4 justify-center flex-wrap"
        >
          <Link
            href="#properties"
            className="inline-flex items-center justify-center text-[0.8rem] font-medium tracking-[0.12em] uppercase px-10 py-4 bg-gold text-dark hover:bg-gold-light hover:shadow-[0_8px_30px_rgba(201,169,110,0.25)] hover:-translate-y-px transition-all duration-350"
          >
            View Collection
          </Link>
          <Link
            href="#about"
            className="inline-flex items-center justify-center text-[0.8rem] font-medium tracking-[0.12em] uppercase px-10 py-4 border border-white/20 text-white hover:border-gold hover:text-gold transition-all duration-350"
          >
            Our Story
          </Link>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-40 left-1/2 -translate-x-1/2 z-[2] flex-col items-center gap-3 hidden md:flex">
        <span className="text-[0.7rem] tracking-[0.2em] uppercase text-warm-gray">
          Scroll
        </span>
        <div className="w-px h-[60px] bg-dark-4 relative overflow-hidden">
          <div className="absolute w-full h-full bg-gold animate-scroll-line" />
        </div>
      </div>

      {/* Search bar */}
      <SearchBar />
    </header>
  );
}
