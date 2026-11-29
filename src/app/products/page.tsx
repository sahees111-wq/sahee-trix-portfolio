"use client";

import Link from "next/link";
import { ArrowUpRight, MessageCircle, Mail } from "lucide-react";

const products = [
  { name: "Sublimation Wear", category: "Teamwear / custom print", image: "/images/products/sublimation-wear-hq.jpg", description: "All-over custom printed teamwear for bold, full-surface designs." },
  { name: "Embroidered Apparel", category: "Apparel / embroidery", image: "/images/products/embroidered-apparel-hq.jpg", description: "Clean embroidered branding for polos, uniforms and everyday apparel." },
  { name: "Dry-Fit Jackets", category: "Outerwear / teamwear", image: "/images/products/dry-fit-jackets-hq.jpg", description: "Lightweight custom outerwear with athletic styling and branded panels." },
  { name: "Official / Corporate Wear", category: "Workwear / branding", image: "/images/products/official-corporate-wear-hq.jpg", description: "Professional shirts and coordinated workwear for teams and organisations." },
  { name: "Sportswear", category: "Performance / custom", image: "/images/products/sportswear-hq.jpg", description: "Custom sports kits designed for teams, clubs and active communities." },
  { name: "Custom Socks", category: "Accessories / custom", image: "/images/products/custom-socks-hq.jpg", description: "Branded socks with custom colours and artwork for events and teams." },
  { name: "Custom Caps", category: "Accessories / embroidery", image: "/images/products/custom-caps-hq.jpg", description: "Custom caps finished with embroidered or branded artwork." },
  { name: "Custom Umbrellas", category: "Accessories / branding", image: "/images/products/custom-umbrellas-hq.jpg", description: "Branded umbrellas for promotions, events and corporate visibility." },
  { name: "DTF Stickers", category: "Print service / DTF", image: "https://raw.githubusercontent.com/sahees111-wq/sahee-trix-portfolio/387d9d7b6f5b0d985dea53bbbf9ee62f940b8091/public/images/products/dtf-stickers-original.jpg", description: "Direct-to-film transfers prepared for custom garment application." },
  { name: "School Tie", category: "Uniform / custom", image: "/images/products/school-tie-hq.jpg", description: "Custom school ties for uniforms, houses and institutional identity." },
  { name: "Sublimation Print", category: "Print service", image: "https://raw.githubusercontent.com/sahees111-wq/sahee-trix-portfolio/387d9d7b6f5b0d985dea53bbbf9ee62f940b8091/public/images/products/sublimation-print-original.jpg", description: "Sublimation printing only, or printing with heat-press application." },
  { name: "Print + Heat Press", category: "Print service / heat press", image: "/images/products/print-heatpress-hq.jpg", description: "Artwork printed and heat-pressed onto the selected garment or material." },
];

export default function ProductsPage() {
  return (
    <main className="min-h-screen bg-[#060608] text-zinc-100">
      <header className="sticky top-0 z-30 border-b border-red-500/20 bg-[#060608]/90 px-5 py-4 backdrop-blur-xl sm:px-10">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <img src="/images/saheetrix-logo.svg" alt="SAHEETRIX" className="saheetrix-logo-image h-9 w-9" />
            <span className="font-display text-lg tracking-tight">SAHEETRIX</span>
          </Link>
          <Link href="/" className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400 transition hover:text-red-400">Back to portfolio</Link>
        </div>
      </header>
      <section className="relative overflow-hidden border-b border-white/10 bg-plus-pattern px-5 pb-16 pt-24 sm:px-10 sm:pt-32">
        <div className="mx-auto max-w-7xl">
          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-red-400">SAHEETRIX / PRODUCTS CATALOGUE</p>
          <h1 className="font-display mt-5 max-w-4xl text-5xl uppercase leading-[0.9] text-white sm:text-7xl lg:text-8xl">Custom apparel<span className="text-red-500">.</span></h1>
          <p className="mt-7 max-w-2xl font-mono text-sm leading-7 text-zinc-400">Explore custom apparel, accessories and print services. Product details are available for enquiries — contact SAHEETRIX through WhatsApp or email.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="https://wa.me/94754739447?text=Hi%20SAHEETRIX%2C%20I%20want%20to%20enquire%20about%20your%20products." target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-red-600 px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider text-white transition hover:bg-red-500"><MessageCircle className="h-4 w-4" /> WhatsApp enquiry</a>
            <a href="mailto:saheetrix@gmail.com?subject=SAHEETRIX%20product%20enquiry" className="inline-flex items-center gap-2 border border-white/20 px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider text-white transition hover:border-red-400 hover:text-red-300"><Mail className="h-4 w-4" /> Email enquiry</a>
          </div>
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-5 px-5 py-12 sm:grid-cols-2 sm:px-10 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((product, index) => (
          <article key={product.name} className="group relative overflow-hidden border border-white/10 bg-[#0d0d10] transition duration-500 hover:-translate-y-2 hover:border-red-500/60 hover:shadow-[0_20px_55px_-20px_rgba(255,26,38,.7)]">
            <div className="relative aspect-[1.15] overflow-hidden border-b border-red-500/30 bg-[#08080a] p-3">
              <div className="absolute inset-0 bg-gradient-to-br from-red-950/50 via-transparent to-black/40 opacity-80" />
              <img src={product.image} alt={product.name} className="relative h-full w-full object-contain transition duration-500 group-hover:scale-105" />
              <span className="absolute right-3 top-3 font-mono text-[10px] text-red-400">0{index + 1}</span>
            </div>
            <div className="p-5">
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-zinc-500">{product.category}</p>
              <h2 className="font-display mt-3 text-2xl uppercase leading-none text-white">{product.name}</h2>
              <p className="mt-3 min-h-12 font-mono text-xs leading-5 text-zinc-400">{product.description}</p>
              <a href={`https://wa.me/94754739447?text=Hi%20SAHEETRIX%2C%20I%20want%20details%20about%20${encodeURIComponent(product.name)}.`} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-wider text-red-400 transition group-hover:text-red-300">Ask about this product <ArrowUpRight className="h-3.5 w-3.5" /></a>
            </div>
          </article>
        ))}
      </section>
      <footer className="border-t border-white/10 px-5 py-10 text-center sm:px-10"><p className="font-mono text-xs text-zinc-500">Custom work • product details on request • SAHEETRIX</p></footer>
    </main>
  );
}
