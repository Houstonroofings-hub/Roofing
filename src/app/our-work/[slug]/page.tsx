import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getProjectBySlug, PROJECTS } from "@/data/projects";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CTASection } from "@/components/CTASection";
import { ProjectViewTracker } from "@/components/ProjectViewTracker";

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  return buildPageMetadata({
    title: project.title,
    description: project.summary,
    path: `/our-work/${project.slug}/`,
    image: project.coverImage,
  });
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <>
      <ProjectViewTracker
        projectSlug={project.slug}
        category={project.category}
      />

      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Our Work", path: "/our-work/" },
          { name: project.title, path: `/our-work/${project.slug}/` },
        ]}
      />

      <article className="bg-[#FFFFFF] py-12 lg:py-18">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {project.isPlaceholder && (
            <div
              role="note"
              className="mb-8 p-4 bg-[#F4F5F6] border-l-4 border-[#D9A441] text-xs sm:text-sm text-[#252B30]"
            >
              <strong className="font-semibold text-[#172A3A]">
                Development Placeholder Record:
              </strong>{" "}
              This sample case study illustrates the project structure and will be replaced with authentic completed project photographs and verified job notes prior to launch.
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#C38F2E]">
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#525D66]">{project.location}</span>
          </div>

          <h1 className="font-heading font-bold text-3xl sm:text-4xl text-[#172A3A] mt-3">
            {project.title}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#525D66] leading-relaxed">
            {project.summary}
          </p>

          <div className="mt-8 relative aspect-[16/10] bg-[#243B50] border border-[#E2E6EA] rounded-sm overflow-hidden">
            <Image
              src={project.coverImage}
              alt={project.coverImageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="object-cover"
            />
          </div>

          {project.beforeImage && project.afterImage && (
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="border border-[#E2E6EA] rounded-sm overflow-hidden">
                <div className="relative aspect-[4/3]">
                  <Image
                    src={project.beforeImage}
                    alt={`Before work: ${project.title}`}
                    fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <p className="px-4 py-2 bg-[#F4F5F6] text-xs font-semibold text-[#172A3A]">
                  {project.beforeLabel || "Before"}
                </p>
              </div>
              <div className="border border-[#E2E6EA] rounded-sm overflow-hidden">
                <div className="relative aspect-[4/3]">
                  <Image
                    src={project.afterImage}
                    alt={`After completion: ${project.title}`}
                    fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <p className="px-4 py-2 bg-[#F4F5F6] text-xs font-semibold text-[#172A3A]">
                  {project.afterLabel || "After"}
                </p>
              </div>
            </div>
          )}

          {project.videoSrc && (
            <section className="mt-10">
              <h2 className="font-heading font-bold text-xl text-[#172A3A] mb-3">
                On-Site Project Video
              </h2>
              <div className="border border-[#E2E6EA] rounded-sm overflow-hidden bg-[#172A3A]">
                <video
                  controls
                  playsInline
                  preload="metadata"
                  poster={project.videoPoster}
                  className="w-full max-h-[540px] object-contain mx-auto bg-[#010D19]"
                >
                  <source src={project.videoSrc} type="video/mp4" />
                  Your browser does not support embedded video playback.
                </video>
                {project.videoCaption && (
                  <p className="px-4 py-2.5 bg-[#F4F5F6] border-t border-[#E2E6EA] text-xs text-[#525D66]">
                    {project.videoCaption}
                  </p>
                )}
              </div>
            </section>
          )}

          {project.gallery && project.gallery.length > 0 && (
            <section className="mt-10">
              <h2 className="font-heading font-bold text-xl text-[#172A3A] mb-4">
                Project Photo Progress
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {project.gallery.map((photo) => (
                  <figure
                    key={photo.src}
                    className="border border-[#E2E6EA] rounded-sm overflow-hidden bg-[#FFFFFF]"
                  >
                    <div className="relative aspect-[4/3] bg-[#243B50]">
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                    {photo.caption && (
                      <figcaption className="px-4 py-2.5 bg-[#F4F5F6] border-t border-[#E2E6EA] text-xs font-medium text-[#252B30]">
                        {photo.caption}
                      </figcaption>
                    )}
                  </figure>
                ))}
              </div>
            </section>
          )}

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-10 border-t border-[#E2E6EA] pt-10">
            <div>
              <h2 className="font-heading font-bold text-xl text-[#172A3A]">
                Initial Issue &amp; Scope
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#525D66] leading-relaxed">
                {project.challenge}
              </p>

              <h3 className="font-heading font-semibold text-base text-[#172A3A] mt-6">
                Materials Specified
              </h3>
              <ul className="mt-2 space-y-1.5 text-sm text-[#525D66] list-disc pl-5">
                {project.materialsUsed.map((mat) => (
                  <li key={mat}>{mat}</li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-heading font-bold text-xl text-[#172A3A]">
                Work Carried Out
              </h2>
              <ul className="mt-3 space-y-2 text-sm sm:text-base text-[#525D66] list-disc pl-5">
                {project.workCompleted.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ul>

              <div className="mt-6 p-4 bg-[#F4F5F6] border border-[#E2E6EA] rounded-sm">
                <strong className="block font-heading text-sm text-[#172A3A]">
                  Outcome
                </strong>
                <p className="mt-1 text-sm text-[#525D66]">{project.outcome}</p>
              </div>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-[#E2E6EA]">
            <Link
              href="/our-work/"
              className="text-sm font-semibold text-[#172A3A] hover:underline underline-offset-4"
            >
              &larr; Back to all projects
            </Link>
          </div>
        </div>
      </article>

      <CTASection whatsappContext="our-work" />
    </>
  );
}
