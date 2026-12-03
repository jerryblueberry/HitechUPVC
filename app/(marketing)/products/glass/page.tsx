import type { Metadata } from "next";
import { GlassView } from "@/components/products/GlassView";
import { JsonLd } from "@/components/ui/JsonLd";
import { getCompany, getGlass } from "@/lib/getData";
import { buildBreadcrumb } from "@/lib/schema";
import { absoluteUrl, getSiteUrl, pageMetadata } from "@/lib/seo";

export const dynamic = "force-static";

const content = getGlass();
const PATH = "/products/glass";

export const metadata: Metadata = pageMetadata(
  content.seo.title,
  content.seo.description,
  PATH,
  undefined,
  { keywords: content.seo.keywords }
);

function GlassJsonLd() {
  const orgId = `${getSiteUrl()}/#organization`;

  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "CollectionPage",
            "@id": absoluteUrl(PATH),
            url: absoluteUrl(PATH),
            name: content.seo.title,
            description: content.seo.description,
            inLanguage: "en-NP",
            isPartOf: { "@id": `${getSiteUrl()}/#website` },
            about: { "@id": orgId },
            mainEntity: { "@id": `${absoluteUrl(PATH)}#glass` },
          },
          {
            "@type": "ItemList",
            "@id": `${absoluteUrl(PATH)}#glass`,
            name: "Hitech Glass product range",
            itemListElement: content.types.items.map((item, index) => ({
              "@type": "ListItem",
              position: index + 1,
              item: {
                "@type": "Product",
                name: item.title,
                description: item.body,
                category: "Glass",
                image: absoluteUrl(content.hero.image),
                manufacturer: { "@id": orgId },
              },
            })),
          },
          {
            "@type": "FAQPage",
            "@id": `${absoluteUrl(PATH)}#faq`,
            mainEntity: content.faq.items.map((item) => ({
              "@type": "Question",
              name: item.question,
              acceptedAnswer: { "@type": "Answer", text: item.answer },
            })),
          },
          buildBreadcrumb([
            { name: "Home", path: "/" },
            { name: "Products", path: "/products" },
            { name: "Glass", path: PATH },
          ]),
        ],
      }}
    />
  );
}

export default function GlassPage() {
  return (
    <>
      <GlassJsonLd />
      <GlassView content={content} company={getCompany()} />
    </>
  );
}
