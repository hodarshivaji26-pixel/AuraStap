import { create } from "zustand";

type Item = { id: string; name: string; price: number; size: string; color: string; qty: number; image: string };

type Cart = {
  items: Item[];
  open: boolean;
  add: (i: Omit<Item, "qty">) => void;
  remove: (id: string, size: string) => void;
  qty: (id: string, size: string, q: number) => void;
  setOpen: (v: boolean) => void;
  count: () => number;
  subtotal: () => number;
};

export const useCart = create<Cart>((set, get) => ({
  items: [],
  open: false,
  add: (i) => set((s) => {
    const ex = s.items.find((x) => x.id === i.id && x.size === i.size);
    if (ex) return { items: s.items.map((x) => x.id === i.id && x.size === i.size ? { ...x, qty: x.qty + 1 } : x) };
    return { items: [...s.items, { ...i, qty: 1 }] };
  }),
  remove: (id, size) => set((s) => ({ items: s.items.filter((x) => !(x.id === id && x.size === size)) })),
  qty: (id, size, q) => set((s) => ({ items: s.items.map((x) => x.id === id && x.size === size ? { ...x, qty: Math.max(1, q) } : x) })),
  setOpen: (v) => set({ open: v }),
  count: () => get().items.reduce((a, b) => a + b.qty, 0),
  subtotal: () => get().items.reduce((a, b) => a + b.price * b.qty, 0),
}));