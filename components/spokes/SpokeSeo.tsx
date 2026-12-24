import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import type { SpokePage } from "@/lib/content/spoke-types";
import { breadcrumbSchema, defaultOgImage, webPageSchema } from "@/lib/seo/schema";

/** Routes that ship their own opengraph-image.tsx; setting images here would hide that card. */
const fileOgRoutes = new Set(["/life", "/employers"]);

export function spokeMetadata({ meta, locale }: SpokePage<string>): Metadata {
  return {
    title: meta.title,
    description: meta.description,
    keywords: [...meta.keywords],
    alternates: { canonical: meta.path },
    openGraph: {
      ...meta.openGraph,
      type: "website",
      siteName: "Alleanza Insurance Corp.",
      locale: locale === "en" ? "en_US" : "es_US",
      url: meta.path,
      ...(fileOgRoutes.has(meta.path) ? {} : { images: [defaultOgImage] }),
    },
  };
}

export function SpokeSchema({ page }: { page: SpokePage<string> }) {
  const {
    meta: { path, schema },
    locale,
  } = page;
  return (
    <>
      <JsonLd data={webPageSchema({ path, name: schema.name, description: schema.description, locale })} />
      <JsonLd
        data={breadcrumbSchema([
          { name: locale === "en" ? "Home" : "Inicio", path: "/" },
          { name: schema.breadcrumb, path },
        ])}
      />
    </>
  );
}
