import { notFound } from "next/navigation";
import { getServiceBySlug } from "@/data/services";
import { buildPageMetadata } from "@/lib/seo";
import { ServicePageTemplate } from "@/components/ServicePageTemplate";

const SLUG = "fascias-soffits-guttering-leeds";
const service = getServiceBySlug(SLUG);

export const metadata = service
  ? buildPageMetadata({
      title: service.seoTitle,
      description: service.seoDescription,
      path: service.href,
      image: service.heroImage,
    })
  : {};

export default function FasciasSoffitsGutteringLeedsPage() {
  if (!service) notFound();
  return <ServicePageTemplate service={service} />;
}
