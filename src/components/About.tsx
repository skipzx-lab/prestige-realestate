import Image from "next/image";
import RevealOnScroll from "./RevealOnScroll";

const values = [
  {
    num: "01",
    title: "Integrity First",
    desc: "Transparent dealings, honest counsel, and relationships built on trust.",
  },
  {
    num: "02",
    title: "Market Mastery",
    desc: "Unparalleled insight into Melbourne's premium property landscape.",
  },
  {
    num: "03",
    title: "White-Glove Service",
    desc: "Every client receives a bespoke experience from first enquiry to settlement.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-32 bg-dark-2">
      <div className="max-w-[1280px] mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        {/* Image */}
        <RevealOnScroll>
          <div className="relative h-[500px] lg:h-[600px]">
            <Image
              src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80"
              alt="Luxury interior"
              fill
              className="object-cover relative z-[1]"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute top-8 left-8 right-[-2rem] bottom-[-2rem] border border-gold/20 z-0" />
          </div>
        </RevealOnScroll>

        {/* Content */}
        <div>
          <RevealOnScroll>
            <span className="block text-[0.75rem] font-medium tracking-[0.2em] uppercase text-gold mb-4">
              Our Story
            </span>
          </RevealOnScroll>
          <RevealOnScroll>
            <h2 className="font-display text-[clamp(2rem,4vw,3.2rem)] font-normal leading-tight mb-6">
              Two Decades of <em className="italic text-gold">Excellence</em>
            </h2>
          </RevealOnScroll>
          <RevealOnScroll>
            <p className="text-[0.95rem] font-light text-warm-gray leading-relaxed mb-5">
              Founded in 2005, Prestige & Co. has redefined the standard of real
              estate service across Melbourne&apos;s most coveted suburbs. We
              don&apos;t simply list properties &mdash; we curate experiences,
              craft narratives, and deliver outcomes that exceed expectations.
            </p>
          </RevealOnScroll>
          <RevealOnScroll>
            <p className="text-[0.95rem] font-light text-warm-gray leading-relaxed mb-8">
              Our team of specialists brings an unrivalled depth of local
              knowledge, market intelligence, and a commitment to discretion
              that our clients trust implicitly.
            </p>
          </RevealOnScroll>

          <RevealOnScroll>
            <div className="space-y-0">
              {values.map((v) => (
                <div
                  key={v.num}
                  className="flex gap-5 py-5 border-b border-white/[0.06] last:border-b-0"
                >
                  <span className="font-display text-2xl text-gold font-normal shrink-0">
                    {v.num}
                  </span>
                  <div>
                    <strong className="block text-[0.95rem] font-semibold mb-1">
                      {v.title}
                    </strong>
                    <p className="text-sm text-warm-gray-dark leading-snug">
                      {v.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
