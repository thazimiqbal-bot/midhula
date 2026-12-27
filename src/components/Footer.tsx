import logo from "../assets/brand/logo.png";
import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

interface Props {
  onNavigate: (id: string) => void;
}

export default function Footer({ onNavigate }: Props) {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  const subscribe = () => {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setDone(true);
  };

  return (
    <footer className="bg-[#141a14] text-[#f5f1e8]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <img src={logo} alt="" className="h-10 w-10 rounded-full object-cover" />
              <span className="leading-tight">
                <span className="block font-display text-base tracking-[0.18em]">MIDHULA</span>
                <span className="block text-[10px] tracking-[0.34em] text-[#f5f1e8]/60">FARM HUT</span>
              </span>
            </div>
            <p className="mt-5 max-w-sm font-display text-2xl font-light leading-snug">
              A little closer to <em className="italic text-[#e8c9a8]">nature.</em>
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#f5f1e8]/60">
              Farm-raised guppies, mollies, platies and goldfish from Chembuchira,
              Thrissur — packed by hand, delivered across India.
            </p>
          </div>

          <nav aria-label="Footer">
            <p className="text-[11px] font-semibold tracking-[0.28em] text-[#f5f1e8]/50 uppercase">Explore</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { label: "Home", id: "home" },
                { label: "Shop", id: "shop" },
                { label: "Collections", id: "collections" },
                { label: "Our Story", id: "story" },
                { label: "Contact", id: "contact" },
              ].map((l) => (
                <li key={l.id}>
                  <button onClick={() => onNavigate(l.id)} className="text-[#f5f1e8]/70 transition-colors hover:text-[#f5f1e8]">
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-[11px] font-semibold tracking-[0.28em] text-[#f5f1e8]/50 uppercase">Pond letters</p>
            <p className="mt-4 text-sm leading-relaxed text-[#f5f1e8]/60">
              Seasonal care tips and new arrivals — once a month, no noise.
            </p>
            {done ? (
              <p className="mt-4 flex items-center gap-2 border border-[#f5f1e8]/25 px-4 py-3 text-sm text-[#e8c9a8]">
                <Check className="h-4 w-4" /> You're on the list. Welcome.
              </p>
            ) : (
              <div className="mt-4">
                <div className="flex">
                  <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && subscribe()}
                    type="email"
                    placeholder="Your email"
                    className="min-w-0 flex-1 border border-[#f5f1e8]/25 bg-transparent px-3.5 py-3 text-sm placeholder:text-[#f5f1e8]/40 focus:border-[#f5f1e8] focus:outline-none"
                    aria-label="Email for newsletter"
                  />
                  <button
                    onClick={subscribe}
                    className="flex items-center gap-1.5 bg-[#f5f1e8] px-4 py-3 text-[12px] font-semibold tracking-[0.12em] text-[#141a14] uppercase hover:bg-[#ede6d6]"
                    aria-label="Subscribe"
                  >
                    Join <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
                {error && <p className="mt-2 text-xs text-red-300">{error}</p>}
              </div>
            )}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-7 text-xs text-[#f5f1e8]/45 sm:flex-row">
          <p>© {new Date().getFullYear()} Midhula Farm Hut · Chembuchira, Thrissur, Kerala. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
