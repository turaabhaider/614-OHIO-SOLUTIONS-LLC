import React from "react";
import { ArrowRight, Building2 } from "lucide-react";

const RealEstateSection: React.FC = () => {
  return (
    <section id="real-estate" className="py-24 bg-[#17283C] text-[#F8F8F5]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#B28C62] font-bold">
              <Building2 size={16} />
              <span>Real Estate Investment</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Construction Meets Real Estate Vision.
            </h2>
            <p className="text-base text-[#F8F8F5]/85 leading-relaxed">
              Beyond construction and remodeling, 614 OHIO SOLUTIONS LLC also
              operates in real estate investment, combining property improvement
              expertise with an interest in real estate opportunities.
            </p>
            <div className="pt-2">
              <a
                href="#contact"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#B28C62] text-white text-sm font-bold hover:bg-[#F8F8F5] hover:text-[#17283C] transition-colors group"
              >
                Discuss a Property Opportunity
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden border border-white/15 shadow-card bg-[#252B32]">
              <img
                src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1100&q=80"
                alt="Residential property investment and exterior remodeling"
                loading="lazy"
                className="w-full h-[360px] sm:h-[420px] object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RealEstateSection;