import React, { useState } from "react";
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
} from "../data/ohioSolutionsData";

const ProjectsPortfolio: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filtered =
    activeCategory === "All"
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((item) => item.category === activeCategory);

  return (
    <section id="projects" className="py-24 bg-white border-y arch-line">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="space-y-2">
            <span className="text-xs uppercase tracking-[0.22em] text-[#657C91] font-bold">
              Our Projects
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-[#17283C] tracking-tight">
              See What&apos;s Possible.
            </h2>
          </div>
          <p className="text-sm text-[#252B32]/70 max-w-md">
            Representative architectural photography used as replaceable
            placeholders until project-specific imagery is added.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 mb-10">
          {PORTFOLIO_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors border ${
                  active
                    ? "bg-[#17283C] text-white border-[#17283C]"
                    : "bg-[#F8F8F5] text-[#252B32] arch-line hover:border-[#657C91]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project) => (
            <figure
              key={project.id}
              className="group relative rounded-2xl overflow-hidden bg-[#D9DDE0] aspect-[4/3] shadow-soft"
            >
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <figcaption className="absolute inset-0 bg-gradient-to-t from-[#17283C]/85 via-[#17283C]/15 to-transparent flex flex-col justify-end p-5 text-white">
                <span className="text-[11px] uppercase tracking-wider text-[#B28C62] font-bold">
                  {project.category}
                </span>
                <span className="text-lg font-bold leading-snug">
                  {project.title}
                </span>
                <span className="text-[11px] text-white/70 mt-0.5">
                  {project.note}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsPortfolio;