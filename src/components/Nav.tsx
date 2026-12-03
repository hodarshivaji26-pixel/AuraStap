"use client";
import { useState } from "react";
import { useCart } from "@/store/cart";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const count = useCart((s) => s.items.reduce((a,b)=>a+b.qty,0));
  const setOpenCart = useCart((s)=>s.setOpen);
  return (
    <nav className="sticky top-0 z-40 bg-offwhite border-b border-ink">
      <div className="flex items-center justify-between px-6 h-16">
        <div className="flex items-center gap-2">
          <span className="font-display font-bold text-[20px]">STRIDE</span>
          <span className="text-[10px] tracking-widest uppercase text-charcoal">EST. 1998</span>
        </div>
        <div className="hidden md:flex gap-8 text-sm">
          {["Men","Women","New","Craft","Journal"].map(l=><a key={l} href="#" className="hover:underline">{l}</a>)}
        </div>
        <div className="flex items-center gap-4 text-sm">
          <button>Search</button>
          <button>Account</button>
          <button onClick={()=>setOpenCart(true)}>Cart ({count})</button>
          <button className="md:hidden" onClick={()=>setOpen(true)}>Menu</button>
        </div>
      </div>
      {open && (
        <div className="fixed inset-0 bg-offwhite z-50 flex flex-col p-8">
          <button className="self-end text-3xl" onClick={()=>setOpen(false)}>×</button>
          {["Men","Women","New","Craft","Journal"].map(l=><a key={l} className="font-display text-5xl font-bold py-4" href="#">{l}</a>)}
        </div>
      )}
    </nav>
  );
}