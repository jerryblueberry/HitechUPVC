import type { OpeningType, ProductCategory } from "./types";

export const OPENING_TYPE_LABELS: Record<OpeningType, string> = {
  sliding: "Sliding",
  casement: "Casement",
  "tilt-turn": "Tilt & Turn",
  folding: "Folding",
  french: "French",
  hinged: "Hinged",
  fixed: "Fixed",
};

export const CATEGORY_LABELS: Record<ProductCategory, string> = {
  windows: "Windows",
  doors: "Doors",
};

export const CATEGORY_PATHS: Record<ProductCategory, string> = {
  windows: "/products/windows",
  doors: "/products/doors",
};

export const CATEGORY_BLURBS: Record<ProductCategory, string> = {
  windows: "Sliding, casement, tilt & turn — made to measure.",
  doors: "French, sliding, and folding for indoor-outdoor living.",
};

/** Every product line on the site — windows and doors are 3D systems, glass is a static line. */
export type ProductLineId = ProductCategory | "glass";

export const PRODUCT_LINES: Array<{
  id: ProductLineId;
  label: string;
  href: string;
  blurb: string;
  unit: { one: string; many: string };
}> = [
  {
    id: "windows",
    label: CATEGORY_LABELS.windows,
    href: CATEGORY_PATHS.windows,
    blurb: CATEGORY_BLURBS.windows,
    unit: { one: "style", many: "styles" },
  },
  {
    id: "doors",
    label: CATEGORY_LABELS.doors,
    href: CATEGORY_PATHS.doors,
    blurb: CATEGORY_BLURBS.doors,
    unit: { one: "style", many: "styles" },
  },
  {
    id: "glass",
    label: "Glass",
    href: "/products/glass",
    blurb: "Double glazed, toughened, laminated, and frosted — processed in Lambagar.",
    unit: { one: "type", many: "types" },
  },
];

/** `wa.me` requires digits only, no plus or spaces. */
/** Quote builder link, optionally opening step one on a product (and opening type). */
export function quoteHref(product?: ProductCategory, type?: OpeningType): string {
  if (!product) return "/get-quote";
  const params = new URLSearchParams({ product });
  if (type) params.set("type", type);
  return `/get-quote?${params}`;
}

export function whatsappHref(number: string, message?: string): string {
  const digits = number.replace(/\D/g, "");
  const url = `https://wa.me/${digits}`;
  return message ? `${url}?text=${encodeURIComponent(message)}` : url;
}

/** `tel:` link for Nepal numbers — keeps +977 even if the display form omits it. */
export function telHref(number: string): string {
  const digits = number.replace(/\D/g, "");
  const withCountry = digits.startsWith("977") ? digits : `977${digits}`;
  return `tel:+${withCountry}`;
}

export const PROCESS_STEPS = [
  { step: 1, title: "Consultation", description: "Discuss your needs and preferences" },
  { step: 2, title: "Measurement", description: "Precise on-site measurements" },
  { step: 3, title: "Manufacturing", description: "Custom-built to your specifications" },
  { step: 4, title: "Installation", description: "Expert fitting by certified installers" },
  { step: 5, title: "Aftercare", description: "Ongoing support and warranty service" },
] as const;
