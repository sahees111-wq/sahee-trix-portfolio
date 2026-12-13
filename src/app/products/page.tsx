"use client";

import Link from "next/link";
import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import dFashionProducts from "@/data/dFashionProducts.json";

const products = [
  ["Sublimation Wear","Teamwear / custom print","/images/products/sublimation-wear-hq.jpg","All-over custom printed teamwear for bold, full-surface designs."],
  ["Embroidered Apparel","Apparel / embroidery","/images/products/embroidered-apparel-hq.jpg","Clean embroidered branding for polos, uniforms and everyday apparel."],
  ["Dry-Fit Jackets","Outerwear / teamwear","/images/products/dry-fit-jackets-hq.jpg","Lightweight custom outerwear with athletic styling and branded panels."],
  ["Official / Corporate Wear","Workwear / branding","/images/products/official-corporate-wear-hq.jpg","Professional shirts and coordinated workwear for teams and organisations."],
  ["Sportswear","Performance / custom","/images/products/sportswear-hq.jpg","Custom sports kits designed for teams, clubs and active communities."],
  ["Custom Socks","Accessories / custom","/images/products/custom-socks-hq.jpg","Branded socks with custom colours and artwork for events and teams."],
  ["Custom Caps","Accessories / embroidery","/images/products/custom-caps-hq.jpg","Custom caps finished with embroidered or branded artwork."],
  ["Custom Umbrellas","Accessories / branding","/images/products/custom-umbrellas-hq.jpg","Branded umbrellas for promotions, events and corporate visibility."],
  ["DTF Stickers","Print service / DTF","/images/products/dtf-new.png","Direct-to-film transfers prepared for custom garment application."],
  ["School Tie","Uniform / custom","/images/products/tie-hq-transparent.png","Custom school ties for uniforms, houses and institutional identity."],
  ["Sublimation Print","Print service","/images/products/sublimation-new.jpg","Sublimation printing only, or printing with heat-press application."],
  ["Print + Heat Press","Print service / heat press","/images/products/heatpress-hq-transparent.png","Artwork printed and heat-pressed onto the selected garment or material."],
  ["Embroidery Logo","Branding / embroidery","/images/products/embroidery-logo.png","Custom embroidered logos and patches for apparel, uniforms and branded garments."],
  ["Flag Print","Display / custom print","/images/products/flag-print.png","Custom printed flags for events, teams, promotions and brand visibility."],
  ["Custom Hoodie","Apparel / custom print","/images/products/custom-hoodie.png","Custom hoodies with branded artwork for teams, communities and everyday wear."],
  ["Clothing Size Label","Apparel / finishing","/images/products/size-label.png","Woven and printed size labels for a clean, professional clothing finish."],
  ["Custom Printed Mug","Drinkware / custom print","/images/products/custom-printed-mug.png","Personalised mugs with vibrant custom artwork for gifts, events and brand promotions."],
  ["Custom Book","Print product / custom","/images/products/custom-book.png","Custom books and notebooks for journals, launches, projects and memorable keepsakes."],
  ["Custom Album","Print product / premium","/images/products/custom-album.png","Premium photo and presentation albums made for special moments and brand stories."],
  ["Custom Invitation","Stationery / custom","/images/products/custom-invitation.png","Custom invitation suites for weddings, events, launches and celebrations."],
  ["Visiting Card","Stationery / personal brand","/images/products/visiting-card.png","Professional visiting cards crafted for memorable first introductions."],
  ["Business Card","Stationery / business brand","/images/products/business-card.png","Premium business cards designed to represent your brand with confidence."],
  ["Sublimation Paper Rolls","Print materials / sublimation","/images/products/sublimation-paper-rolls.png","High-quality sublimation paper rolls for sharp, reliable transfer printing."],
  ["Sublimation Fabrics","Print materials / textile","/images/products/sublimation-fabrics.png","Sublimation-ready fabrics for vibrant apparel, displays and custom textile products."],
  ["Custom Garment Materials","Garment materials / custom","/images/products/custom-garment-materials.png","Fabric, trims and material options for custom-made apparel and products."]
] as const;

