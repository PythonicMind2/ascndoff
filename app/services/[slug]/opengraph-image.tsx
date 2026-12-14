import { notFound } from "next/navigation";
import { serviceBySlug, services } from "@/content/services";
import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateImageMetadata({
  params,
}: {
  params: { slug: string };
}) {
  const service = serviceBySlug(params.slug);
  return [
    {
      id: "default",
      size: OG_SIZE,
      contentType: OG_CONTENT_TYPE,
      alt: service ? `ASCND — ${service.name}` : "ASCND",
    },
  ];
}

export default async function ServiceOpengraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = serviceBySlug(slug);
  if (!service) notFound();

  return renderOgImage({ eyebrow: service.name, title: service.outcome });
}
