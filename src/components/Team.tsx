import Image from "next/image";
import RevealOnScroll from "./RevealOnScroll";
import SectionHeader from "./SectionHeader";

const team = [
  {
    name: "James Whitfield",
    role: "Principal & Director",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=500&q=80",
  },
  {
    name: "Sarah Chen",
    role: "Senior Sales Consultant",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&q=80",
  },
  {
    name: "Marcus Rivera",
    role: "Sales & Auctions",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&q=80",
  },
  {
    name: "Olivia Park",
    role: "Property Management",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=500&q=80",
  },
];

export default function Team() {
  return (
    <section id="team" className="py-32 bg-dark">
      <div className="max-w-[1280px] mx-auto px-8">
        <SectionHeader
          tag="Our People"
          title="Meet the"
          titleAccent="Team"
          description="Industry leaders driven by passion, precision, and results."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-8">
          {team.map((member, i) => (
            <RevealOnScroll key={member.name} delay={i * 0.1}>
              <div className="group">
                <div className="relative h-[380px] overflow-hidden mb-5">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-600"
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-dark/70 opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-center justify-center gap-6">
                    <a
                      href="#"
                      className="text-xs font-medium tracking-[0.1em] uppercase text-white border border-white/30 px-4 py-2 hover:border-gold hover:text-gold transition-all"
                    >
                      LinkedIn
                    </a>
                    <a
                      href="#"
                      className="text-xs font-medium tracking-[0.1em] uppercase text-white border border-white/30 px-4 py-2 hover:border-gold hover:text-gold transition-all"
                    >
                      Email
                    </a>
                  </div>
                </div>
                <h4 className="font-display text-lg font-medium mb-1">
                  {member.name}
                </h4>
                <span className="text-[0.8rem] text-gold tracking-wide">
                  {member.role}
                </span>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
