import Image from "next/image";
import Link from "next/link";
import type { RoofingService } from "@/data/services";
import { ArrowRightIcon } from "@/components/Icons";

interface ServiceCardProps {
  service: RoofingService;
  index: number;
}

export function ServiceCard({ service, index }: ServiceCardProps) {
  const num = String(index + 1).padStart(2, "0");

  return (
    <article className="bg-[#FFFFFF] border border-[#E2E6EA] rounded-sm overflow-hidden flex flex-col justify-between group hover:border-[#172A3A] transition-colors">
      <div>
        <div className="relative aspect-[16/10] bg-[#243B50] overflow-hidden">
          <Image
            src={service.heroImage}
            alt={service.heroImageAlt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          {service.imagePlaceholderLabel && (
            <span className="absolute bottom-2 left-2 px-2 py-0.5 bg-[#172A3A]/85 text-[#E2E8F0] text-[10px] tracking-wide rounded-sm">
              {service.imagePlaceholderLabel}
            </span>
          )}
        </div>

        <div className="p-6">
          <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#C38F2E]">
            {num} / {service.shortTitle}
          </span>
          <h3 className="font-heading font-semibold text-xl text-[#172A3A] mt-2">
            <Link href={service.href} className="hover:underline underline-offset-4">
              {service.shortTitle}
            </Link>
          </h3>
          <p className="mt-2.5 text-sm text-[#525D66] leading-relaxed">
            {service.cardSummary}
          </p>
        </div>
      </div>

      <div className="px-6 pb-6 pt-2">
        <Link
          href={service.href}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#172A3A] group-hover:text-[#243B50]"
        >
          <span>Learn More</span>
          <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}
