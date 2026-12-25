import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "../data/ohioSolutionsData";

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-[#F8F8F5]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-6 items-end pb-12 border-b arch-line">
          <div className="lg:col-span-7 space-y-2">
            <span className="text-xs uppercase tracking-[0.22em] text-[#657C91] font-bold">
              Services
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-[#17283C] tracking-tight">
              Complete Solutions for Your Property.
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm sm:text-base text-[#252B32]/75 leading-relaxed">
            Residential construction, remodeling, trades, demolition, and
            property improvement solutions across Ohio.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-12">
          {SERVICES.map((service, idx) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: (idx % 4) * 0.04 }}
              className="group rounded-2xl overflow-hidden bg-white border arch-line shadow-soft hover:-translate-y-1 transition-all flex flex-col"
            >
              <div className="relative h-44 overflow-hidden bg-[#D9DDE0]">
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#17283C]/90 text-white text-[11px] font-bold">
                  {String(idx + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="p-5 flex flex-col flex-1 justify-between gap-4">
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-[#17283C] leading-snug">
                    {service.title}
                  </h3>
                  <p className="text-sm text-[#252B32]/75 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] font-bold text-[#657C91] hover:text-[#17283C] pt-3 border-t arch-line"
                >
                  Request an Estimate
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;