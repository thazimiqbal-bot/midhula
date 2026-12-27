import { useEffect, useState } from "react";
import logo from "../assets/brand/logo.png";
import { Menu, X, ShoppingBag } from "lucide-react";

interface Props {
  cartCount: number;
  onCartOpen: () => void;
  onNavigate: (id: string) => void;
}

const LINKS = [
  { label: "Home", id: "home" },
  { label: "Shop", id: "shop" },
  { label: "Collections", id: "collections" },
  { label: "Our Story", id: "story" },
  { label: "Contact", id: "contact" },
];

export default function Navbar({ cartCount, onCartOpen, onNavigate }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      if (y <= 120) setHidden(false);
      else if (y > lastY + 6) setHidden(true);
      else if (y < lastY - 6) setHidden(false);
      if (Math.abs(y - lastY) > 6) lastY = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id: string) => {
    setActive(id);
    setOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${hidden && !open ? "-translate-y-full" : "translate-y-0"} ${
        scrolled
          ? "bg-[#141a14]/95 backdrop-blur-md shadow-[0_1px_0_rgba(245,241,232,0.08)]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8">
        {/* Logo */}
        <button
          onClick={() => go("home")}
          className="flex items-center gap-3 text-left"
          aria-label="Midhula Farm Hut — home"
        >
          <img src={logo} alt="" className="h-10 w-10 rounded-full object-cover" />
          <span className="leading-tight">
            <span className="block font-display text-[15px] font-medium tracking-[0.18em] text-[#f5f1e8] sm:text-base">
              MIDHULA
            </span>
            <span className="block text-[10px] font-medium tracking-[0.34em] text-[#f5f1e8]/70">
              FARM HUT
            </span>
          </span>
        </button>

        {/* Desktop links */}
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {LINKS.map((l) => (
            <button
              key={l.id}
              onClick={() => go(l.id)}
              className={`link-line text-[13px] font-medium tracking-[0.14em] uppercase transition-colors ${
                active === l.id ? "active text-[#f5f1e8]" : "text-[#f5f1e8]/70 hover:text-[#f5f1e8]"
              }`}
            >
              {l.label}
            </button>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={onCartOpen}
            className="relative flex h-11 w-11 items-center justify-center text-[#f5f1e8] transition-colors hover:bg-white/10"
            aria-label={`Open cart, ${cartCount} items`}
          >
            <ShoppingBag className="h-5 w-5" strokeWidth={1.5} />
            {cartCount > 0 && (
              <span className="absolute right-1 top-1 flex h-5 min-w-5 items-center justify-center bg-[#b87333] px-1 text-[11px] font-semibold text-white">
                {cartCount}
              </span>
            )}
          </button>
          <button
            onClick={() => setOpen((v) => !v)}
            className="flex h-11 w-11 items-center justify-center text-[#f5f1e8] hover:bg-white/10 lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`overflow-hidden bg-[#141a14] transition-all duration-500 lg:hidden ${
          open ? "max-h-96 border-t border-white/10" : "max-h-0"
        }`}
      >
        <nav className="flex flex-col px-5 py-4" aria-label="Mobile">
          {LINKS.map((l) => (
            <button
              key={l.id}
              onClick={() => go(l.id)}
              className={`border-b border-white/10 py-3.5 text-left text-sm font-medium tracking-[0.14em] uppercase last:border-0 ${
                active === l.id ? "text-[#f5f1e8]" : "text-[#f5f1e8]/70"
              }`}
            >
              {l.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
