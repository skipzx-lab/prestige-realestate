"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Preloader() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShow(false), 2200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[10000] bg-dark flex items-center justify-center"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          <div className="text-center">
            <div className="w-[120px] h-px bg-dark-4 mx-auto relative overflow-hidden">
              <div className="absolute top-0 h-full w-full bg-gold animate-preloader" />
            </div>
            <span className="block font-display text-2xl text-gold tracking-[0.15em] mt-6">
              Prestige & Co.
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
