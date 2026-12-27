import { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { CATEGORIES, PRODUCTS, type Category, type Product } from "../data/products";
import ProductCard from "./ProductCard";
import { useRevealRoot } from "../hooks/useReveal";

interface Props {
  filter: "All" | Category;
  onFilterChange: (c: "All" | Category) => void;
  onAdd: (p: Product) => void;
  onView: (p: Product) => void;
}

type Sort = "featured" | "price-asc" | "price-desc" | "name";

export default function Shop({ filter, onFilterChange, onAdd, onView }: Props) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<Sort>("featured");
  const [pageSize, setPageSize] = useState(12);
  const ref = useRevealRoot<HTMLDivElement>();

  const [prevKey, setPrevKey] = useState("");
  const key = `${filter}|${query}|${sort}`;
  if (key !== prevKey) {
    setPrevKey(key);
    setPageSize(12);
  }

  const filtered = useMemo(() => {
    let list = PRODUCTS.filter((p) => filter === "All" || p.category === filter);
    const q = query.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.short.toLowerCase().includes(q)
      );
    }
    switch (sort) {
      case "price-asc":
        return [...list].sort((a, b) => a.price - b.price);
      case "price-desc":
        return [...list].sort((a, b) => b.price - a.price);
      case "name":
        return [...list].sort((a, b) => a.name.localeCompare(b.name));
      default:
        return list;
    }
  }, [filter, query, sort]);

  const visible = filtered.slice(0, pageSize);

  return (
    <section id="shop" className="bg-[#ede6d6] py-20 sm:py-28">
      <div ref={ref} className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="reveal mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-3 flex items-center gap-3 text-[11px] font-semibold tracking-[0.34em] text-[#b87333] uppercase">
              <span className="inline-block h-px w-10 bg-[#b87333]" aria-hidden="true" />
              The Shop
            </p>
            <h2 className="font-display text-4xl font-light leading-tight text-[#141a14] sm:text-5xl">
              Featured <em className="italic">products.</em>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#141a14]/60">
            Browse, search and filter the collection. Prices and availability
            are shown as listed — confirm live stock on WhatsApp before you
            order.
          </p>
        </div>

        {/* Controls */}
        <div className="reveal mb-8 flex flex-col gap-3 lg:flex-row lg:items-center">
          <label className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#141a14]/40" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              type="search"
              placeholder="Search guppies, mollies, goldfish…"
              className="w-full border border-[#141a14]/20 bg-white py-3 pl-10 pr-4 text-sm text-[#141a14] placeholder:text-[#141a14]/40 focus:border-[#141a14] focus:outline-none"
              aria-label="Search products"
            />
          </label>
          <label className="flex items-center gap-2 border border-[#141a14]/20 bg-white px-3 py-1.5">
            <SlidersHorizontal className="h-4 w-4 text-[#141a14]/50" />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="bg-transparent py-2 text-sm text-[#141a14] focus:outline-none"
              aria-label="Sort products"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name">Name A–Z</option>
            </select>
          </label>
        </div>

        {/* Category pills */}
        <div className="reveal mb-10 flex flex-wrap gap-2" role="tablist" aria-label="Filter by category">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={filter === c}
              onClick={() => onFilterChange(c)}
              className={`px-4 py-2.5 text-[12px] font-semibold tracking-[0.12em] uppercase transition-colors ${
                filter === c
                  ? "bg-[#141a14] text-[#f5f1e8]"
                  : "border border-[#141a14]/25 bg-transparent text-[#141a14]/70 hover:border-[#141a14] hover:text-[#141a14]"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="border border-dashed border-[#141a14]/25 bg-white/50 px-6 py-16 text-center">
            <p className="font-display text-2xl text-[#141a14]">Nothing found.</p>
            <p className="mt-2 text-sm text-[#141a14]/60">
              Try a different search term or category.
            </p>
            <button
              onClick={() => {
                setQuery("");
                onFilterChange("All");
              }}
              className="mt-5 bg-[#141a14] px-5 py-3 text-[12px] font-semibold tracking-[0.14em] text-[#f5f1e8] uppercase hover:bg-[#2e3a2e]"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {visible.map((p) => (
              <ProductCard key={p.id} product={p} onAdd={onAdd} onView={onView} />
            ))}
          </div>
        )}

        {filtered.length > visible.length && (
          <div className="mt-10 flex justify-center">
            <button
              onClick={() => setPageSize((n) => n + 12)}
              className="border border-[#141a14] px-8 py-3.5 text-[12px] font-semibold tracking-[0.16em] text-[#141a14] uppercase transition-colors hover:bg-[#141a14] hover:text-[#f5f1e8]"
            >
              Load more
            </button>
          </div>
        )}

        <p className="mt-8 text-center text-xs leading-relaxed text-[#141a14]/50">
          Showing {visible.length} of {filtered.length} products · Prices are per pair unless stated.
          Enquire on WhatsApp to confirm stock before ordering.
        </p>
      </div>
    </section>
  );
}
