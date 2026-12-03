"use client";
import Image from "next/image";
import { useCart } from "@/store/cart";

export default function CartDrawer() {
  const open = useCart((s) => s.open);
  const setOpen = useCart((s) => s.setOpen);
  const items = useCart((s) => s.items);
  const remove = useCart((s) => s.remove);
  const qty = useCart((s) => s.qty);
  const subtotal = useCart((s) => s.subtotal());
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} />
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-offwhite p-6 overflow-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="font-display text-2xl font-bold">Your bag</h2>
          <button onClick={() => setOpen(false)}>×</button>
        </div>
        {items.length === 0 ? (
          <div className="text-center text-charcoal mt-20">
            <svg width="60" height="60" viewBox="0 0 60 60" className="mx-auto mb-4"><rect x="10" y="20" width="40" height="25" rx="2" fill="none" stroke="#1A1A1A" strokeWidth="1.5"/></svg>
            <p>Your bag is empty.</p>
          </div>
        ) : (
          <>
            {items.map((it) => (
              <div key={it.id + it.size} className="flex gap-4 border-b border-ink/10 py-4">
                <div className="w-20 h-20 relative bg-warmgrey"><Image src={it.image} alt={it.name} fill className="object-cover" /></div>
                <div className="flex-1">
                  <div className="font-display font-bold">{it.name}</div>
                  <div className="text-xs text-charcoal">UK {it.size} · {it.color}</div>
                  <div className="mt-2 flex items-center gap-2">
                    <button onClick={() => qty(it.id, it.size, it.qty - 1)} className="border border-ink w-7 h-7">-</button>
                    <span>{it.qty}</span>
                    <button onClick={() => qty(it.id, it.size, it.qty + 1)} className="border border-ink w-7 h-7">+</button>
                    <button onClick={() => remove(it.id, it.size)} className="ml-auto text-xs underline">Remove</button>
                  </div>
                </div>
                <div className="font-display">${it.price * it.qty}</div>
              </div>
            ))}
            <div className="mt-6 flex justify-between font-display text-xl font-bold">
              <span>Subtotal</span><span>${subtotal}</span>
            </div>
            <button className="mt-6 w-full bg-ink text-offwhite py-4">Checkout →</button>
          </>
        )}
      </div>
    </div>
  );
}