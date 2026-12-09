import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/lib/seo";
import { Check, Phone } from "lucide-react";

import { FinalCta, PageHero, PHONE_DISPLAY, PHONE_HREF } from "@/components/site";
import { Button } from "@/components/ui/button";
import { products, type Product } from "@/data/products";
import hero from "@/assets/car-audio-controls-touchscreen-display.webp";

export const Route = createFileRoute("/products")({
  head: () => ({ ...seo("/products/", "Products"), meta: [
    { title: "Products | Get Radio Pro" },
    { name: "description", content: "Explore Get Radio Pro's four featured products: satellite radio tuner kit, touchscreen head unit, component speakers and compact subwoofer. Call for compatibility guidance and to purchase." },
    { property: "og:title", content: "Get Radio Pro Products" },
    { property: "og:description", content: "Four featured products with compatibility guidance. Call us to purchase." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: ProductsPage,
});

function List({ title, items, icon = true }: { title: string; items: string[]; icon?: boolean }) {
  return (
    <div>
      <h3 className="label">{title}</h3>
      <ul className="mt-4 grid gap-3">
        {items.map((x) => <li key={x} className="flex gap-3 text-sm leading-6 text-foreground/80">{icon && <Check className="mt-1 size-4 shrink-0 text-primary" />}{x}</li>)}
      </ul>
    </div>
  );
}

function ProductSection({ p, i }: { p: Product; i: number }) {
  return (
    <article id={p.id} className="scroll-mt-28 border-t border-border py-16 lg:py-24">
      <div className="grid gap-10 lg:grid-cols-2 lg:items-stretch lg:gap-16">
        <div className={`image-frame !min-h-0 aspect-[3/2] self-center bg-black ${i % 2 ? "lg:order-2" : ""}`}>
          <img src={p.image} alt={p.imageAlt} loading={i ? "lazy" : undefined} width={1600} height={1200} className="!min-h-0 h-full w-full object-cover" />
        </div>
        <div className="flex flex-col justify-center">
          <p className="label">Product 0{i + 1} · {p.tagline}</p>
          <h2 className="mt-4 font-display text-4xl font-black uppercase leading-none sm:text-6xl">{p.name}</h2>
          <p className="mt-5 text-lg leading-8 text-foreground/90">{p.intro}</p>
          <p className="section-copy !mt-4">{p.description}</p>
          <div className="mt-6 flex flex-wrap gap-2">{p.highlights.map((h) => <span key={h} className="border border-primary/40 px-3 py-1.5 text-xs font-semibold uppercase text-primary">{h}</span>)}</div>
          <Button asChild size="lg" className="mt-8 w-fit"><a href={PHONE_HREF}><Phone className="size-5" /> Call Now to Purchase — {PHONE_DISPLAY}</a></Button>
        </div>
      </div>
      <div className="mt-12 grid gap-10 border border-border bg-card p-6 sm:grid-cols-2 sm:p-10 lg:grid-cols-3">
        <List title="Key features & specifications" items={p.features} />
        <List title="Main benefits" items={p.benefits} />
        <List title="Applications & use cases" items={p.uses} icon={false} />
      </div>
    </article>
  );
}

function ProductsPage() {
  return (
    <main>
      <PageHero eyebrow="Product catalogue" title="Four products. Chosen with care." body="What each product does, what is included, and who it suits. To check compatibility, ask a question or purchase, call us directly." image={hero} imageAlt="Premium in-car audio controls" />
      <nav aria-label="Products" className="border-b border-border bg-card">
        <div className="mx-auto flex max-w-7xl flex-wrap gap-x-8 gap-y-2 px-5 py-4 text-sm font-semibold lg:px-8">
          {products.map((p) => <a key={p.id} href={`#${p.id}`} className="text-muted-foreground hover:text-primary">{p.name}</a>)}
        </div>
      </nav>
      <section className="mx-auto max-w-7xl px-5 lg:px-8">{products.map((p, i) => <ProductSection key={p.id} p={p} i={i} />)}</section>
      <FinalCta />
    </main>
  );
}
