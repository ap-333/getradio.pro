import { Link } from "@tanstack/react-router";
import { Menu, Phone, X } from "lucide-react";
import type { ReactNode } from "react";

import getRadioProLogo from "@/assets/get-radio-pro-logo.webp";
import controlsImage from "@/assets/car-audio-controls-touchscreen-display.webp";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const PHONE_DISPLAY = "(888) 710-5965";
export const PHONE_HREF = "tel:+18887105965";

const nav = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/products", label: "Products" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200 bg-white text-slate-900 shadow-sm">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
        <Link to="/" className="flex min-w-0 items-center gap-3" aria-label="Get Radio Pro home">
          <img src={getRadioProLogo} alt="Get Radio Pro" className="h-12 w-auto shrink-0" />
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main navigation">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="text-sm font-semibold text-slate-600 transition-colors hover:text-slate-900"
              activeProps={{ className: "text-primary" }}
              activeOptions={{ exact: item.to === "/" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Button asChild className="hidden lg:inline-flex">
          <a href={PHONE_HREF}><Phone className="size-4" /> {PHONE_DISPLAY}</a>
        </Button>

        <details className="group relative lg:hidden">
          <summary className="grid size-11 cursor-pointer list-none place-items-center border border-slate-200 text-slate-900 [&::-webkit-details-marker]:hidden">
            <Menu className="size-5 group-open:hidden" aria-label="Open menu" />
            <X className="hidden size-5 group-open:block" aria-label="Close menu" />
          </summary>
          <div className="absolute right-0 top-14 w-64 border border-slate-200 bg-white p-3 shadow-2xl">
            {nav.map((item) => (
              <Link key={item.to} to={item.to} className="block border-b border-slate-200 px-3 py-3 text-sm font-semibold last:border-0">
                {item.label}
              </Link>
            ))}
            <Button asChild className="mt-3 w-full"><a href={PHONE_HREF}>Call {PHONE_DISPLAY}</a></Button>
          </div>
        </details>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white text-slate-900">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-[1.25fr_1fr_1fr] lg:px-8">
        <div>
          <div className="flex items-center gap-3 text-slate-900"><img src={getRadioProLogo} alt="Get Radio Pro" className="h-12 w-auto" /></div>
          <p className="mt-4 max-w-md text-sm leading-6 text-slate-600">Satellite radio and car audio equipment, with practical setup and compatibility guidance for your vehicle.</p>
          <a href={PHONE_HREF} className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-primary"><Phone className="size-4" /> {PHONE_DISPLAY}</a>
        </div>
        <div>
          <p className="label !text-slate-900">Navigate</p>
          <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-slate-600">
            {nav.map((item) => <Link key={item.to} to={item.to} className="hover:text-slate-900">{item.label}</Link>)}
          </div>
        </div>
        <div>
          <p className="label !text-slate-900">Policies</p>
          <div className="mt-4 grid gap-2 text-sm text-slate-600">
            <Link to="/privacy-policy">Privacy Policy</Link><Link to="/terms">Terms & Conditions</Link><Link to="/refund-policy">Refund Policy</Link><Link to="/disclaimer">Disclaimer</Link><Link to="/cookie-policy">Cookie Policy</Link>
          </div>
        </div>
      </div>
      <div className="border-t border-slate-200 px-5 py-5 text-center text-xs text-slate-600">© {new Date().getFullYear()} Get Radio Pro. All rights reserved.</div>
    </footer>
  );
}

export function PageHero({ eyebrow, title, body, image, imageAlt }: { eyebrow: string; title: string; body: string; image: string; imageAlt: string }) {
  return (
    <section className="theme-dark relative min-h-[68vh] overflow-hidden pt-36">
      <img src={image} alt={imageAlt} className="absolute inset-0 h-full w-full object-cover" width={1920} height={1280} />
      <div className="absolute inset-0 bg-hero-overlay" />
      <div className="relative mx-auto flex min-h-[calc(68vh-9rem)] max-w-7xl items-end px-5 pb-16 lg:px-8 lg:pb-20">
        <div className="max-w-3xl border-l-2 border-primary pl-6">
          <p className="label">{eyebrow}</p><h1 className="mt-4 font-display text-5xl font-black uppercase leading-[0.94] text-foreground sm:text-7xl">{title}</h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-foreground/80 sm:text-lg">{body}</p>
        </div>
      </div>
    </section>
  );
}

export function FinalCta({ className }: { className?: string }) {
  return (
    <section className={cn("theme-dark relative isolate overflow-hidden", className)}>
      <img src={controlsImage} alt="Premium in-car audio controls" loading="lazy" width={1920} height={1088} className="absolute inset-0 -z-20 h-full w-full object-cover" />
      <div className="absolute inset-0 -z-10 bg-cta-overlay" />
      <div className="mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
        <p className="label">Equipment guidance, one call away</p>
        <h2 className="mt-4 max-w-3xl font-display text-5xl font-black uppercase leading-none text-foreground sm:text-7xl">Ready to Upgrade Your Audio?</h2>
        <p className="mt-5 max-w-xl text-lg leading-8 text-foreground/80">Tell Get Radio Pro what you drive and how you listen. Call for product information, compatibility guidance, and help choosing the right satellite radio or car audio equipment.</p>
        <Button asChild size="lg" className="mt-8"><a href={PHONE_HREF}><Phone className="size-5" /> Call Now — {PHONE_DISPLAY}</a></Button>
      </div>
    </section>
  );
}

export function LegalPage({ title, updated = "October 1, 2026", children }: { title: string; updated?: string; children: ReactNode }) {
  return (
    <main className="mx-auto max-w-4xl px-5 pb-24 pt-36 lg:px-8">
      <p className="label">Legal information</p><h1 className="mt-4 font-display text-5xl font-black uppercase text-foreground sm:text-7xl">{title}</h1>
      <p className="mt-4 text-sm text-muted-foreground">Last updated: {updated}</p>
      <article className="legal-copy mt-12">{children}</article>
    </main>
  );
}