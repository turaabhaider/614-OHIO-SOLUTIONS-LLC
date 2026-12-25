import React from "react";
import { MapPin, ArrowRight } from "lucide-react";

const ServiceArea: React.FC = () => {
  return (
    <section className="py-20 bg-[#F8F8F5]">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="rounded-3xl bg-white border arch-line shadow-card p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#657C91] font-bold">
              <MapPin size={15} />
              <span>Service Area</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#17283C] tracking-tight">
              Serving Columbus &amp; Communities Across Ohio.
            </h2>
            <p className="text-sm sm:text-base text-[#252B32]/75 leading-relaxed">
              614 OHIO SOLUTIONS LLC is based in the Columbus, Ohio area and
              provides construction and remodeling solutions for property owners
              in surrounding communities.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {["Columbus, Ohio", "Galloway, Ohio", "Surrounding Ohio Communities"].map(
                (loc) => (
                  <span
                    key={loc}
                    className="px-3.5 py-1 rounded-full bg-[#F8F8F5] border arch-line text-xs font-semibold text-[#17283C]"
                  >
                    {loc}
                  </span>
                )
              )}
            </div>
          </div>

          <a
            href="#contact"
            className="shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#17283C] text-white text-sm font-bold hover:bg-[#657C91] transition-colors group"
          >
            Ask About Your Location
            <ArrowRight
              size={16}
              className="group-hover:translate-x-1 transition-transform"
            />
          </a>
        </div>
      </div>
    </section>
  );
};

export default ServiceArea;