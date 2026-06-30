"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";

const tabs = ["Buy", "Rent", "Sold"];

export default function SearchBar() {
  const [activeTab, setActiveTab] = useState("Buy");

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 1.2, ease: [0.16, 1, 0.3, 1] }}
      className="absolute bottom-0 left-1/2 -translate-x-1/2 z-[3] w-full max-w-[1100px] px-8"
    >
      <div className="bg-dark-2/85 backdrop-blur-[30px] border border-gold/15 border-b-0">
        {/* Tabs */}
        <div className="flex border-b border-white/[0.06]">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-4 text-[0.8rem] font-medium tracking-[0.12em] uppercase cursor-pointer relative transition-colors ${
                activeTab === tab ? "text-gold" : "text-warm-gray-dark hover:text-white"
              }`}
            >
              {tab}
              {activeTab === tab && (
                <span className="absolute bottom-[-1px] left-0 w-full h-0.5 bg-gold" />
              )}
            </button>
          ))}
        </div>

        {/* Fields */}
        <div className="flex items-end p-5 gap-4 flex-wrap lg:flex-nowrap">
          <div className="flex-1 min-w-[180px]">
            <label className="block text-[0.7rem] font-medium tracking-[0.1em] uppercase text-warm-gray-dark mb-1.5">
              Location
            </label>
            <input
              type="text"
              placeholder="Suburb or postcode"
              className="w-full bg-white/[0.04] border border-white/[0.08] text-white text-sm px-3.5 py-2.5 outline-none focus:border-gold transition-colors placeholder:text-warm-gray-dark"
            />
          </div>
          <div className="flex-1 min-w-[150px]">
            <label className="block text-[0.7rem] font-medium tracking-[0.1em] uppercase text-warm-gray-dark mb-1.5">
              Property Type
            </label>
            <select className="w-full bg-white/[0.04] border border-white/[0.08] text-white text-sm px-3.5 py-2.5 outline-none focus:border-gold transition-colors appearance-none bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2212%22%20height%3D%228%22%20viewBox%3D%220%200%2012%208%22%20fill%3D%22none%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cpath%20d%3D%22M1%201L6%206L11%201%22%20stroke%3D%22%239a9590%22%20stroke-width%3D%221.5%22/%3E%3C/svg%3E')] bg-no-repeat bg-[right_0.9rem_center] pr-10">
              <option>All Types</option>
              <option>House</option>
              <option>Apartment</option>
              <option>Penthouse</option>
              <option>Townhouse</option>
            </select>
          </div>
          <div className="flex-1 min-w-[150px]">
            <label className="block text-[0.7rem] font-medium tracking-[0.1em] uppercase text-warm-gray-dark mb-1.5">
              Price Range
            </label>
            <select className="w-full bg-white/[0.04] border border-white/[0.08] text-white text-sm px-3.5 py-2.5 outline-none focus:border-gold transition-colors appearance-none bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2212%22%20height%3D%228%22%20viewBox%3D%220%200%2012%208%22%20fill%3D%22none%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cpath%20d%3D%22M1%201L6%206L11%201%22%20stroke%3D%22%239a9590%22%20stroke-width%3D%221.5%22/%3E%3C/svg%3E')] bg-no-repeat bg-[right_0.9rem_center] pr-10">
              <option>Any Price</option>
              <option>$500k - $1M</option>
              <option>$1M - $2M</option>
              <option>$2M - $5M</option>
              <option>$5M+</option>
            </select>
          </div>
          <div className="flex-1 min-w-[120px]">
            <label className="block text-[0.7rem] font-medium tracking-[0.1em] uppercase text-warm-gray-dark mb-1.5">
              Bedrooms
            </label>
            <select className="w-full bg-white/[0.04] border border-white/[0.08] text-white text-sm px-3.5 py-2.5 outline-none focus:border-gold transition-colors appearance-none bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2212%22%20height%3D%228%22%20viewBox%3D%220%200%2012%208%22%20fill%3D%22none%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cpath%20d%3D%22M1%201L6%206L11%201%22%20stroke%3D%22%239a9590%22%20stroke-width%3D%221.5%22/%3E%3C/svg%3E')] bg-no-repeat bg-[right_0.9rem_center] pr-10">
              <option>Any</option>
              <option>1+</option>
              <option>2+</option>
              <option>3+</option>
              <option>4+</option>
            </select>
          </div>
          <button className="flex items-center gap-2 bg-gold text-dark text-[0.8rem] font-semibold tracking-[0.1em] uppercase px-8 py-2.5 hover:bg-gold-light transition-colors whitespace-nowrap cursor-pointer">
            <Search size={18} />
            Search
          </button>
        </div>
      </div>
    </motion.div>
  );
}
