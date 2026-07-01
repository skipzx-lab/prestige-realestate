"use client";

import { useState } from "react";
import { MapPin, Phone, Mail } from "lucide-react";
import RevealOnScroll from "./RevealOnScroll";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 2500);
  };

  return (
    <section id="contact" className="py-32 bg-dark-2">
      <div className="max-w-[1280px] mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
        {/* Info */}
        <div>
          <RevealOnScroll>
            <span className="block text-[0.75rem] font-medium tracking-[0.2em] uppercase text-gold mb-4">
              Get in Touch
            </span>
          </RevealOnScroll>
          <RevealOnScroll>
            <h2 className="font-display text-[clamp(2rem,4vw,3.2rem)] font-normal leading-tight mb-4">
              Let&apos;s Start a{" "}
              <em className="italic text-gold">Conversation</em>
            </h2>
          </RevealOnScroll>
          <RevealOnScroll>
            <p className="text-[0.95rem] font-light text-warm-gray leading-relaxed mb-10">
              We&apos;d love to discuss how we can help you achieve your
              property goals.
            </p>
          </RevealOnScroll>

          <RevealOnScroll>
            <div className="space-y-6">
              <div className="flex gap-4 items-start">
                <MapPin size={20} className="text-gold shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-sm font-semibold mb-0.5">
                    Office
                  </strong>
                  <span className="text-sm text-warm-gray leading-relaxed">
                    Level 12, 500 Collins Street
                    <br />
                    Melbourne VIC 3000
                  </span>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <Phone size={20} className="text-gold shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-sm font-semibold mb-0.5">
                    Phone
                  </strong>
                  <span className="text-sm text-warm-gray">
                    (03) 9876 5432
                  </span>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <Mail size={20} className="text-gold shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-sm font-semibold mb-0.5">
                    Email
                  </strong>
                  <span className="text-sm text-warm-gray">
                    hello@prestigeandco.com.au
                  </span>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>

        {/* Form */}
        <RevealOnScroll>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-[0.7rem] font-medium tracking-[0.1em] uppercase text-warm-gray-dark mb-2">
                  First Name
                </label>
                <input
                  type="text"
                  placeholder="John"
                  className="w-full bg-white/[0.03] border border-white/[0.08] text-white text-sm px-4 py-3.5 outline-none focus:border-gold transition-colors placeholder:text-warm-gray-dark"
                />
              </div>
              <div>
                <label className="block text-[0.7rem] font-medium tracking-[0.1em] uppercase text-warm-gray-dark mb-2">
                  Last Name
                </label>
                <input
                  type="text"
                  placeholder="Smith"
                  className="w-full bg-white/[0.03] border border-white/[0.08] text-white text-sm px-4 py-3.5 outline-none focus:border-gold transition-colors placeholder:text-warm-gray-dark"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-[0.7rem] font-medium tracking-[0.1em] uppercase text-warm-gray-dark mb-2">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="john@example.com"
                  className="w-full bg-white/[0.03] border border-white/[0.08] text-white text-sm px-4 py-3.5 outline-none focus:border-gold transition-colors placeholder:text-warm-gray-dark"
                />
              </div>
              <div>
                <label className="block text-[0.7rem] font-medium tracking-[0.1em] uppercase text-warm-gray-dark mb-2">
                  Phone
                </label>
                <input
                  type="tel"
                  placeholder="0412 345 678"
                  className="w-full bg-white/[0.03] border border-white/[0.08] text-white text-sm px-4 py-3.5 outline-none focus:border-gold transition-colors placeholder:text-warm-gray-dark"
                />
              </div>
            </div>
            <div>
              <label className="block text-[0.7rem] font-medium tracking-[0.1em] uppercase text-warm-gray-dark mb-2">
                I&apos;m interested in...
              </label>
              <select className="w-full bg-white/[0.03] border border-white/[0.08] text-white text-sm px-4 py-3.5 outline-none focus:border-gold transition-colors appearance-none bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2212%22%20height%3D%228%22%20viewBox%3D%220%200%2012%208%22%20fill%3D%22none%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cpath%20d%3D%22M1%201L6%206L11%201%22%20stroke%3D%22%239a9590%22%20stroke-width%3D%221.5%22/%3E%3C/svg%3E')] bg-no-repeat bg-[right_1rem_center]">
                <option>Selling my property</option>
                <option>Buying a property</option>
                <option>Property management</option>
                <option>Rental enquiry</option>
                <option>General enquiry</option>
              </select>
            </div>
            <div>
              <label className="block text-[0.7rem] font-medium tracking-[0.1em] uppercase text-warm-gray-dark mb-2">
                Message
              </label>
              <textarea
                rows={4}
                placeholder="Tell us about your property goals..."
                className="w-full bg-white/[0.03] border border-white/[0.08] text-white text-sm px-4 py-3.5 outline-none focus:border-gold transition-colors placeholder:text-warm-gray-dark resize-none"
              />
            </div>
            <button
              type="submit"
              className={`w-full text-[0.8rem] font-medium tracking-[0.12em] uppercase py-4 transition-all duration-350 cursor-pointer ${
                submitted
                  ? "bg-emerald-700 text-white"
                  : "bg-gold text-dark hover:bg-gold-light hover:shadow-[0_8px_30px_rgba(201,169,110,0.25)]"
              }`}
            >
              {submitted ? "Sent Successfully!" : "Send Enquiry"}
            </button>
          </form>
        </RevealOnScroll>
      </div>
    </section>
  );
}
