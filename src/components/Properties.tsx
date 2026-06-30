"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Bed, Bath, Car, Maximize } from "lucide-react";
import RevealOnScroll from "./RevealOnScroll";
import SectionHeader from "./SectionHeader";

const properties = [
  {
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    badge: "Premium",
    price: "$4,850,000",
    address: "42 Riverside Boulevard",
    suburb: "Toorak, VIC 3142",
    beds: 5,
    baths: 4,
    cars: 3,
    area: "680m²",
    agent: {
      name: "James Whitfield",
      phone: "0412 345 678",
      image:
        "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&q=80",
    },
  },
  {
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
    badge: "Exclusive",
    price: "$7,200,000",
    address: "Penthouse 1, The Residences",
    suburb: "South Yarra, VIC 3141",
    beds: 4,
    baths: 3,
    cars: 2,
    area: "420m²",
    agent: {
      name: "Sarah Chen",
      phone: "0423 456 789",
      image:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&q=80",
    },
  },
  {
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    badge: "Auction",
    price: "$3,100,000 - $3,400,000",
    address: "17 Canterbury Road",
    suburb: "Hawthorn, VIC 3122",
    beds: 4,
    baths: 3,
    cars: 2,
    area: "550m²",
    agent: {
      name: "Marcus Rivera",
      phone: "0434 567 890",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
    },
  },
];

const tabs = ["For Sale", "For Lease", "Recently Sold"];

export default function Properties() {
  const [activeTab, setActiveTab] = useState("For Sale");

  return (
    <section id="properties" className="py-32 bg-dark">
      <div className="max-w-[1280px] mx-auto px-8">
        <SectionHeader
          tag="Our Collection"
          title="Featured"
          titleAccent="Properties"
          description="Hand-selected residences representing the finest in Melbourne living."
        />

        <RevealOnScroll>
          <div className="flex justify-center border-b border-white/[0.06] mb-12">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`text-[0.8rem] font-medium tracking-[0.1em] uppercase px-8 py-4 relative cursor-pointer transition-colors ${
                  activeTab === tab
                    ? "text-gold"
                    : "text-warm-gray-dark hover:text-white"
                }`}
              >
                {tab}
                {activeTab === tab && (
                  <span className="absolute bottom-[-1px] left-0 w-full h-0.5 bg-gold" />
                )}
              </button>
            ))}
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {properties.map((prop, i) => (
            <RevealOnScroll key={prop.address} delay={i * 0.1}>
              <article className="bg-dark-2 border border-white/[0.04] overflow-hidden group hover:-translate-y-1 hover:border-gold/20 transition-all duration-400">
                <div className="relative h-[280px] overflow-hidden">
                  <Image
                    src={prop.image}
                    alt={prop.address}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-600"
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  />
                  <span className="absolute top-4 left-4 bg-gold text-dark text-[0.65rem] font-semibold tracking-[0.12em] uppercase px-3.5 py-1.5">
                    {prop.badge}
                  </span>
                  <span className="absolute bottom-4 left-4 font-display text-xl font-semibold text-white drop-shadow-lg">
                    {prop.price}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-lg font-medium mb-1">
                    {prop.address}
                  </h3>
                  <p className="text-sm text-warm-gray-dark mb-5">
                    {prop.suburb}
                  </p>
                  <div className="flex gap-5 pb-5 border-b border-white/[0.06] mb-5">
                    <span className="flex items-center gap-1.5 text-[0.8rem] text-warm-gray">
                      <Bed size={16} className="text-gold" /> {prop.beds} Bed
                    </span>
                    <span className="flex items-center gap-1.5 text-[0.8rem] text-warm-gray">
                      <Bath size={16} className="text-gold" /> {prop.baths} Bath
                    </span>
                    <span className="flex items-center gap-1.5 text-[0.8rem] text-warm-gray">
                      <Car size={16} className="text-gold" /> {prop.cars} Car
                    </span>
                    <span className="flex items-center gap-1.5 text-[0.8rem] text-warm-gray">
                      <Maximize size={16} className="text-gold" /> {prop.area}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Image
                      src={prop.agent.image}
                      alt={prop.agent.name}
                      width={36}
                      height={36}
                      className="rounded-full object-cover"
                    />
                    <div>
                      <strong className="block text-sm font-medium">
                        {prop.agent.name}
                      </strong>
                      <span className="text-xs text-warm-gray-dark">
                        {prop.agent.phone}
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            </RevealOnScroll>
          ))}
        </div>

        <RevealOnScroll className="text-center mt-12">
          <Link
            href="#"
            className="inline-flex items-center justify-center text-[0.8rem] font-medium tracking-[0.12em] uppercase px-10 py-4 bg-gold text-dark hover:bg-gold-light hover:shadow-[0_8px_30px_rgba(201,169,110,0.25)] hover:-translate-y-px transition-all duration-350"
          >
            View All Properties
          </Link>
        </RevealOnScroll>
      </div>
    </section>
  );
}
