import { useState } from "react";
import { Star, ChevronDown, MapPin, Phone, Mail, MessageCircle, Clock } from "lucide-react";
import { useRevealRoot } from "../hooks/useReveal";

// Real reviews, from the farm's Google reviews as shown on midhula-farm-hut-two.vercel.app
const REVIEWS = [
  {
    name: "Sreejit Rajan",
    place: "Trivandrum",
    text: "Wide variety of fishes available. They provide delivery everywhere. I ordered from Trivandrum and got the fish the very next day. The packing was so good and all fishes were healthy.",
    stars: 5,
  },
  {
    name: "Suku S",
    place: "Hyderabad",
    text: "Ordered live fish and live plants to Hyderabad. Everything arrived without damage thanks to the quality packaging. By the end of the month red jewel had hatched and the tank was full of babies.",
    stars: 5,
  },
  {
    name: "Divya Jubithlal",
    place: "Google review",
    text: "Different varieties of guppies are available in this farm. Good quality fish. Courier service is also available. I bought two pairs of hybrid guppies. They are healthy and very beautiful.",
    stars: 5,
  },
  {
    name: "Jithson Jose",
    place: "Google review",
    text: "The quality of the fish was outstanding and delivered right to my doorstep. The team was professional, punctual, and took extra care.",
    stars: 5,
  },
];

const FAQS = [
  {
    q: "How do I order?",
    a: "Choose your fish from the shop and send your order on WhatsApp. The farm confirms stock and price with you before anything is sent. Nothing is charged through this website.",
  },
  {
    q: "How is live fish delivered?",
    a: "Fish are packed by hand and sent by safe courier anywhere in India. Packing is designed to keep live fish and plants safe in transit.",
  },
  {
    q: "What fish do you sell?",
    a: "We breed ornamental and edible fish on the farm, including guppies, mollies, platies and goldfish. Stock changes with each batch, so check availability in the shop or on WhatsApp.",
  },
  {
    q: "Can I visit the farm?",
    a: "Yes. You are welcome to see the ponds and choose your fish in person. Please message us on WhatsApp before you come.",
  },
  {
    q: "Do you sell in bulk?",
    a: "Yes, we take bulk and wholesale enquiries from shops and hobbyists. Message us on WhatsApp with what you need for a quote.",
  },
];

export default function Experience() {
  const ref = useRevealRoot<HTMLDivElement>();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section id="contact" className="bg-[#ede6d6] py-20 sm:py-28">
      <div ref={ref} className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Reviews */}
        <div className="reveal mb-4 text-center">
          <p className="mb-3 flex items-center justify-center gap-3 text-[11px] font-semibold tracking-[0.34em] text-[#b87333] uppercase">
            <span className="inline-block h-px w-10 bg-[#b87333]" aria-hidden="true" />
            Customer reviews
            <span className="inline-block h-px w-10 bg-[#b87333]" aria-hidden="true" />
          </p>
          <h2 className="font-display text-4xl font-light text-[#141a14] sm:text-5xl">
            Rated <em className="italic">4.7</em> by our customers.
          </h2>
          <p className="mt-3 text-sm text-[#141a14]/60">Based on about 120 Google reviews.</p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {REVIEWS.map((r, i) => (
            <blockquote
              key={r.name}
              className={`reveal flex flex-col border border-[#d9d2c2] bg-white p-6 ${
                i === 1 ? "reveal-delay-1" : i === 2 ? "reveal-delay-2" : i === 3 ? "reveal-delay-3" : ""
              }`}
            >
              <div className="flex gap-0.5 text-[#b87333]" aria-label={`${r.stars} out of 5 stars`}>
                {Array.from({ length: r.stars }).map((_, s) => (
                  <Star key={s} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-[#141a14]/75">“{r.text}”</p>
              <footer className="mt-5 border-t border-[#ede6d6] pt-4">
                <p className="text-sm font-semibold text-[#141a14]">{r.name}</p>
                <p className="text-xs tracking-[0.14em] text-[#141a14]/50 uppercase">{r.place}</p>
              </footer>
            </blockquote>
          ))}
        </div>

        {/* Visit + FAQ */}
        <div className="reveal mt-24 grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <div>
            <p className="mb-3 flex items-center gap-3 text-[11px] font-semibold tracking-[0.34em] text-[#b87333] uppercase">
              <span className="inline-block h-px w-10 bg-[#b87333]" aria-hidden="true" />
              Visit &amp; contact
            </p>
            <h3 className="font-display text-3xl font-light leading-tight text-[#141a14] sm:text-4xl">
              Come and see the <em className="italic">ponds.</em>
            </h3>
            <ul className="mt-8 space-y-5 text-sm text-[#141a14]/80">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#b87333]" />
                <span>
                  Nooluvally, Mupliyam Chembuchira Road
                  <br />
                  Chembuchira, Thrissur 680684, Kerala
                </span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#b87333]" />
                <a href="tel:+918129120437" className="hover:underline">+91 81291 20437</a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#b87333]" />
                <span className="text-[#141a14]/60">Enquiries via WhatsApp or Instagram</span>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#b87333]" />
                <span>Visits by appointment — message us first</span>
              </li>
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="https://wa.me/918129120437?text=Hi%20Midhula%20Farm%20Hut%2C%20I%27d%20like%20to%20place%20an%20enquiry."
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#141a14] px-6 py-3.5 text-[12px] font-semibold tracking-[0.14em] text-[#f5f1e8] uppercase hover:bg-[#2e3a2e]"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp us
              </a>
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=Midhula+Farm+Hut%2C+Chembuchira%2C+Thrissur+680684"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-[#141a14]/30 px-6 py-3.5 text-[12px] font-semibold tracking-[0.14em] text-[#141a14] uppercase hover:bg-[#141a14] hover:text-[#f5f1e8]"
              >
                <MapPin className="h-4 w-4" /> Get directions
              </a>
            </div>
          </div>

          <div className="divide-y divide-[#d9d2c2] border-y border-[#d9d2c2]">
            {FAQS.map((f, i) => {
              const open = openFaq === i;
              return (
                <div key={f.q}>
                  <button
                    onClick={() => setOpenFaq(open ? null : i)}
                    className="flex w-full items-center justify-between gap-6 py-5 text-left"
                    aria-expanded={open}
                  >
                    <span className="font-display text-xl text-[#141a14]">{f.q}</span>
                    <ChevronDown className={`h-5 w-5 shrink-0 text-[#b87333] transition-transform ${open ? "rotate-180" : ""}`} />
                  </button>
                  {open && <p className="pb-6 pr-10 text-sm leading-relaxed text-[#141a14]/70">{f.a}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
