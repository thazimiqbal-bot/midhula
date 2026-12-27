import { useEffect, useState } from "react";
import { X, Minus, Plus, Check, Leaf } from "lucide-react";
import { availability, formatINR, type Product } from "../data/products";

interface Props {
  product: Product | null;
  onClose: () => void;
  onAdd: (p: Product, qty: number) => void;
}

export default function ProductModal({ product, onClose, onAdd }: Props) {
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setQty(1);
  }, [product]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (product) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [product, onClose]);

  if (!product) return null;
  const av = availability(product.stock);

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-label={product.name}>
      <div onClick={onClose} className="absolute inset-0 bg-black/65 backdrop-blur-[2px]" />
      <div className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto bg-[#f5f1e8] shadow-2xl">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center bg-[#141a14] text-[#f5f1e8] hover:bg-[#2e3a2e]"
          aria-label="Close product details"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid md:grid-cols-2">
          <div className="relative">
            <img src={product.image} alt={product.imageAlt} className="h-64 w-full object-cover md:h-full md:min-h-[520px]" />
            <span
              className={`absolute left-4 top-4 px-2.5 py-1 text-[10px] font-semibold tracking-[0.16em] uppercase ${
                av.tone === "ok" ? "bg-[#2e3a2e] text-[#f5f1e8]" : av.tone === "low" ? "bg-[#b87333] text-white" : "bg-[#ede6d6] text-[#141a14]"
              }`}
            >
              {av.label}
            </span>
          </div>

          <div className="flex flex-col p-6 sm:p-8">
            <p className="text-[11px] font-semibold tracking-[0.28em] text-[#b87333] uppercase">
              {product.category}{product.size ? ` · ${product.size}` : ""}
            </p>
            <h2 className="mt-2 font-display text-3xl font-light leading-tight text-[#141a14] sm:text-4xl">{product.name}</h2>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-2xl font-semibold text-[#141a14]">{formatINR(product.price)}{product.unit ? <span className="ml-1 text-sm font-normal text-[#141a14]/50">{product.unit}</span> : null}</span>
              {product.compareAt && <span className="text-base text-[#141a14]/40 line-through">{formatINR(product.compareAt)}</span>}
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#141a14]/70">{product.description}</p>

            <div className="mt-6 border border-[#d9d2c2] bg-white p-4">
              <p className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.22em] text-[#141a14] uppercase">
                <Leaf className="h-4 w-4 text-[#2e3a2e]" /> Care &amp; guidance
              </p>
              <ul className="mt-3 space-y-1.5">
                {product.care.map((c) => (
                  <li key={c} className="flex gap-2 text-[13px] text-[#141a14]/70">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2e3a2e]" /> {c}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex items-center gap-3">
              <div className="flex items-center border border-[#141a14]/25">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="flex h-12 w-11 items-center justify-center hover:bg-[#ede6d6]"
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-10 text-center font-semibold">{qty}</span>
                <button
                  onClick={() => setQty((q) => q + 1)}
                  className="flex h-12 w-11 items-center justify-center hover:bg-[#ede6d6]"
                  aria-label="Increase quantity"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
              <button
                onClick={() => {
                  onAdd(product, qty);
                  onClose();
                }}
                className="flex-1 bg-[#141a14] py-3.5 text-[13px] font-semibold tracking-[0.14em] text-[#f5f1e8] uppercase transition-colors hover:bg-[#2e3a2e]"
              >
                Add to Cart · {formatINR(product.price * qty)}
              </button>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-[#141a14]/50">
              No online payment — we confirm availability, delivery and payment personally on WhatsApp after checkout.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
