import Image from "next/image";
import Link from "next/link";
import { Home, Briefcase, Shield, Layers } from "lucide-react";
import RevealOnScroll from "./RevealOnScroll";
import SectionHeader from "./SectionHeader";

const services = [
  {
    icon: Home,
    title: "Property Sales",
    description:
      "Strategic marketing and negotiation expertise to achieve exceptional results for your most valuable asset.",
    image:
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&q=80",
  },
  {
    icon: Briefcase,
    title: "Luxury Leasing",
    description:
      "Connecting discerning tenants with Melbourne's finest rental properties, managed with white-glove service.",
    image:
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=600&q=80",
  },
  {
    icon: Shield,
    title: "Property Management",
    description:
      "Comprehensive asset management that protects your investment and maximises your returns year on year.",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80",
  },
  {
    icon: Layers,
    title: "Off-Market Access",
    description:
      "Exclusive access to properties before they hit the public market, reserved for our qualified buyer network.",
    image:
      "https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=600&q=80",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-32 bg-dark">
      <div className="max-w-[1280px] mx-auto px-8">
        <SectionHeader
          tag="What We Do"
          title="How Can We"
          titleAccent="Help?"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {services.map((svc, i) => (
            <RevealOnScroll key={svc.title} delay={i * 0.1}>
              <div className="bg-dark-2 border border-white/[0.04] overflow-hidden group hover:border-gold/20 hover:-translate-y-1 transition-all duration-400">
                <div className="h-[200px] overflow-hidden">
                  <Image
                    src={svc.image}
                    alt={svc.title}
                    width={600}
                    height={400}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-600"
                  />
                </div>
                <div className="p-7">
                  <svc.icon
                    size={32}
                    strokeWidth={1.5}
                    className="text-gold mb-4"
                  />
                  <h3 className="font-display text-xl font-medium mb-3">
                    {svc.title}
                  </h3>
                  <p className="text-sm font-light text-warm-gray leading-relaxed mb-5">
                    {svc.description}
                  </p>
                  <Link
                    href="#"
                    className="inline-flex items-center gap-2 text-[0.8rem] font-medium tracking-[0.08em] uppercase text-gold group/link"
                  >
                    Learn more{" "}
                    <span className="group-hover/link:translate-x-1 transition-transform">
                      &rarr;
                    </span>
                  </Link>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
