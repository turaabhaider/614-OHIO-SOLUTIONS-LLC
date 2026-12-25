import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Phone, Star } from "lucide-react";
import { CONTACT_INFO } from "../data/ohioSolutionsData";

const PLATES = [
  {
    id: "01",
    tag: "Interior & Exterior",
    title: "Architectural Remodeling",
    subtitle: "Seamless layouts, refined millwork & lasting finishes",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=85",
  },
  {
    id: "02",
    tag: "Kitchen & Bath",
    title: "Precision Surface Upgrades",
    subtitle: "Custom cabinetry, stone prep, tile & modern fixtures",
    image:
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1800&q=85",
  },
  {
    id: "03",
    tag: "Construction",
    title: "Additions, Framing & Prep",
    subtitle: "Structural expansions, decks, patios & site readiness",
    image:
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1800&q=85",
  },
  {
    id: "04",
    tag: "Real Estate",
    title: "Value-Driven Property Vision",
    subtitle: "Renovation craft aligned with long-term Ohio real estate",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1800&q=85",
  },
];

const Hero: React.FC = () => {
  const [active, setActive] = useState(PLATES[0]);

  return (
    <section
      id="home"
      className="relative bg-[#F8F8F5] border-b arch-line overflow-hidden"
    >
      {/* Subtle architectural drafting grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(23,40,60,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(23,40,60,0.05) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-8 pt-10 lg:pt-14 pb-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Lockup */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-6 space-y-7"
          >
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-white border arch-line shadow-sm">
              <span className="w-2 h-2 bg-[#B28C62]" />
              <span className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#17283C]">
                Proudly Serving Columbus &amp; Surrounding Ohio Communities
              </span>
            </div>

            <div className="space-y-3">
              <h1 className="text-5xl sm:text-6xl xl:text-[4.65rem] font-extrabold text-[#17283C] leading-[0.96] tracking-[-0.035em]">
                Building Better Spaces.
              </h1>
              <p className="text-3xl sm:text-5xl font-bold text-[#657C91] leading-[1.06] tracking-[-0.025em]">
                Transforming Ohio Homes.
              </p>
            </div>

            <p className="text-base sm:text-lg text-[#252B32]/80 leading-relaxed max-w-xl">
              From home renovations and remodeling to construction and property
              improvements, 614 OHIO SOLUTIONS LLC brings your vision to life
              with professional solutions for every project.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="#contact"
                className="inline-flex items-center gap-2.5 px-7 py-4 bg-[#17283C] text-white text-xs uppercase tracking-[0.16em] font-bold hover:bg-[#B28C62] hover:text-[#17283C] transition-colors shadow-soft group"
              >
                Request a Free Estimate
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </a>
              <a
                href="#services"
                className="inline-flex items-center gap-2 px-7 py-4 bg-white/85 border border-[#17283C]/20 text-[#17283C] text-xs uppercase tracking-[0.16em] font-bold hover:border-[#17283C] hover:bg-white transition-colors"
              >
                Explore Our Services
              </a>
            </div>

            {/* Interactive Plate Selector Strip */}
            <div className="pt-4 border-t arch-line">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] uppercase tracking-[0.24em] font-bold text-[#657C91]">
                  Featured Disciplines
                </span>
                <span className="text-[11px] font-semibold text-[#B28C62]">
                  Plate {active.id} / 04
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {PLATES.map((plate) => {
                  const selected = plate.id === active.id;
                  return (
                    <button
                      key={plate.id}
                      type="button"
                      onClick={() => setActive(plate)}
                      className={`group text-left p-3 border transition-all ${
                        selected
                          ? "bg-[#17283C] text-white border-[#17283C] shadow-soft"
                          : "bg-white/90 text-[#252B32] arch-line hover:border-[#17283C]"
                      }`}
                    >
                      <span
                        className={`block text-[10px] font-extrabold tracking-[0.2em] ${
                          selected ? "text-[#B28C62]" : "text-[#657C91]"
                        }`}
                      >
                        {plate.id}
                      </span>
                      <span className="block text-xs font-bold mt-1 leading-snug">
                        {plate.tag}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Right Architectural Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-6 relative"
          >
            {/* Bronze offset drafting frame */}
            <div
              className="hidden sm:block absolute -top-3 -right-3 w-full h-full border border-[#B28C62]/55 pointer-events-none"
              aria-hidden="true"
            />

            <div className="relative h-[440px] sm:h-[560px] bg-[#17283C] overflow-hidden shadow-card">
              <AnimatePresence mode="wait">
                <motion.img
                  key={active.id}
                  src={active.image}
                  alt={active.title}
                  initial={{ opacity: 0.35, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.35 }}
                  transition={{ duration: 0.45 }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>

              <div className="absolute inset-0 bg-gradient-to-t from-[#17283C]/90 via-[#17283C]/20 to-transparent" />

              {/* Top-left rating chip */}
              <a
                href={CONTACT_INFO.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute top-5 left-5 inline-flex items-center gap-2 px-3.5 py-2 bg-[#F8F8F5]/95 backdrop-blur-md text-[#17283C] text-xs font-bold shadow-sm hover:bg-white transition-colors"
              >
                <Star size={14} className="text-[#B28C62]" fill="currentColor" />
                <span>5.0</span>
                <span className="text-[#657C91] font-medium">
                  · 8 Google Reviews
                </span>
              </a>

              {/* Bottom caption & portfolio link */}
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-[10px] uppercase tracking-[0.26em] text-[#B28C62] font-bold">
                    {active.tag}
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                    {active.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-white/80">
                    {active.subtitle}
                  </p>
                </div>
                <a
                  href="#projects"
                  className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#F8F8F5] text-[#17283C] text-[11px] uppercase tracking-[0.16em] font-extrabold hover:bg-[#B28C62] transition-colors"
                >
                  View Projects
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Clean Bottom Spec Bar */}
        <div className="mt-9 pt-5 border-t arch-line flex flex-wrap items-center justify-between gap-4 text-xs text-[#252B32]/80">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a
              href={CONTACT_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 font-bold text-[#17283C] hover:text-[#B28C62]"
            >
              <Phone size={13} className="text-[#B28C62]" />
              {CONTACT_INFO.phoneDisplay}
            </a>
            <a
              href={CONTACT_INFO.emailHref}
              className="font-medium hover:text-[#17283C]"
            >
              {CONTACT_INFO.email}
            </a>
            <span className="text-[#657C91]">
              1671 Falling Leaf Ln, Galloway, OH 43119
            </span>
          </div>
          <a
            href="#contact"
            className="font-bold uppercase tracking-[0.16em] text-[11px] text-[#17283C] hover:text-[#B28C62]"
          >
            Free On-Site Consultations →
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;