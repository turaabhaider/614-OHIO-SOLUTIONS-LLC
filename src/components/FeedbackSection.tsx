import React from "react";
import { Star, ExternalLink } from "lucide-react";
import { CONTACT_INFO } from "../data/ohioSolutionsData";

const FeedbackSection: React.FC = () => {
  return (
    <section className="py-20 bg-[#D9DDE0]/45 border-y arch-line">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center space-y-5">
        <span className="text-xs uppercase tracking-[0.22em] text-[#657C91] font-bold">
          Google Listing Rating
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-[#17283C] tracking-tight">
          Trusted for the Details That Matter.
        </h2>

        <div className="inline-flex flex-col sm:flex-row items-center gap-4 px-7 py-5 rounded-2xl bg-white border arch-line shadow-soft">
          <div className="flex items-center gap-1 text-[#B28C62]" aria-label="5 out of 5 stars">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={20} fill="currentColor" />
            ))}
          </div>
          <div className="text-left">
            <p className="text-xl font-extrabold text-[#17283C]">
              5.0 / 5.0 Rating
            </p>
            <p className="text-xs text-[#252B32]/75">
              Based on 8 reviews on the 614 OHIO SOLUTIONS LLC Google listing
            </p>
          </div>
        </div>

        <div>
          <a
            href={CONTACT_INFO.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#17283C] text-white text-xs uppercase tracking-[0.16em] font-bold hover:bg-[#657C91] transition-colors"
          >
            View Google Reviews
            <ExternalLink size={15} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default FeedbackSection;