"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = ["Routes", "Prices", "Schedule", "SURF BABY, SURF", "Shop", "Reviews", "Certificates"];

  return (
    <>
      {/* Floating Island Navbar */}
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.32, 0.72, 0, 1] }}
        className="fixed top-6 left-1/2 -translate-x-1/2 w-[90%] max-w-7xl z-50 flex items-center justify-between px-6 py-4 bg-white/10 backdrop-blur-2xl rounded-full ring-1 ring-white/20 shadow-lg"
      >
        <div className="font-serif text-2xl font-bold tracking-widest uppercase cursor-pointer">
          <span className="text-espresso-900 mix-blend-difference">S</span>
          <span className="text-cream-50 mix-blend-difference">U</span>
          <span className="text-espresso-900 mix-blend-difference">R</span>
          <span className="text-cream-50 mix-blend-difference">F</span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-8 text-xs font-semibold tracking-[0.2em] uppercase text-espresso-900 mix-blend-difference">
          {navLinks.slice(0, 4).map((link) => (
            <a key={link} href="#" className="hover:opacity-60 transition-opacity">
              {link}
            </a>
          ))}
        </div>

        {/* Hamburger Morph */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="relative w-10 h-10 flex items-center justify-center rounded-full bg-espresso-900/10 hover:bg-espresso-900/20 transition-colors"
        >
          <div className="relative w-5 h-5">
            <span className={`absolute left-0 w-full h-[2px] bg-espresso-900 transition-all duration-300 ${isOpen ? 'top-1/2 -translate-y-1/2 rotate-45' : 'top-[4px]'}`} />
            <span className={`absolute left-0 w-full h-[2px] bg-espresso-900 transition-all duration-300 ${isOpen ? 'top-1/2 -translate-y-1/2 -rotate-45' : 'bottom-[4px]'}`} />
          </div>
        </button>
      </motion.nav>

      {/* Massive Modal Expansion */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
            animate={{ opacity: 1, backdropFilter: "blur(40px)" }}
            exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
            transition={{ duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
            className="fixed inset-0 z-40 bg-cream-50/80 flex flex-col items-center justify-center"
          >
            <div className="flex flex-col items-center gap-8 text-3xl font-serif text-espresso-900">
              {navLinks.map((link, i) => (
                <div key={link} className="overflow-hidden">
                  <motion.a 
                    href="#"
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "-100%" }}
                    transition={{ delay: i * 0.05, duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
                    className="block hover:italic transition-all"
                  >
                    {link}
                  </motion.a>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
