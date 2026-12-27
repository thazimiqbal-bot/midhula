import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useRevealRoot } from "../hooks/useReveal";

import farmPonds from "../assets/farm/farm-ponds.webp";
import farmNeon from "../assets/farm/farm-neon.webp";
import farmUnnamed from "../assets/farm/farm-unnamed.webp";
import insta1 from "../assets/farm/insta-1.webp";
import insta3 from "../assets/farm/insta-3.webp";
import insta4 from "../assets/farm/insta-4.webp";
import dumboEar from "../assets/farm/dumbo-ear-guppy.webp";
import ribbonTail from "../assets/farm/ribbon-tail-guppy.webp";
import deltaTail from "../assets/farm/delta-tail-guppy.webp";
import endler from "../assets/farm/endler-guppy.webp";
import ryukin from "../assets/farm/ryukin-goldfish.webp";
import blackMolly from "../assets/farm/black-molly.webp";

interface GalleryItem {
  src: string;
  alt: string;
  caption: string;
}

// Photos from the farm and its stock. Promotional posters and personal photos are left out.
const ITEMS: GalleryItem[] = [
  { src: farmPonds, alt: "Blue-lined ponds at Midhula Farm Hut", caption: "The ponds" },
  { src: dumboEar, alt: "Dumbo ear guppy with large pectoral fins", caption: "Dumbo ear guppy" },
  { src: farmNeon, alt: "Indoor rearing tanks lit with a neon sign", caption: "Rearing house" },
  { src: ribbonTail, alt: "Ribbon tail guppy with long flowing tail", caption: "Ribbon tail guppy" },
  { src: farmUnnamed, alt: "Green shade house over the farm's tanks", caption: "Shade house" },
  { src: deltaTail, alt: "Delta tail guppy with a broad fan-shaped tail", caption: "Delta tail guppy" },
  { src: insta3, alt: "Young yellow fish in a shallow tank", caption: "Fry in the tank" },
  { src: endler, alt: "Endler guppy with bright patterned colours", caption: "Endler guppy" },
  { src: insta1, alt: "Fish in a glass tank with aquatic plants", caption: "Tank stock" },
  { src: ryukin, alt: "Ryukin goldfish with a deep body", caption: "Ryukin goldfish" },
  { src: insta4, alt: "Young guppies in a tub", caption: "Guppy fry" },
  { src: blackMolly, alt: "Black molly in a planted tank", caption: "Black molly" },
];

function Lightbox({
  index,
  onClose,
  onStep,
}: {
  index: number;
  onClose: () => void;
  onStep: (dir: 1 | -1) => void;
}) {
  const item = ITEMS[index];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onStep(1);
      if (e.key === "ArrowLeft") onStep(-1);
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose, onStep]);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 sm:p-10"
      role="dialog"
      aria-modal="true"
      aria-label={`${item.caption}, ${index + 1} of ${ITEMS.length}`}
    >
      <button
        onClick={onClose}
        className="absolute inset-0 cursor-default"
        aria-label="Close gallery"
        tabIndex={-1}
      />
      <figure className="relative flex max-h-full max-w-5xl flex-col items-center">
        <img
          key={item.src}
          src={item.src}
          alt={item.alt}
          className="max-h-[78vh] w-auto max-w-full object-contain shadow-2xl"
        />
        <figcaption className="mt-4 text-center text-[12px] font-medium tracking-[0.18em] text-[#f5f1e8]/80 uppercase">
          {item.caption} · {index + 1} / {ITEMS.length}
        </figcaption>
      </figure>

      <button
        onClick={onClose}
        className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center border border-white/30 text-white hover:bg-white/10 sm:right-8 sm:top-8"
        aria-label="Close"
      >
        <X className="h-5 w-5" />
      </button>
      <button
        onClick={() => onStep(-1)}
        className="absolute left-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/30 text-white hover:bg-white/10 sm:left-6"
        aria-label="Previous photo"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        onClick={() => onStep(1)}
        className="absolute right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/30 text-white hover:bg-white/10 sm:right-6"
        aria-label="Next photo"
      >
        <ChevronRight className="h-5 w-5" />
      </button>
    </div>
  );
}

