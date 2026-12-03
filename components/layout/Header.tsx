"use client";

import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { trackQuoteClick } from "@/lib/analytics";
import { telHref } from "@/lib/constants";
import type { Navigation } from "@/lib/types";
import { ChevronDown, MegaMenu } from "./MegaMenu";
import { MobileNav } from "./MobileNav";

interface HeaderProps {
  navigation: Navigation;
  companyName: string;
  logo: string;
  whatsapp: string;
  /** Primary phone — first number in `company.contact.phones`. */
  phone: string;
  tagline: string;
}

export function Header({ navigation, companyName, logo, whatsapp, phone, tagline }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 50);
  });

  useEffect(() => {
    if (!megaOpen && !mobileOpen) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMegaOpen(false);
        setMobileOpen(false);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [megaOpen, mobileOpen]);

  const allNavItems: { label: string; href: string; hasMega?: boolean }[] = [
    { label: "Products", href: "/products", hasMega: true },
    ...navigation.main.filter((item) => item.label !== "Products"),
  ];

  const logoClass = "text-navy";

  const linkClass = (active: boolean) =>
    active ? "text-navy" : "text-charcoal/80 hover:text-navy";

  const ctaClass = "bg-navy text-surface hover:bg-charcoal";

  return (
    <>
      <header
        className={`relative sticky top-0 z-30 transition-all duration-500 ${
          scrolled || megaOpen || mobileOpen
            ? "bg-surface/95 backdrop-blur-md shadow-sm"
            : "bg-transparent"
        }`}
        onMouseLeave={() => setMegaOpen(false)}
      >
        <div className="container-content flex items-center justify-between h-16 lg:h-20">
          <Link
            href="/"
            aria-label={`${companyName} — Home`}
            className={`flex items-center transition-colors duration-300 ${logoClass}`}
          >
            <BrandLogo
              name={companyName}
              src={logo}
              priority
              className="text-[1.375rem] lg:text-2xl"
              subClassName="text-charcoal/60"
            />
          </Link>

          <nav className="hidden lg:flex items-center gap-8" aria-label="Main">
            {allNavItems.map((item) =>
              item.hasMega ? (
                <div
                  key={item.href}
                  className="relative flex items-center"
                  onMouseEnter={() => setMegaOpen(true)}
                >
                  <Link
                    href={item.href}
                    className={`relative inline-flex items-center gap-1.5 text-sm font-medium transition-colors duration-300 ${linkClass(pathname.startsWith("/products"))}`}
                    onFocus={() => setMegaOpen(true)}
                    onClick={() => setMegaOpen(false)}
                  >
                    {item.label}
                    {(pathname.startsWith("/products") || megaOpen) && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute -bottom-1 left-0 right-3 h-0.5 bg-gold"
                      />
                    )}
                  </Link>
                  <button
                    type="button"
                    className={`-ml-0.5 p-1 transition-colors ${linkClass(pathname.startsWith("/products"))}`}
                    aria-expanded={megaOpen}
                    aria-haspopup="true"
                    aria-label={megaOpen ? "Close products menu" : "Open products menu"}
                    onClick={() => setMegaOpen((open) => !open)}
                    onFocus={() => setMegaOpen(true)}
                  >
                    <ChevronDown open={megaOpen} />
                  </button>
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative text-sm font-medium transition-colors duration-300 ${linkClass(pathname === item.href)}`}
                  onMouseEnter={() => setMegaOpen(false)}
                >
                  {item.label}
                  {pathname === item.href && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gold"
                    />
                  )}
                </Link>
              )
            )}
            <a
              href={telHref(phone)}
              aria-label={`Call ${phone}`}
              className="inline-flex items-center gap-2 text-sm font-medium text-charcoal/80 transition-colors duration-300 hover:text-navy"
              onMouseEnter={() => setMegaOpen(false)}
            >
              <svg
                viewBox="0 0 24 24"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
                <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
              </svg>
              <span className="hidden xl:inline tabular-nums">{phone}</span>
            </a>
            <span onMouseEnter={() => setMegaOpen(false)}>
              <WhatsAppLink number={whatsapp} buttonClassName="h-10 w-10" />
            </span>
            <Link
              href="/get-quote"
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-colors duration-300 ${ctaClass}`}
              onMouseEnter={() => setMegaOpen(false)}
              onClick={() => trackQuoteClick("header")}
            >
              Get a Quote
            </Link>
          </nav>

          <div className="flex items-center lg:hidden">
            <button
              type="button"
              className="p-2 transition-colors text-charcoal"
              onClick={() => setMobileOpen((open) => !open)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              {mobileOpen ? (
                <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
                  <path d="M6 6l10 10M16 6 6 16" />
                </svg>
              ) : (
                <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                  <path d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        <MegaMenu
          navigation={navigation}
          isOpen={megaOpen}
          onClose={() => setMegaOpen(false)}
        />
      </header>

      <MobileNav
        items={[
          { label: "Products", href: "/products" },
          ...navigation.main.filter((i) => i.label !== "Products"),
        ]}
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        whatsapp={whatsapp}
        phone={phone}
        navigation={navigation}
        companyName={companyName}
        logo={logo}
        tagline={tagline}
      />
    </>
  );
}