export default function ProductsPage() {
  return <main className="min-h-screen overflow-x-hidden bg-[#060608] text-zinc-100">
    <header className="sticky top-0 z-30 border-b border-red-500/20 bg-[#060608]/95 px-5 py-4 backdrop-blur-xl sm:px-10">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <Link href="/" className="flex items-center gap-3"><img src="/images/saheetrix-logo-final.png" alt="SAHEETRIX logo" className="saheetrix-logo-image h-9 w-9"/><span className="font-display text-lg">SAHEETRIX</span></Link>
        <Link href="/" className="font-mono text-[10px] uppercase tracking-[.2em] text-zinc-400 hover:text-red-400">Back to portfolio</Link>
      </div>
    </header>
    <section className="relative isolate overflow-hidden border-b border-white/10 bg-plus-pattern px-5 pb-16 pt-24 sm:px-10 sm:pt-32">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_10%,rgba(255,26,38,.25),transparent_34%),radial-gradient(circle_at_15%_100%,rgba(156,16,25,.2),transparent_38%)]" />
      <div aria-hidden className="catalogue-light-streak absolute -left-1/4 top-0 -z-10 h-full w-1/3" />
      <div className="mx-auto flex max-w-7xl flex-col items-center text-center">
        <div className="catalogue-status mb-4 inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-[9px] uppercase tracking-[.2em] text-red-200"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-400 shadow-[0_0_12px_#ff1a26]" /> Made to order / Sri Lanka + worldwide</div>
        <p className="font-mono text-[10px] uppercase tracking-[.28em] text-red-400">SAHEETRIX / PRODUCTS CATALOGUE</p>
        <h1 className="font-display mt-5 max-w-4xl text-5xl uppercase leading-[.9] text-white sm:text-7xl lg:text-8xl">Custom products<span className="text-red-500">.</span></h1>
        <p className="mt-7 max-w-2xl font-mono text-sm leading-7 text-zinc-400">Explore custom apparel, accessories, branded essentials and print services. Contact SAHEETRIX for any product details or custom requirements.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3"><a href="https://wa.me/94754739447?text=Hi%20SAHEETRIX%2C%20I%20want%20to%20enquire%20about%20your%20products." target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-red-600 px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider text-white hover:bg-red-500"><MessageCircle className="h-4 w-4"/> WhatsApp enquiry</a><a href="mailto:saheetrix@gmail.com?subject=SAHEETRIX%20product%20enquiry" className="inline-flex items-center gap-2 border border-white/20 px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider hover:border-red-400"><Mail className="h-4 w-4"/> Email enquiry</a></div>
      </div>
    </section>
    <section className="relative mx-auto max-w-7xl px-5 py-12 sm:px-10">
      <div className="catalogue-grid-head mb-6 flex flex-wrap items-center justify-between gap-3 border-y border-white/10 py-3 font-mono text-[9px] uppercase tracking-[.18em] text-zinc-500">
        <span>Catalogue / {(products.length + dFashionProducts.length).toString().padStart(2, "0")} custom solutions</span><span className="flex items-center gap-2 text-red-300"><i className="h-1.5 w-1.5 rounded-full bg-red-500 shadow-[0_0_12px_#ff1a26]" /> Built for your brief</span>
      </div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {[...products, ...dFashionProducts].map(([name,category,image,description],i)=><article key={`${name}-${i}`} className="catalogue-card group relative overflow-hidden border border-white/10 bg-[#0d0d10]">
        <div className="relative aspect-[1.15] overflow-hidden border-b border-red-500/30 bg-[#08080a] p-3"><div aria-hidden className="catalogue-image-grid absolute inset-0" /><div aria-hidden className="catalogue-orbit absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full border border-red-400/20" /><div aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_50%_10%,rgba(255,26,38,.18),transparent_55%)]" /><img src={image} alt={name} className="product-card-image relative h-full w-full object-contain transition duration-700 sm:group-hover:scale-[1.06]" loading={i < 4 ? "eager" : "lazy"} decoding="async"/><span className="catalogue-card-tag absolute left-3 top-3">Custom order</span><span className="absolute right-3 top-3 font-mono text-[10px] text-red-300">{(i+1).toString().padStart(2, "0")}</span></div>
        <div className="p-5"><p className="font-mono text-[9px] uppercase tracking-[.16em] text-zinc-500">{category}</p><h2 className="font-display mt-3 text-2xl uppercase leading-none text-white">{name}</h2><p className="mt-3 min-h-12 font-mono text-xs leading-5 text-zinc-400">{description}</p><a href={`https://wa.me/94754739447?text=Hi%20SAHEETRIX%2C%20I%20want%20details%20about%20${encodeURIComponent(name)}.`} target="_blank" rel="noreferrer" className="catalogue-card-link mt-5 inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-wider text-red-400">Ask about this product <ArrowUpRight className="h-3.5 w-3.5"/></a></div>
      </article>)}
      </div>
    </section>
  </main>;
}
