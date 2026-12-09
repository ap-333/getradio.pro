import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, Phone } from "lucide-react";

import dashboardHero from "@/assets/radio-pro-dashboard.jpg";
import listening from "@/assets/radio-pro-listening.jpg";
import speakers from "@/assets/radio-pro-speakers.jpg";
import controls from "@/assets/radio-pro-controls.jpg";
import { FinalCta, PHONE_DISPLAY, PHONE_HREF } from "@/components/site";
import { products } from "@/data/products";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Get Radio Pro | Premium Car Audio & Satellite Radio" },
    { name: "description", content: "Get Radio Pro helps drivers with satellite radio setup, car audio upgrades, acoustic tuning and infotainment assistance." },
    { property: "og:title", content: "Get Radio Pro | Premium Audio. Precision Satellite Radio." },
    { property: "og:description", content: "Professional satellite radio setup and car audio upgrades tailored to your vehicle." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

function Index() {
  const services = [
    ["01", "Satellite Radio", "Setup guidance and practical help for a smoother listening experience."],
    ["02", "Audio Upgrades", "Thoughtful system improvements based on your vehicle and listening goals."],
    ["03", "Speaker & Sound", "Help addressing clarity, balance, bass response, and overall sound quality."],
    ["04", "Radio & Infotainment", "Assistance understanding and improving your in-dash audio experience."],
    ["05", "Troubleshooting", "Straightforward support when audio, controls, or connections are not behaving as expected."],
    ["06", "Personalized Solutions", "Recommendations shaped around how you drive, listen, and use your vehicle."],
  ];
  return (
    <main>
      <section className="theme-dark hero-stage relative flex min-h-[92vh] items-end overflow-hidden pt-40">
        <img src={dashboardHero} alt="Premium car dashboard with integrated infotainment display" width={1920} height={1280} className="hero-image absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="relative mx-auto w-full max-w-7xl px-5 pb-16 lg:px-8 lg:pb-20">
          <div className="max-w-3xl">
            <p className="label reveal">Car audio & satellite radio assistance</p>
            <h1 className="mt-5 font-display text-6xl font-black uppercase leading-[0.88] text-foreground sm:text-8xl lg:text-8xl">Premium Audio.<br /><span className="text-primary">Precision Satellite Radio.</span></h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-foreground/80 sm:text-lg">Professional car audio system upgrades, satellite radio setup, and acoustic tuning tailored for your vehicle.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg"><a href={PHONE_HREF}><Phone className="size-5" /> Call {PHONE_DISPLAY}</a></Button>
              <Button asChild size="lg" variant="outline"><Link to="/services">Explore Services <ArrowRight className="size-5" /></Link></Button>
            </div>
          </div>
          <div className="mt-12 flex max-w-xl items-center gap-5 border-t border-foreground/20 pt-5 text-xs font-semibold uppercase text-foreground/70"><span className="text-primary">Clearer sound</span><span>Better control</span><span>More enjoyable miles</span></div>
        </div>
      </section>

      <section className="section-shell grid items-center gap-10 lg:grid-cols-[1.1fr_.9fr] lg:gap-20">
        <div className="image-frame"><img src={listening} alt="Driver enjoying premium in-car audio" loading="lazy" width={1600} height={1200} /></div>
        <div><p className="label">Upgrade your drive</p><h2 className="section-title">Hear more from every journey.</h2><p className="section-copy">Better in-car audio is not just about volume. It is about clear vocals, balanced sound, easy access to entertainment, and a system that makes sense for your vehicle.</p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">{["Clearer, more balanced listening", "Convenient in-car entertainment", "Modern audio and radio options", "Professional, practical assistance"].map((x) => <li key={x} className="flex gap-3 text-sm text-foreground/80"><Check className="mt-0.5 size-4 shrink-0 text-primary" />{x}</li>)}</ul>
        </div>
      </section>

      <section className="border-y border-border bg-card py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8"><div className="grid gap-8 lg:grid-cols-[.65fr_1.35fr]"><div><p className="label">Services</p><h2 className="section-title">Audio help,<br />tuned to you.</h2><Button asChild variant="outline" className="mt-8"><Link to="/services">View all services <ArrowRight className="size-4" /></Link></Button></div>
          <div className="divide-y divide-border border-y border-border">{services.map(([n, title, body]) => <div key={n} className="group grid gap-3 py-6 sm:grid-cols-[3rem_12rem_1fr] sm:items-center"><span className="text-xs font-bold text-primary">{n}</span><h3 className="font-display text-2xl font-bold uppercase group-hover:text-primary">{title}</h3><p className="text-sm leading-6 text-muted-foreground">{body}</p></div>)}</div></div>
        </div>
      </section>

      <section className="bg-surface py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between"><div><p className="label">Product showcase</p><h2 className="section-title">Our best four.</h2><p className="section-copy">A focused selection of car audio and satellite radio products. Call us to purchase.</p></div>
            <Button asChild variant="outline" size="lg"><Link to="/products">Explore Our Products <ArrowRight className="size-4" /></Link></Button></div>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">{products.map((p) => <article key={p.id} className="group flex flex-col border border-border bg-background">
            <div className="aspect-[16/9] overflow-hidden"><img src={p.image} alt={p.imageAlt} loading="lazy" width={1600} height={900} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" /></div>
            <div className="flex flex-1 flex-col p-6 sm:p-8"><p className="label">{p.highlight}</p><h3 className="mt-3 font-display text-3xl font-black uppercase">{p.name}</h3><p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">{p.short}</p>
              <Button asChild className="mt-6 w-fit"><a href={PHONE_HREF}><Phone className="size-4" /> Call Now</a></Button></div>
          </article>)}</div>
        </div>
      </section>

      <section className="section-shell grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
        <div><p className="label">Built around your drive</p><h2 className="section-title">Start with the vehicle. Then shape the sound.</h2><p className="section-copy">Every cabin, current setup, and listener is different. The right conversation begins with what you have and what you want to improve.</p>
          <ol className="mt-8 border-l border-primary/50">{["Understand your current setup", "Identify the right audio direction", "Help with setup or upgrades", "Keep the assistance straightforward"].map((x, i) => <li key={x} className="flex gap-5 border-b border-border py-4 pl-5"><span className="text-xs font-bold text-primary">0{i+1}</span><span className="text-sm font-semibold">{x}</span></li>)}</ol>
        </div><div className="image-frame tall"><img src={controls} alt="In-car audio controls and display" loading="lazy" width={1920} height={1280} /></div>
      </section>

      <section className="bg-surface py-24"><div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-2 lg:items-center lg:px-8"><div className="image-frame"><img src={speakers} alt="Premium car speaker detail" loading="lazy" width={1600} height={1200} /></div><div><p className="label">The car audio experience</p><h2 className="section-title">Clarity you notice. Balance you feel.</h2><p className="section-copy">A properly configured audio system can bring vocals forward, keep instruments balanced, add satisfying bass, and make your favorite stations and playlists easier to enjoy.</p><div className="mt-10 grid grid-cols-2 gap-px bg-border">{["Clearer vocals", "Balanced sound", "Stronger bass", "Better listening"].map(x => <div key={x} className="bg-surface p-5 font-display text-xl font-bold uppercase">{x}</div>)}</div></div></div></section>

      <section className="section-shell"><div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr]"><div><p className="label">Why choose us</p><h2 className="section-title">Straight answers. Better listening.</h2></div><div className="grid gap-px bg-border sm:grid-cols-2">{["Clear communication", "Vehicle-focused solutions", "Convenient assistance", "Quality-focused improvements", "Customer-oriented service", "Transparent, upfront guidance"].map((x, i) => <div key={x} className="bg-background p-7"><span className="text-xs text-primary">0{i+1}</span><h3 className="mt-5 font-display text-2xl font-bold uppercase">{x}</h3></div>)}</div></div></section>
      <FinalCta />
    </main>
  );
}
