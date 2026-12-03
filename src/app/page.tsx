"use client";
import { useState } from "react";
import Image from "next/image";
import { products } from "@/data/products";

import Nav from "@/components/Nav";
import CartDrawer from "@/components/CartDrawer";
import ProductModal from "@/components/ProductModal";
import Footer from "@/components/Footer";

export default function Home() {
  const [selected, setSelected] = useState<any>(null); // eslint-disable-line @typescript-eslint/no-explicit-any
  return (
    <>
      <Nav />
      <main>
        <section className="relative h-screen w-full overflow-hidden">
          <Image src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1920" alt="shoe" fill className="object-cover" style={{ transform: "scale(1.05)" }} priority />
          <div className="absolute inset-0 bg-black/10" />
          <div className="absolute bottom-20 left-8 md:left-20 max-w-[640px] text-offwhite">
            <p className="text-xs tracking-[0.3em] uppercase mb-4">Fall / Winter 2025</p>
            <h1 className="font-display text-5xl md:text-[96px] leading-[0.95] font-bold">Made to be worn, not replaced.</h1>
            <p className="mt-6 text-base md:text-lg max-w-md">Handcrafted leather. Repairable soles. Built for decades, not seasons.</p>
            <div className="mt-8 flex gap-6 items-center">
              <button className="bg-ink text-offwhite px-6 py-3 text-sm font-medium">Shop the collection →</button>
              <button className="underline underline-offset-4 text-sm">Read our craft</button>
            </div>
          </div>
        </section>

        <section className="py-[120px] px-6 bg-offwhite">
          <div className="max-w-[720px] mx-auto text-center">
            <h2 className="font-display italic text-5xl md:text-[64px]">Three principles. No compromise.</h2>
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-0 border-t border-ink/20">
              {["Handmade","Repairable","Honest pricing"].map((t,i)=>(
                <div key={t} className={`py-8 px-6 ${i>0?"md:border-l border-ink/20":""}`}>
                  <h3 className="font-display text-xl font-bold mb-3">{t}</h3>
                  <p className="text-sm text-charcoal leading-relaxed">We cut, stitch and finish every pair by hand in our workshop. Materials are sourced from tanneries we have visited. Soles are replaceable. Prices reflect cost, not hype.</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-[120px] px-6">
          <h2 className="font-display text-3xl mb-10">Featured</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {products.map((p)=>(
              <div key={p.id} onClick={()=>setSelected(p)} className="border border-ink cursor-pointer bg-offwhite">
                <div className="aspect-square relative bg-warmgrey">
                  <Image src={p.images[0]} alt={p.name} fill className="object-cover" />
                </div>
                <div className="p-4">
                  <div className="font-display text-lg font-bold">{p.name}</div>
                  <div className="text-xs text-charcoal mt-1">{p.material} · {p.colorway}</div>
                  <div className="mt-2 font-display text-lg">${p.price}</div>
                  <div className="flex gap-1 mt-2">{p.colors.map((c,i)=><span key={i} className="w-3 h-3 rounded-full border border-ink/20" style={{background:c}}/>)}</div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
      {selected && <ProductModal product={selected} onClose={()=>setSelected(null)} />}
      <CartDrawer />
    </>
  );
}