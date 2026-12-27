import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import GuppyTank from "./GuppyTank";
import aquariumVideo from "../assets/hero/aquarium.mp4";
import aquariumPoster from "../assets/hero/aquarium-poster.jpg";

interface Props {
  onExplore: () => void;
  onStory: () => void;
}

export default function Hero({ onExplore }: Props) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [videoFailed, setVideoFailed] = useState(false);
  const reduceMotion = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Fade hero content out as the visitor scrolls past it
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        if (wrapRef.current) {
          wrapRef.current.style.opacity = String(Math.max(0, 1 - y / (window.innerHeight * 0.9)));
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="home" className="relative flex min-h-[100svh] items-end overflow-hidden bg-[#141a14]">
      {/* Living guppy tank background */}
      <div className="absolute inset-0">
        {videoFailed ? (
          <GuppyTank />
        ) : reduceMotion ? (
          <img src={aquariumPoster} alt="" className="h-full w-full object-cover" aria-hidden="true" />
        ) : (
          <video
            src={aquariumVideo}
            poster={aquariumPoster}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
            onError={() => setVideoFailed(true)}
            className="h-full w-full object-cover"
          />
        )}
        <span className="absolute bottom-3 left-8 z-10 text-[10px] tracking-[0.2em] text-[#f5f1e8]/50 uppercase">
          Background video · AI-generated
        </span>
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, rgba(4,10,8,0.88) 0%, rgba(4,10,8,0.6) 35%, rgba(4,10,8,0.05) 65%, rgba(4,10,8,0) 100%), linear-gradient(to top, rgba(4,10,8,0.85) 0%, rgba(4,10,8,0) 35%)",
          }}
          aria-hidden="true"
        />
      </div>

      {/* Content: minimal */}
      <div ref={wrapRef} className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-7xl flex-col justify-center px-6 pb-14 pt-32 sm:px-10">
        <h1 className="font-display text-[14vw] leading-[0.94] tracking-[-0.01em] text-[#fbf7ef] sm:text-[80px] lg:text-[96px]">
          <span className="hero-line"><span>Find your</span></span>
          <span className="hero-line"><span><em className="italic text-[#e8c9a8]">dream</em> fish.</span></span>
        </h1>

        <div className="hero-fade mt-10">
          <button
            onClick={onExplore}
            className="group inline-flex items-center justify-center gap-2 whitespace-nowrap bg-[#e8c9a8] px-7 py-4 text-[13px] font-semibold tracking-[0.16em] text-[#141a14] uppercase transition-colors hover:bg-[#f2dcc2]"
          >
            Shop the fish
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </section>
  );
}
