"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const links = [
  { label: "Properties", href: "#properties" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Team", href: "#team" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => {
    setMenuOpen(false);
    document.body.style.overflow = "";
  };

  const toggleMenu = () => {
    setMenuOpen((prev) => {
      document.body.style.overflow = prev ? "" : "hidden";
      return !prev;
    });
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-400 ${
          scrolled
            ? "bg-dark/92 backdrop-blur-xl py-3 border-b border-gold/10"
            : "py-5"
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-8 flex items-center justify-between">
          {/* Logo */}
          <Link href="#" className="flex items-center gap-3">
            <span className="flex items-center justify-center w-[42px] h-[42px] border-[1.5px] border-gold font-display text-xl text-gold font-semibold">
              P
            </span>
            <span className="font-display text-lg font-medium tracking-wide">
              Prestige <span className="text-gold italic">&</span> Co.
            </span>
          </Link>

          {/* Desktop links */}
          <ul className="hidden lg:flex items-center gap-10">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-[0.85rem] font-normal tracking-[0.08em] uppercase text-warm-gray hover:text-white relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-gold after:transition-[width] after:duration-300 hover:after:w-full"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Actions */}
          <div className="flex items-center gap-6">
            <Link
              href="#contact"
              className="hidden lg:inline-block text-[0.8rem] font-medium tracking-[0.1em] uppercase text-gold border border-gold px-6 py-2.5 hover:bg-gold hover:text-dark transition-all duration-300"
            >
              Book Appraisal
            </Link>
            <button
              className="lg:hidden flex flex-col gap-[5px] p-1"
              onClick={toggleMenu}
              aria-label="Toggle menu"
            >
              <span
                className={`block w-6 h-[1.5px] bg-white transition-all duration-300 ${
                  menuOpen ? "rotate-45 translate-y-[6.5px]" : ""
                }`}
              />
              <span
                className={`block w-6 h-[1.5px] bg-white transition-all duration-300 ${
                  menuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block w-6 h-[1.5px] bg-white transition-all duration-300 ${
                  menuOpen ? "-rotate-45 -translate-y-[6.5px]" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-[999] bg-dark flex flex-col items-center justify-center gap-8 transition-all duration-500 ${
          menuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <ul className="text-center space-y-6">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={closeMenu}
                className="font-display text-3xl text-white hover:text-gold transition-colors"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href="#contact"
          onClick={closeMenu}
          className="text-[0.85rem] font-medium tracking-[0.12em] uppercase text-gold border border-gold px-8 py-3"
        >
          Book Appraisal
        </Link>
      </div>
    </>
  );
}
