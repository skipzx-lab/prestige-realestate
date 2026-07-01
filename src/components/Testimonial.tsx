import { Star } from "lucide-react";
import RevealOnScroll from "./RevealOnScroll";

export default function Testimonial() {
  return (
    <section className="py-24 bg-dark">
      <div className="max-w-[1280px] mx-auto px-8">
        <RevealOnScroll>
          <div className="max-w-[800px] mx-auto text-center p-12 border border-gold/15 relative">
            {/* Quote mark */}
            <svg
              className="mx-auto mb-6 text-gold opacity-15"
              width="48"
              height="48"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>

            <blockquote className="font-display text-[1.35rem] font-normal italic leading-relaxed text-off-white mb-8">
              &ldquo;Prestige & Co. didn&apos;t just sell our home &mdash; they
              orchestrated the entire process with a level of sophistication and
              care we&apos;ve never experienced. The result exceeded our highest
              expectations by over $600,000.&rdquo;
            </blockquote>

            <div className="flex items-center justify-center gap-8">
              <div>
                <strong className="block text-[0.95rem] font-medium">
                  Victoria & Robert Ashworth
                </strong>
                <span className="text-[0.8rem] text-warm-gray-dark">
                  Vendors, Toorak
                </span>
              </div>
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    fill="#c9a96e"
                    stroke="none"
                  />
                ))}
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
