"use client";
import { useState } from "react";
import Image from "next/image";
import { useCart } from "@/store/cart";

export default function ProductModal({ product, onClose }: { product: any; onClose: () => void }) { // eslint-disable-line @typescript-eslint/no-explicit-any
  const [img, setImg] = useState(0);
  const [size, setSize] = useState("9");
  const add = useCart((s) => s.add);
  const setOpen = useCart((s) => s.setOpen);
  return (
    <div className="fixed inset-0 z-50 bg-offwhite overflow-auto">
      <button className="absolute top-4 right-6 text-3xl" onClick={onClose}>×</button>
      <div className="grid md:grid-cols-2 gap-8 p-8 max-w-6xl mx-auto">
        <div>
          <div className="aspect-square relative bg-warmgrey">
            <Image src={product.images[img]} alt={product.name} fill className="object-cover" />
          </div>
          <div className="flex gap-2 mt-4">
            {product.images.map((im: string, i: number) => (
              <button key={i} onClick={() => setImg(i)} className="w-20 h-20 relative border border-ink">
                <Image src={im} alt="" fill className="object-cover" />
              </button>
            ))}
          </div>
        </div>
        <div>
          <h2 className="font-display text-3xl font-bold">{product.name}</h2>
          <div className="mt-2 text-lg font-display">${product.price}</div>
          <div className="text-sm text-charcoal mt-1">{product.colorway}</div>
          <div className="mt-6">
            <div className="text-xs uppercase tracking-widest mb-2">Size (UK)</div>
            <div className="flex flex-wrap gap-2">
              {[5,6,7,8,9,10,11,12,13].map((s) => (
                <button key={s} onClick={() => setSize(String(s))} className={`w-12 h-10 border border-ink text-sm ${size === String(s) ? "bg-ink text-offwhite" : ""}`}>{s}</button>
              ))}
            </div>
          </div>
          <button onClick={() => { add({ id: product.id, name: product.name, price: product.price, size, color: product.colorway, image: product.images[0] }); setOpen(true); onClose(); }} className="mt-8 w-full bg-ink text-offwhite py-4 font-medium">Add to bag →</button>
          <div className="mt-4 text-sm text-charcoal">Free repairs for life</div>
          <details className="mt-6 border-t border-ink/20 pt-4"><summary className="cursor-pointer font-display font-bold">Materials</summary><p className="text-sm text-charcoal mt-2">Vegetable-tanned leather, leather lining, rubber sole.</p></details>
          <details className="border-t border-ink/20 pt-4"><summary className="cursor-pointer font-display font-bold">Fit</summary><p className="text-sm text-charcoal mt-2">Our lasts run slightly narrow — size up if between sizes.</p></details>
          <details className="border-t border-ink/20 pt-4"><summary className="cursor-pointer font-display font-bold">Care</summary><p className="text-sm text-charcoal mt-2">Brush, condition, store with shoe trees.</p></details>
        </div>
      </div>
    </div>
  );
}