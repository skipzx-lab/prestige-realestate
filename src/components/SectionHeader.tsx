import RevealOnScroll from "./RevealOnScroll";

interface Props {
  tag: string;
  title: string;
  titleAccent: string;
  description?: string;
}

export default function SectionHeader({
  tag,
  title,
  titleAccent,
  description,
}: Props) {
  return (
    <div className="text-center mb-16">
      <RevealOnScroll>
        <span className="inline-block text-[0.75rem] font-medium tracking-[0.2em] uppercase text-gold mb-4">
          {tag}
        </span>
      </RevealOnScroll>
      <RevealOnScroll>
        <h2 className="font-display text-[clamp(2rem,4vw,3.2rem)] font-normal leading-tight mb-4">
          {title} <em className="italic text-gold">{titleAccent}</em>
        </h2>
      </RevealOnScroll>
      {description && (
        <RevealOnScroll>
          <p className="text-base font-light text-warm-gray max-w-[500px] mx-auto">
            {description}
          </p>
        </RevealOnScroll>
      )}
    </div>
  );
}
