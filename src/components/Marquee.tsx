const items = [
  "Premium Sales",
  "Luxury Leasing",
  "Property Management",
  "Prestige Auctions",
  "Off-Market Deals",
];

function MarqueeContent() {
  return (
    <>
      {items.map((item) => (
        <span key={item} className="flex items-center gap-12">
          <span className="font-display text-lg font-normal tracking-wide text-warm-gray-dark">
            {item}
          </span>
          <span className="w-1 h-1 rounded-full bg-gold" />
        </span>
      ))}
    </>
  );
}

export default function Marquee() {
  return (
    <div className="py-5 bg-dark-2 border-y border-white/[0.04] overflow-hidden">
      <div className="flex overflow-hidden">
        <div className="flex items-center gap-12 animate-marquee whitespace-nowrap">
          <MarqueeContent />
          <MarqueeContent />
        </div>
      </div>
    </div>
  );
}
