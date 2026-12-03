export type ProductCategory = "windows" | "doors";

export type OpeningType =
  | "sliding"
  | "casement"
  | "tilt-turn"
  | "folding"
  | "french"
  | "hinged"
  | "fixed";

export interface ProductSpecs {
  frameDepth?: string;
  chambers?: number;
  glazingThickness?: string;
  [key: string]: string | number | undefined;
}

export interface Product {
  slug: string;
  category: ProductCategory;
  name: string;
  shortDescription: string;
  openingType?: OpeningType;
  heroImage: string;
  galleryImages: string[];
  profileSystem?: string;
  glazingOptions?: string[];
  colors: string[];
  features: string[];
  uValue?: string;
  warranty?: string;
  specs?: ProductSpecs;
  priceFrom?: string;
  badges?: string[];
}

export interface ColorSwatch {
  slug: string;
  name: string;
  hex: string;
  swatchImage?: string;
  type: "solid" | "woodgrain" | "dual";
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export interface Navigation {
  main: NavItem[];
  products: {
    windows: NavItem[];
    doors: NavItem[];
    glass: NavItem[];
    featured?: {
      title: string;
      description: string;
      image: string;
      href: string;
    };
  };
  footer: NavItem[];
}

export interface Testimonial {
  id: string;
  name: string;
  role?: string;
  projectType: string;
  /** Neighbourhood or city in Nepal */
  location?: string;
  quote: string;
  rating: number;
  image?: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

export type GalleryCollection = "installations" | "factory" | "products";

export type GalleryOrientation = "landscape" | "portrait" | "square";

/**
 * Cloudinary-ready image entry. Plain URL strings in `images` still work —
 * resolve with `resolveGalleryImage` / `getProjectCover` in `lib/gallery.ts`.
 */
export interface GalleryImage {
  src: string;
  alt?: string;
  width?: number;
  height?: number;
  orientation?: GalleryOrientation;
  /** Optional Cloudinary public id for later transforms */
  publicId?: string;
}

export interface Project {
  slug: string;
  title: string;
  location: string;
  /** Gallery bucket — installations, factory floor, or product photography */
  collection: GalleryCollection;
  productCategory?: ProductCategory;
  productSlug?: string;
  description: string;
  images: Array<string | GalleryImage>;
  orientation?: GalleryOrientation;
  featured?: boolean;
  beforeImage?: string;
  afterImage?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio?: string;
  image?: string;
}

export interface CompanyUSP {
  title: string;
  description: string;
  icon: string;
  value?: string;
}

export interface CompanyStats {
  yearsInBusiness: number;
  installations: number;
  citiesServed: number;
  satisfactionRate?: number;
}

export interface CompanyAddress {
  label: string;
  address: string;
  lat: number;
  lng: number;
  mapsUrl: string;
  /** Google Maps embed URL — no API key (`maps/embed?pb=` or `output=embed`). */
  embedUrl: string;
  /** Location-specific phone; omitted locations fall back to `contact.phones[0]`. */
  phone?: string;
}

export interface Company {
  companyName: string;
  logo: string;
  tagline: string;
  hero: {
    headline: string;
    subheadline: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
    image: string;
  };
  usps: CompanyUSP[];
  stats: CompanyStats;
  contact: {
    phones: string[];
    emails: string[];
    whatsapp: string;
    addresses: CompanyAddress[];
  };
  certifications: string[];
  social: { platform: string; url: string }[];
  process: { step: number; title: string; description: string }[];
}

export type QuoteProductId = "windows" | "doors";

export interface QuoteContent {
  seo: { title: string; description: string; keywords: string[] };
  hero: { eyebrow: string; title: string; body: string };
  steps: string[];
  products: {
    id: QuoteProductId;
    label: string;
    styles: string[];
    /** Style label → 3D opening type */
    previews?: Record<string, OpeningType>;
  }[];
  glass: string[];
  /** Glass label → 3D glazing slug in lib/upvc3d.ts; unlisted labels render clear */
  glassPreviews: Record<string, "clear" | "low-e" | "obscure" | "tinted">;
  units: string[];
  projectTypes: string[];
  timelines: string[];
  locations: string[];
  whatsappIntro: string;
  aside: { title: string; points: { title: string; body: string }[] };
}

export type AboutValueIcon = "mountain" | "ruler" | "chat" | "shield";

interface AboutSectionHeading {
  eyebrow: string;
  title: string;
}

export interface AboutContent {
  seo: { title: string; description: string; keywords: string[] };
  hero: AboutSectionHeading & {
    body: string;
    image: string;
    imageAlt: string;
    imageCaption: string;
  };
  story: AboutSectionHeading & { paragraphs: string[] };
  services: AboutSectionHeading & {
    items: { title: string; body: string; href: string }[];
  };
  sites: AboutSectionHeading & {
    body: string;
    /** `label` must match a `company.contact.addresses[].label` */
    roles: { label: string; role: string; description: string }[];
  };
  values: AboutSectionHeading & {
    body: string;
    highlight: { title: string; body: string; linkLabel: string; linkHref: string };
    items: {
      icon: AboutValueIcon;
      title: string;
      body: string;
      proof: string;
    }[];
  };
  serviceAreas: AboutSectionHeading & {
    body: string;
    /** First region is rendered as the featured (primary) card */
    regions: {
      id: string;
      label: string;
      badge: string;
      body: string;
      areas: string[];
      /** Optional trailing chip linking to `contactHref` */
      moreLabel?: string;
      features: string[];
    }[];
    contactLabel: string;
    contactHref: string;
  };
  cta: {
    title: string;
    body: string;
    primaryLabel: string;
    primaryHref: string;
    secondaryLabel: string;
    secondaryHref: string;
  };
}

export interface ManufacturingType {
  id: string;
  title: string;
  body: string;
  features: string[];
  href: string;
  image: string;
  imageAlt: string;
  /** `contain` for white-background product renders, `cover` for photographs. */
  fit: "contain" | "cover";
}

export interface ManufacturingTrack {
  id: "upvc" | "glass";
  eyebrow: string;
  title: string;
  body: string;
  steps: { title: string; body: string }[];
  facts: string[];
}

export interface ManufacturingContent {
  /** Years of uPVC manufacturing (distinct from `company.stats.yearsInBusiness`). */
  manufacturingYears: number;
  seo: { title: string; description: string; keywords: string[] };
  hero: AboutSectionHeading & {
    body: string;
    image: string;
    imageAlt: string;
    imageCaption: string;
  };
  intro: AboutSectionHeading & { paragraphs: string[] };
  types: AboutSectionHeading & { body: string; items: ManufacturingType[] };
  process: AboutSectionHeading & {
    body: string;
    steps: { title: string; description: string }[];
  };
  /** Deep-dive on how uPVC frames and glass are manufactured. */
  build: AboutSectionHeading & {
    body: string;
    tracks: ManufacturingTrack[];
  };
  guides: AboutSectionHeading & { items: { href: string; label: string }[] };
  sites: AboutSectionHeading & {
    /** `label` must match a `company.contact.addresses[].label` */
    roles: { label: string; role: string; description: string }[];
  };
  faq: AboutSectionHeading & { items: { question: string; answer: string }[] };
  cta: {
    title: string;
    body: string;
    primaryLabel: string;
    primaryHref: string;
    secondaryLabel: string;
    secondaryHref: string;
  };
}

export interface ProductIndexEntry {
  slug: string;
  category: ProductCategory;
  name: string;
  shortDescription: string;
  openingType?: OpeningType;
  heroImage: string;
  colors: string[];
  priceFrom?: string;
  badges?: string[];
}

export interface ServiceAreaFaq {
  question: string;
  answer: string;
}

export interface ServiceArea {
  slug: string;
  name: string;
  title: string;
  description: string;
  keywords: string[];
  eyebrow: string;
  headline: string;
  body: string;
  bullets: string[];
  faqs: ServiceAreaFaq[];
}

export interface GuideLink {
  href: string;
  label: string;
}

export interface GuideSection {
  heading: string;
  body: string;
}

export interface Guide {
  slug: string;
  title: string;
  description: string;
  keywords: string[];
  eyebrow: string;
  headline: string;
  summary: string;
  updated: string;
  relatedHrefs: GuideLink[];
  sections: GuideSection[];
  faqs: ServiceAreaFaq[];
}

export interface GlassType {
  id: string;
  title: string;
  body: string;
  features: string[];
}

export interface GlassContent {
  seo: { title: string; description: string; keywords: string[] };
  hero: AboutSectionHeading & {
    body: string;
    image: string;
    imageAlt: string;
    imageCaption: string;
  };
  types: AboutSectionHeading & { body: string; items: GlassType[] };
  /** `label` must match a `company.contact.addresses[].label` */
  site: AboutSectionHeading & { body: string; label: string };
  /** Related buying guide linked from the FAQ column. */
  guide: { label: string; href: string };
  faq: AboutSectionHeading & { items: { question: string; answer: string }[] };
  cta: {
    title: string;
    body: string;
    primaryLabel: string;
    primaryHref: string;
    secondaryLabel: string;
    secondaryHref: string;
  };
}
