import React from "react";
import {
  Ruler,
  MessageSquare,
  Home,
  HardHat,
  Clock,
  ShieldCheck,
} from "lucide-react";
import { COMMITMENT_POINTS } from "../data/ohioSolutionsData";

const ICONS = [Ruler, MessageSquare, Home, HardHat, Clock, ShieldCheck];

const WhyChooseUs: React.FC = () => {
  return (
    <section className="py-24 bg-white border-y arch-line">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-2">
          <span className="text-xs uppercase tracking-[0.22em] text-[#657C91] font-bold">
            Why Choose 614 OHIO SOLUTIONS
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#17283C] tracking-tight">
            Your Property. Our Commitment to Quality.
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {COMMITMENT_POINTS.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <div
                key={item.title}
                className="rounded-2xl bg-[#F8F8F5] p-6 border arch-line shadow-soft space-y-3"
              >
                <div className="w-11 h-11 rounded-xl bg-[#17283C] text-[#F8F8F5] flex items-center justify-center">
                  <Icon size={20} />
                </div>
                <h3 className="text-lg font-bold text-[#17283C]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#252B32]/75 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;