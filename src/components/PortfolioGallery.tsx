"use client";

import { useState } from "react";
import type { RoofingProject } from "@/data/projects";
import { ProjectCard } from "@/components/ProjectCard";

interface PortfolioGalleryProps {
  projects: RoofingProject[];
}

export function PortfolioGallery({ projects }: PortfolioGalleryProps) {
  const categories = [
    "All",
    ...Array.from(new Set(projects.map((p) => p.category))),
  ];
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <div>
      <div
        role="group"
        aria-label="Filter projects by category"
        className="flex flex-wrap gap-2 mb-8"
      >
        {categories.map((category) => {
          const active = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-sm border transition-colors cursor-pointer ${
                active
                  ? "bg-[#172A3A] text-[#FFFFFF] border-[#172A3A]"
                  : "bg-[#FFFFFF] text-[#252B30] border-[#E2E6EA] hover:border-[#172A3A]"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
