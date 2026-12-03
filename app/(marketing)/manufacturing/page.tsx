import type { Metadata } from "next";
import { ManufacturingView } from "@/components/manufacturing/ManufacturingView";
import { JsonLd } from "@/components/ui/JsonLd";
import { getCompany, getManufacturing } from "@/lib/getData";
import { buildBreadcrumb } from "@/lib/schema";
import { absoluteUrl, getSiteUrl, pageMetadata } from "@/lib/seo";

const content = getManufacturing();

export const metadata: Metadata = pageMetadata(
  content.seo.title,
  content.seo.description,
  "/manufacturing",
  undefined,
  { keywords: content.seo.keywords }
);

function ManufacturingJsonLd() {
  const company = getCompany();
  const orgId = `${getSiteUrl()}/#organization`;
  const path = "/manufacturing";

  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebPage",
            "@id": absoluteUrl(path),
            url: absoluteUrl(path),
            name: content.seo.title,
            description: content.seo.description,
            inLanguage: "en-NP",
            isPartOf: { "@id": `${getSiteUrl()}/#website` },
            about: { "@id": orgId },
            mainEntity: { "@id": `${absoluteUrl(path)}#products` },
          },
          {
            "@type": "ItemList",
            "@id": `${absoluteUrl(path)}#products`,
            name: `What ${company.companyName} manufactures`,
            itemListElement: content.types.items.map((item, index) => ({
              "@type": "ListItem",
              position: index + 1,
              item: {
                "@type": "Product",
                name: item.title,
                description: item.body,
                url: absoluteUrl(item.href),
                image: absoluteUrl(item.image),
                manufacturer: { "@id": orgId },
              },
            })),
          },
          ...content.build.tracks.map((track) => ({
            "@type": "HowTo",
            "@id": `${absoluteUrl(path)}#how-${track.id}`,
            name: track.title,
            description: track.body,
            image: absoluteUrl(content.hero.image),
            step: track.steps.map((step, index) => ({
              "@type": "HowToStep",
              position: index + 1,
              name: step.title,
              text: step.body,
              url: `${absoluteUrl(path)}#how-${track.id}`,
            })),
          })),
          {
            "@type": "FAQPage",
            "@id": `${absoluteUrl(path)}#faq`,
            mainEntity: content.faq.items.map((item) => ({
              "@type": "Question",
              name: item.question,
              acceptedAnswer: { "@type": "Answer", text: item.answer },
            })),
          },
          buildBreadcrumb([
            { name: "Home", path: "/" },
            { name: "Manufacturing", path },
          ]),
        ],
      }}
    />
  );
}

export default function ManufacturingPage() {
  return (
    <>
      <ManufacturingJsonLd />
      <ManufacturingView content={content} company={getCompany()} />
    </>
  );
}
