import Link from "next/link";

const quickLinks = [
  "Properties for Sale",
  "Properties for Rent",
  "Recently Sold",
  "Market Appraisal",
];

const serviceLinks = [
  "Residential Sales",
  "Luxury Leasing",
  "Property Management",
  "Off-Market Access",
];

const areas = ["Toorak", "South Yarra", "Hawthorn", "Brighton"];

const socials = [
  {
    label: "Instagram",
    svg: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    svg: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    svg: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="pt-20 bg-dark border-t border-white/[0.04]">
      <div className="max-w-[1280px] mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] gap-12 pb-16">
          {/* Brand */}
          <div>
            <Link href="#" className="flex items-center gap-3 mb-5">
              <span className="flex items-center justify-center w-[42px] h-[42px] border-[1.5px] border-gold font-display text-xl text-gold font-semibold">
                P
              </span>
              <span className="font-display text-lg font-medium tracking-wide">
                Prestige <span className="text-gold italic">&</span> Co.
              </span>
            </Link>
            <p className="text-sm font-light text-warm-gray-dark leading-relaxed mb-6">
              Melbourne&apos;s premier boutique real estate agency, specialising
              in premium property across the city&apos;s most sought-after
              suburbs.
            </p>
            <div className="flex gap-4">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href="#"
                  aria-label={social.label}
                  className="flex items-center justify-center w-10 h-10 border border-white/10 text-warm-gray hover:border-gold hover:text-gold transition-all"
                >
                  {social.svg}
                </a>
              ))}
            </div>
          </div>

          {/* Columns */}
          {[
            { title: "Quick Links", items: quickLinks },
            { title: "Services", items: serviceLinks },
            { title: "Areas We Cover", items: areas },
          ].map((col) => (
            <div key={col.title}>
              <h5 className="font-display text-base font-medium mb-6">
                {col.title}
              </h5>
              <ul className="space-y-3">
                {col.items.map((item) => (
                  <li key={item}>
                    <Link
                      href="#"
                      className="text-sm text-warm-gray-dark hover:text-gold transition-colors"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between py-6 border-t border-white/[0.06] gap-4">
          <p className="text-[0.8rem] text-warm-gray-dark">
            &copy; 2025 Prestige & Co. Real Estate. All rights reserved.
          </p>
          <div className="flex gap-8">
            <Link
              href="#"
              className="text-[0.8rem] text-warm-gray-dark hover:text-gold transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="#"
              className="text-[0.8rem] text-warm-gray-dark hover:text-gold transition-colors"
            >
              Terms of Use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