export default function Gallery() {
  const ref = useRevealRoot<HTMLDivElement>();
  const [open, setOpen] = useState<number | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const [width, setWidth] = useState(0);
  const [ratios, setRatios] = useState<Record<string, number>>({});

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const onLoaded = (src: string, img: HTMLImageElement) => {
    if (!img.naturalHeight) return;
    const r = img.naturalWidth / img.naturalHeight;
    setRatios((prev) => (prev[src] === r ? prev : { ...prev, [src]: r }));
  };

  // Pack photos into rows of a target height, then stretch each full row to the exact width.
  const rows = useMemo(() => {
    const target = width < 640 ? 170 : 250;
    const gap = width < 640 ? 12 : 16;
    const out: { height: number; items: { item: GalleryItem; i: number; ratio: number }[] }[] = [];
    if (width <= 0) return out;
    let current: { item: GalleryItem; i: number; ratio: number }[] = [];
    let sum = 0;
    ITEMS.forEach((item, i) => {
      const ratio = ratios[item.src] ?? 1.3;
      current.push({ item, i, ratio });
      sum += ratio;
      const rowWidthAtTarget = sum * target + gap * (current.length - 1);
      if (rowWidthAtTarget >= width) {
        const h = (width - gap * (current.length - 1)) / sum;
        out.push({ height: h, items: current });
        current = [];
        sum = 0;
      }
    });
    if (current.length) {
      // Last, partly filled row: same target height; photos stretch across to fill the width
      out.push({ height: target * 1.05, items: current });
    }
    return out;
  }, [width, ratios]);

  const close = () => setOpen(null);
  const step = (dir: 1 | -1) =>
    setOpen((cur) => (cur === null ? null : (cur + dir + ITEMS.length) % ITEMS.length));

  return (
    <section className="bg-[#f5f1e8] py-20 sm:py-28" aria-label="Visual gallery">
      <div ref={ref} className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="reveal mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-3 flex items-center gap-3 text-[11px] font-semibold tracking-[0.34em] text-[#b87333] uppercase">
              <span className="inline-block h-px w-10 bg-[#b87333]" aria-hidden="true" />
              Gallery
            </p>
            <h2 className="font-display text-4xl font-light leading-tight text-[#141a14] sm:text-5xl">
              Moments from <em className="italic">the farm.</em>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#141a14]/60">
            Photos from our ponds, tanks and the fish we raise. Tap any photo to view it full size.
          </p>
        </div>

        {/* Justified rows: every row spans the full width, photos keep their proportions */}
        <div ref={gridRef} className="flex flex-col gap-3 sm:gap-4">
          {rows.map((row, ri) => (
            <div key={ri} className="flex gap-3 sm:gap-4" style={{ height: row.height }}>
              {row.items.map(({ item, i, ratio }) => (
                <figure
                  key={item.src}
                  className="group relative min-w-0 overflow-hidden"
                  style={{ flex: `${ratio} 1 0%` }}
                >
                  <button
                    onClick={() => setOpen(i)}
                    className="block h-full w-full cursor-zoom-in text-left"
                    aria-label={`Open photo: ${item.caption}`}
                  >
                    <img
                      src={item.src}
                      alt={item.alt}
                      loading="lazy"
                      onLoad={(e) => onLoaded(item.src, e.currentTarget)}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                    <span className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 bg-black/50 px-4 py-3 text-[11px] font-medium tracking-[0.16em] text-[#f5f1e8] uppercase opacity-0 backdrop-blur-sm transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                      {item.caption}
                    </span>
                  </button>
                </figure>
              ))}
            </div>
          ))}
        </div>
      </div>

      {open !== null && <Lightbox index={open} onClose={close} onStep={step} />}
    </section>
  );
}
