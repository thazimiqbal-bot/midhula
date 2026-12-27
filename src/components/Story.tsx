import { useEffect, useRef } from "react";
import { Leaf, Waves, HandHeart } from "lucide-react";
import { useRevealRoot } from "../hooks/useReveal";
import pondPhoto from "../assets/farm/farm-ponds.webp";

const PRINCIPLES = [
  {
    icon: Waves,
    title: "Raised on the farm",
    text: "Our guppies, mollies, platies and goldfish are bred and raised in our own ponds and tanks in Chembuchira, not bought in and resold.",
  },
  {
    icon: Leaf,
    title: "Packed by hand",
    text: "Every order is packed by hand for the journey, so live fish reach you lively, wherever you are in India.",
  },
  {
    icon: HandHeart,
    title: "Advice after the sale",
    text: "Feeding, tank setup and fish health questions are answered on WhatsApp, honestly and patiently.",
  },
];

export default function Story() {
  const ref = useRevealRoot<HTMLDivElement>();
  const imgRef = useRef<HTMLImageElement | null>(null);

  // Subtle parallax on the story image
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = imgRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const offset = (rect.top + rect.height / 2 - window.innerHeight / 2) * -0.06;
        el.style.transform = `translateY(${offset}px) scale(1.12)`;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="story" className="bg-[#141a14] py-20 text-[#f5f1e8] sm:py-28">
      <div ref={ref} className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Image with parallax + reveal */}
          <div className="relative overflow-hidden">
            <img
              ref={imgRef}
              src={pondPhoto}
              alt="The ponds at Midhula Farm Hut"
              className="aspect-[4/5] w-full scale-[1.12] object-cover sm:aspect-[5/5]"
            />
            <div className="absolute bottom-4 left-4 bg-[#f5f1e8] px-4 py-3 text-[#141a14]">
              <p className="font-display text-lg leading-none">The Pond</p>
              <p className="mt-1 text-[11px] tracking-[0.2em] uppercase text-[#141a14]/60">Where it all begins</p>
            </div>
          </div>

          {/* Text */}
          <div>
            <p className="reveal mb-3 flex items-center gap-3 text-[11px] font-semibold tracking-[0.34em] text-[#e8c9a8] uppercase">
              <span className="inline-block h-px w-10 bg-[#b87333]" aria-hidden="true" />
              Our Story
            </p>
            <h2 className="reveal reveal-delay-1 font-display text-4xl font-light leading-[1.08] sm:text-5xl">
              Raised on the farm, <em className="italic text-[#e8c9a8]">delivered with care.</em>
            </h2>
            <p className="reveal reveal-delay-2 mt-6 max-w-lg text-[15px] leading-relaxed text-[#f5f1e8]/75">
              Midhula Farm Hut is a family-run fish farm at Nooluvally, Mupliyam,
              in Thrissur district. We breed ornamental and edible fish in our own
              ponds and tanks, and sell them across India.
            </p>
            <p className="reveal reveal-delay-2 mt-4 max-w-lg text-[15px] leading-relaxed text-[#f5f1e8]/75">
              We don't rush the fish. Every batch is raised on the farm, and every
              order is checked before it leaves. You are welcome to visit the ponds
              and choose your fish in person.
            </p>

            <div className="mt-10 space-y-6">
              {PRINCIPLES.map((p, i) => (
                <div key={p.title} className={`reveal flex gap-4 ${i === 1 ? "reveal-delay-1" : i === 2 ? "reveal-delay-2" : ""}`}>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#f5f1e8]/25 text-[#e8c9a8]">
                    <p.icon className="h-5 w-5" strokeWidth={1.5} />
                  </span>
                  <div>
                    <h3 className="font-display text-lg">{p.title}</h3>
                    <p className="mt-1 max-w-md text-sm leading-relaxed text-[#f5f1e8]/65">{p.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
