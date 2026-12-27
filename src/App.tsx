import { useCallback, useEffect, useMemo, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Collections from "./components/Collections";
import Shop from "./components/Shop";
import Story from "./components/Story";
import Gallery from "./components/Gallery";
import Experience from "./components/Experience";
import Footer from "./components/Footer";
import CartDrawer, { type CartItem } from "./components/CartDrawer";
import ProductModal from "./components/ProductModal";
import CheckoutModal from "./components/CheckoutModal";
import { PRODUCTS, type Category, type Product } from "./data/products";

const CART_KEY = "midhula-cart-v1";

function loadCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as { id: string; qty: number }[];
    return parsed
      .map((p) => {
        const product = PRODUCTS.find((x) => x.id === p.id);
        return product ? { product, qty: Math.max(1, p.qty) } : null;
      })
      .filter((x): x is CartItem => x !== null);
  } catch {
    return [];
  }
}

const VALUES = ["Farm-raised", "Guppies", "Mollies & Platies", "Goldfish", "Fish Food", "Thrissur · Kerala", "Packed by hand"];

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(loadCart);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [detail, setDetail] = useState<Product | null>(null);
  const [filter, setFilter] = useState<"All" | Category>("All");
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart.map((i) => ({ id: i.product.id, qty: i.qty }))));
    } catch {
      /* storage unavailable — cart still works in-memory */
    }
  }, [cart]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  // Lock body scroll when overlays are open
  useEffect(() => {
    const locked = cartOpen || checkoutOpen || detail !== null;
    document.body.style.overflow = locked ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [cartOpen, checkoutOpen, detail]);

  const cartCount = useMemo(() => cart.reduce((s, i) => s + i.qty, 0), [cart]);

  const addToCart = useCallback((p: Product, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.product.id === p.id);
      if (existing) {
        return prev.map((i) => (i.product.id === p.id ? { ...i, qty: i.qty + qty } : i));
      }
      return [...prev, { product: p, qty }];
    });
    setToast(`${p.name} added to cart`);
  }, []);

  const updateQty = useCallback((id: string, qty: number) => {
    setCart((prev) =>
      qty <= 0
        ? prev.filter((i) => i.product.id !== id)
        : prev.map((i) => (i.product.id === id ? { ...i, qty } : i))
    );
  }, []);

  const removeItem = useCallback((id: string) => {
    setCart((prev) => prev.filter((i) => i.product.id !== id));
  }, []);

  const scrollTo = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const selectCollection = useCallback(
    (c: Category) => {
      setFilter(c);
      scrollTo("shop");
    },
    [scrollTo]
  );

  return (
    <div className="min-h-screen bg-[#f5f1e8]">
      <a
        href="#shop"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-[#141a14] focus:px-4 focus:py-2 focus:text-sm focus:text-[#f5f1e8]"
      >
        Skip to shop
      </a>

      <Navbar cartCount={cartCount} onCartOpen={() => setCartOpen(true)} onNavigate={scrollTo} />

      <main>
        <Hero onExplore={() => scrollTo("shop")} onStory={() => scrollTo("story")} />

        {/* Values marquee */}
        <div className="overflow-hidden border-b border-[#141a14]/10 bg-[#141a14] py-3.5" aria-hidden="true">
          <div className="marquee-track flex w-max items-center gap-10 whitespace-nowrap">
            {[...VALUES, ...VALUES].map((v, i) => (
              <span key={i} className="flex items-center gap-10 text-[11px] font-semibold tracking-[0.3em] text-[#f5f1e8]/70 uppercase">
                {v}
                <span className="inline-block h-1.5 w-1.5 rotate-45 bg-[#b87333]" />
              </span>
            ))}
          </div>
        </div>

        <Collections onSelect={selectCollection} />

        <Shop filter={filter} onFilterChange={setFilter} onAdd={(p) => addToCart(p, 1)} onView={setDetail} />

        <Story />

        <Gallery />

        <Experience />
      </main>

      <Footer onNavigate={scrollTo} />

      {/* Floating WhatsApp */}
      <a
        href="https://wa.me/918129120437?text=Hello%20Midhula%20Farm%20Hut%2C%20I%27d%20like%20to%20enquire%20about%20your%20products."
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-5 right-5 z-40 flex items-center gap-2 bg-[#25D366] px-4 py-3 text-[12px] font-semibold tracking-[0.1em] text-[#0b2e1a] uppercase shadow-lg transition-transform hover:scale-[1.03]"
        aria-label="Chat on WhatsApp"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M17.5 14.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.48-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.5 0 1.47 1.07 2.9 1.22 3.1.15.2 2.1 3.2 5.1 4.49.71.3 1.27.49 1.7.63.72.23 1.37.2 1.89.12.58-.09 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35M12.04 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.9-9.88a9.83 9.83 0 0 1 6.99 2.9 9.82 9.82 0 0 1 2.9 7c0 5.45-4.44 9.87-9.9 9.87M20.5 3.5A11.8 11.8 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.9 11.9 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.9 0-3.18-1.24-6.16-3.44-8.4" />
        </svg>
        WhatsApp
      </a>

      {/* Toast */}
      <div
        className={`fixed bottom-5 left-5 z-50 flex items-center gap-2 bg-[#141a14] px-4 py-3 text-sm text-[#f5f1e8] shadow-xl transition-all duration-500 ${
          toast ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
        }`}
        role="status"
        aria-live="polite"
      >
        <CheckCircle2 className="h-4 w-4 text-[#e8c9a8]" />
        {toast}
      </div>

      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={updateQty}
        onRemove={removeItem}
        onCheckout={() => {
          setCartOpen(false);
          setCheckoutOpen(true);
        }}
      />

      <ProductModal product={detail} onClose={() => setDetail(null)} onAdd={(p, q) => addToCart(p, q)} />

      <CheckoutModal
        open={checkoutOpen}
        items={cart}
        onClose={() => setCheckoutOpen(false)}
        onPlaced={() => setCart([])}
      />
    </div>
  );
}
