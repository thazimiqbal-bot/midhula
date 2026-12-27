import { ArrowUpRight } from "lucide-react";
import { useRevealRoot } from "../hooks/useReveal";
import type { Category } from "../data/products";
import deltaTail from "../assets/farm/delta-tail-guppy.webp";
import blackMolly from "../assets/farm/black-molly.webp";
import ryukin from "../assets/farm/ryukin-goldfish.webp";
import taiyo from "../assets/farm/taiyo-guppy-flakes.webp";
import breedingBox from "../assets/farm/breeding-box.webp";

interface Props {
  onSelect: (c: Category) => void;
}

const CARDS: { title: Category; tagline: string; count: string; image: string; alt: string }[] = [
  {
    title: "Guppies",
    tagline: "Endler, Dumbo Ear, Delta Tail and Ribbon Tail — bred on the farm.",
    count: "4 varieties",
    image: deltaTail,
    alt: "Delta tail guppy with a broad fan-shaped tail",
  },
  {
    title: "Mollies & Platies",
    tagline: "Black, balloon and gold mollies, with Mickey Mouse and bumblebee platies.",
    count: "5 varieties",
    image: blackMolly,
    alt: "Black molly fish",
  },
  {
    title: "Goldfish",
    tagline: "Fancy goldfish — ryukin and fantail.",
    count: "2 varieties",
    image: ryukin,
    alt: "Ryukin goldfish with a deep body",
  },
  {
    title: "Fish Food",
    tagline: "Colour flakes to keep your fish bright and healthy.",
    count: "1 product",
    image: taiyo,
    alt: "Taiyo colour mini flakes fish food",
  },
  {
    title: "Accessories",
    tagline: "Breeding boxes to protect fry while they grow.",
    count: "1 product",
    image: breedingBox,
    alt: "Aquarium breeding box for fry",
  },
];

export default function Collections({ onSelect }: Props) {
  const ref = useRevealRoot<HTMLDivElement>();

  return (
    <section id="collections" className="bg-[#f5f1e8] py-20 sm:py-28">
      <div ref={ref} className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="reveal mb-12 flex flex-col gap-4 sm:mb-16 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-3 flex items-center gap-3 text-[11px] font-semibold tracking-[0.34em] text-[#b87333] uppercase">
              <span className="inline-block h-px w-10 bg-[#b87333]" aria-hidden="true" />
              Collections
            </p>
            <h2 className="font-display text-4xl font-light leading-tight text-[#141a14] sm:text-5xl">
              Everything for your <em className="italic">aquarium.</em>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#141a14]/60">
            Five collections from our farm. Select one to filter the shop below.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {CARDS.map((c, i) => (
            <button
              key={c.title}
              onClick={() => onSelect(c.title)}
              className={`reveal img-zoom group relative overflow-hidden text-left ${
                i === 0 ? "reveal-delay-1" : i === 1 ? "reveal-delay-2" : i === 2 ? "reveal-delay-3" : ""
              } `}
              aria-label={`Shop ${c.title}`}
            >
              <div className={`relative overflow-hidden aspect-[3/4]`}>
                <img
                  src={c.image}
                  alt={c.alt}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-black/25 transition-colors duration-500 group-hover:bg-black/40" aria-hidden="true" />
                <div
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(to top, rgba(10,14,10,0.82) 0%, rgba(10,14,10,0) 55%)" }}
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="mb-1 text-[10px] font-semibold tracking-[0.28em] text-[#e8c9a8] uppercase">
                    {c.count}
                  </p>
                  <div className="flex items-end justify-between gap-2">
                    <h3 className="font-display text-2xl font-light text-[#f5f1e8]">{c.title}</h3>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-white/40 text-[#f5f1e8] transition-colors group-hover:bg-[#f5f1e8] group-hover:text-[#141a14]">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                  <p className="mt-2 text-[13px] leading-relaxed text-[#f5f1e8]/75">{c.tagline}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
