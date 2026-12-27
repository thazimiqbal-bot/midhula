import { Plus, Eye } from "lucide-react";
import { availability, formatINR, type Product } from "../data/products";

interface Props {
  product: Product;
  onAdd: (p: Product) => void;
  onView: (p: Product) => void;
}

export default function ProductCard({ product, onAdd, onView }: Props) {
  const av = availability(product.stock);

  return (
    <article className="group flex flex-col border border-[#d9d2c2] bg-white">
      <div className="img-zoom relative overflow-hidden">
        <button onClick={() => onView(product)} className="block w-full" aria-label={`View details for ${product.name}`}>
          <img
            src={product.image}
            alt={product.imageAlt}
            loading="lazy"
            className="aspect-[4/3] w-full object-cover"
          />
        </button>
        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          {product.badge && (
            <span className="bg-[#141a14] px-2.5 py-1 text-[10px] font-semibold tracking-[0.16em] text-[#f5f1e8] uppercase">
              {product.badge}
            </span>
          )}
          <span
            className={`px-2.5 py-1 text-[10px] font-semibold tracking-[0.16em] uppercase ${
              av.tone === "ok"
                ? "bg-[#2e3a2e] text-[#f5f1e8]"
                : av.tone === "low"
                  ? "bg-[#b87333] text-white"
                  : "bg-[#ede6d6] text-[#141a14]"
            }`}
          >
            {av.label}
          </span>
        </div>
        {product.size && (
          <span className="absolute bottom-3 right-3 bg-black/55 px-2 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
            {product.size}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-[10px] font-semibold tracking-[0.24em] text-[#b87333] uppercase">{product.category}</p>
        <h3 className="mt-1.5 font-display text-xl font-normal leading-snug text-[#141a14]">{product.name}</h3>
        <p className="mt-2 flex-1 text-[13px] leading-relaxed text-[#141a14]/60">{product.short}</p>

        <div className="mt-4 flex items-baseline gap-2">
          <span className="text-lg font-semibold text-[#141a14]">{formatINR(product.price)}{product.unit ? <span className="ml-1 text-xs font-normal text-[#141a14]/50">{product.unit}</span> : null}</span>
          {product.compareAt && (
            <span className="text-sm text-[#141a14]/40 line-through">{formatINR(product.compareAt)}</span>
          )}
        </div>

        <div className="mt-4 flex gap-2">
          <button
            onClick={() => onAdd(product)}
            className="flex flex-1 items-center justify-center gap-1.5 bg-[#141a14] px-3 py-3 text-[12px] font-semibold tracking-[0.12em] text-[#f5f1e8] uppercase transition-colors hover:bg-[#2e3a2e]"
            aria-label={`Add ${product.name} to cart`}
          >
            <Plus className="h-4 w-4" /> Add to Cart
          </button>
          <button
            onClick={() => onView(product)}
            className="flex items-center justify-center gap-1.5 border border-[#141a14]/25 px-3 py-3 text-[12px] font-semibold tracking-[0.12em] text-[#141a14] uppercase transition-colors hover:border-[#141a14] hover:bg-[#141a14] hover:text-[#f5f1e8]"
            aria-label={`View details for ${product.name}`}
          >
            <Eye className="h-4 w-4" /> Details
          </button>
        </div>
      </div>
    </article>
  );
}
