import Link from "next/link";
import RevealOnScroll from "./RevealOnScroll";

export default function CTASection() {
  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background video */}
      <div className="absolute inset-0">
        <video
          className="w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
        >
          <source
            src="https://cdn.coverr.co/videos/coverr-luxury-apartment-interior-5765/1080p.mp4"
            type="video/mp4"
          />
        </video>
        <div className="absolute inset-0 bg-dark/80" />
      </div>

      <div className="max-w-[1280px] mx-auto px-8 relative z-[2]">
        <RevealOnScroll className="text-center max-w-[700px] mx-auto">
          <h2 className="font-display text-[clamp(2rem,4vw,3rem)] font-normal leading-snug mb-5">
            Ready to Experience the{" "}
            <em className="italic text-gold">Prestige</em> Difference?
          </h2>
          <p className="text-base font-light text-warm-gray leading-relaxed mb-10">
            Whether you&apos;re buying, selling, or investing, our team is ready
            to deliver an unparalleled real estate experience.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              href="#contact"
              className="inline-flex items-center justify-center text-[0.85rem] font-medium tracking-[0.12em] uppercase px-12 py-4.5 bg-gold text-dark hover:bg-gold-light hover:shadow-[0_8px_30px_rgba(201,169,110,0.25)] hover:-translate-y-px transition-all duration-350"
            >
              Book a Consultation
            </Link>
            <Link
              href="tel:+61398765432"
              className="inline-flex items-center justify-center text-[0.85rem] font-medium tracking-[0.12em] uppercase px-12 py-4.5 border border-white/20 text-white hover:border-gold hover:text-gold transition-all duration-350"
            >
              Call (03) 9876 5432
            </Link>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
