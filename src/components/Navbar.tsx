import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { NAV_LINKS } from "../data/ohioSolutionsData";

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#F8F8F5]/95 backdrop-blur-md border-b arch-line shadow-sm"
          : "bg-[#F8F8F5] border-b arch-line"
      }`}
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 h-20 flex items-center justify-between gap-6">
        <a href="#home" className="flex items-center gap-3 shrink-0 group">
          <span className="w-2 h-7 bg-[#B28C62] transition-transform group-hover:scale-y-110" />
          <div className="leading-none">
            <span className="block text-sm sm:text-base font-extrabold tracking-[0.06em] text-[#17283C]">
              614 OHIO SOLUTIONS
            </span>
            <span className="block text-[10px] uppercase tracking-[0.24em] text-[#657C91] font-semibold mt-0.5">
              LLC · Columbus &amp; Galloway
            </span>
          </div>
        </a>

        <nav className="hidden xl:flex items-center gap-8" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 text-xs uppercase tracking-[0.16em] font-semibold text-[#252B32]/80 hover:text-[#17283C] after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-[#B28C62] hover:after:w-full after:transition-all"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden xl:block shrink-0">
          <a
            href="#contact"
            className="inline-flex items-center px-5 py-2.5 bg-[#17283C] text-[#F8F8F5] text-xs uppercase tracking-[0.16em] font-bold hover:bg-[#B28C62] hover:text-[#17283C] transition-colors"
          >
            Request a Free Estimate
          </a>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="xl:hidden p-2 text-[#17283C]"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="xl:hidden overflow-hidden bg-[#F8F8F5] border-t arch-line"
            aria-label="Mobile navigation"
          >
            <div className="px-6 py-6 flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-sm uppercase tracking-[0.15em] font-semibold text-[#17283C] py-2 border-b arch-line"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="mt-2 text-center px-5 py-3 bg-[#17283C] text-[#F8F8F5] text-xs uppercase tracking-[0.16em] font-bold"
              >
                Request a Free Estimate
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;