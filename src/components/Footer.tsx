export default function Footer() {
  return (
    <footer className="bg-ink text-offwhite py-16 px-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-6xl mx-auto">
        <div><div className="font-display font-bold text-xl">STRIDE</div><p className="text-sm mt-2 text-warmgrey">Made to be worn, not replaced.</p></div>
        <div><h4 className="text-sm font-bold mb-3">Shop</h4><ul className="space-y-1 text-sm text-warmgrey"><li>Men</li><li>Women</li><li>New</li><li>Sale</li></ul></div>
        <div><h4 className="text-sm font-bold mb-3">Care</h4><ul className="space-y-1 text-sm text-warmgrey"><li>Repairs</li><li>Size guide</li><li>Shipping</li><li>Returns</li></ul></div>
        <div><h4 className="text-sm font-bold mb-3">Company</h4><ul className="space-y-1 text-sm text-warmgrey"><li>Craft</li><li>Journal</li><li>Stockists</li><li>Contact</li></ul></div>
      </div>
      <div className="border-t border-offwhite/20 mt-12 pt-6 text-xs text-warmgrey text-center">© 2026 AuraStap · Privacy · Terms · Made with care.</div>
    </footer>
  );
}