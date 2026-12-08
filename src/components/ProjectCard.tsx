import Image from "next/image";
import Link from "next/link";
import type { RoofingProject } from "@/data/projects";
import { ArrowRightIcon } from "@/components/Icons";

interface ProjectCardProps {
  project: RoofingProject;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="bg-[#FFFFFF] border border-[#E2E6EA] rounded-sm overflow-hidden flex flex-col justify-between group hover:border-[#172A3A] transition-colors">
      <div>
        <div className="relative aspect-[4/3] bg-[#243B50] overflow-hidden">
          <Image
            src={project.coverImage}
            alt={project.coverImageAlt}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          {project.isPlaceholder ? (
            <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#172A3A]/90 border border-[#D9A441]/50 text-[#FFFFFF] text-[11px] font-medium rounded-sm">
              Development Placeholder
            </span>
          ) : (
            <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
              {project.videoSrc && (
                <span className="px-2.5 py-1 bg-[#172A3A]/90 border border-[#D9A441]/60 text-[#D9A441] text-[11px] font-semibold rounded-sm">
                  Site Video
                </span>
              )}
              {project.beforeImage && project.afterImage && (
                <span className="px-2.5 py-1 bg-[#172A3A]/90 text-[#FFFFFF] text-[11px] font-medium rounded-sm">
                  Before &amp; After
                </span>
              )}
            </div>
          )}
        </div>

        <div className="p-6">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold uppercase tracking-[0.1em] text-[#C38F2E]">
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#525D66]">{project.location}</span>
          </div>
          <h3 className="font-heading font-semibold text-lg text-[#172A3A] mt-2">
            <Link
              href={`/our-work/${project.slug}/`}
              className="hover:underline underline-offset-4"
            >
              {project.title}
            </Link>
          </h3>
          <p className="mt-2 text-sm text-[#525D66] leading-relaxed">
            {project.summary}
          </p>
        </div>
      </div>

      <div className="px-6 pb-6">
        <Link
          href={`/our-work/${project.slug}/`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#172A3A]"
        >
          <span>View Project</span>
          <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}
