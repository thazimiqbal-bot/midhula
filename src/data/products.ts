/**
 * MIDHULA FARM HUT — Product catalogue
 * ------------------------------------------------------------------
 * Source: the farm's own catalogue at midhula-farm-hut-two.vercel.app/products
 * (13 items, prices per pair as listed by the farm). Edit this file to update
 * names, prices, stock and photos.
 *
 * `stock` controls availability badges:
 *   stock > 5  → "In Stock"
 *   1–5        → "Few Left"
 *   0          → "Out of Stock" (still shown; customers can enquire)
 * Stock numbers below are placeholders — set them to real counts.
 */
import endlerGuppy from "../assets/farm/endler-guppy.webp";
import dumboEarGuppy from "../assets/farm/dumbo-ear-guppy.webp";
import deltaTailGuppy from "../assets/farm/delta-tail-guppy.webp";
import ribbonTailGuppy from "../assets/farm/ribbon-tail-guppy.webp";
import blackMolly from "../assets/farm/black-molly.webp";
import balloonMolly from "../assets/farm/balloon-molly.webp";
import goldMolly from "../assets/farm/gold-molly.webp";
import mickeyMousePlaty from "../assets/farm/mickey-mouse-platy.webp";
import bumblebeePlaty from "../assets/farm/bumblebee-platy.webp";
import fantailGoldfish from "../assets/farm/fantail-goldfish.webp";
import ryukinGoldfish from "../assets/farm/ryukin-goldfish.webp";
import taiyoFlakes from "../assets/farm/taiyo-guppy-flakes.webp";
import breedingBox from "../assets/farm/breeding-box.webp";

export type Category = "Guppies" | "Mollies & Platies" | "Goldfish" | "Fish Food" | "Accessories";

export interface Product {
  id: string;
  name: string;
  category: Category;
  price: number;
  /** Unit the price applies to, e.g. "per pair". */
  unit?: string;
  compareAt?: number;
  stock: number;
  size?: string;
  short: string;
  description: string;
  care: string[];
  image: string;
  imageAlt: string;
  badge?: string;
}

export const CATEGORIES: ("All" | Category)[] = [
  "All",
  "Guppies",
  "Mollies & Platies",
  "Goldfish",
  "Fish Food",
  "Accessories",
];

export const PRODUCTS: Product[] = [
  {
    id: "endler-guppy",
    name: "Endler Guppy",
    category: "Guppies",
    price: 15,
    unit: "per pair",
    stock: 10,
    short: "Small, colourful wild-type guppies — a lively starter for planted tanks.",
    description:
      "Endler guppies are the compact, wild-type cousins of the fancy guppy, with bright patterning and a calm temperament. Bred on the farm and well suited to community and planted aquariums.",
    care: ["Tank: planted community tank recommended", "Live-bearers — they breed readily", "Feed small flakes or micro-pellets", "Quarantine new fish before adding to a display tank"],
    image: endlerGuppy,
    imageAlt: "Endler guppy with bright patterned colours",
  },
  {
    id: "dumbo-ear-guppy",
    name: "Dumbo Ear Guppy",
    category: "Guppies",
    price: 200,
    unit: "per pair",
    stock: 8,
    short: "Fancy guppies with distinctive enlarged pectoral fins.",
    description:
      "A fancy guppy strain known for its large, rounded pectoral fins that look like ears. Raised on the farm and sold as a pair.",
    care: ["Tank: planted community tank recommended", "Live-bearers — keep a few females per male", "Feed small flakes or micro-pellets", "Keep the water clean with regular partial changes"],
    image: dumboEarGuppy,
    imageAlt: "Dumbo ear guppy with large pectoral fins",
  },
  {
    id: "delta-tail-guppy",
    name: "Delta Tail Guppy",
    category: "Guppies",
    price: 210,
    unit: "per pair",
    stock: 8,
    short: "Fancy guppies with broad, triangular delta tails.",
    description:
      "Delta-tail guppies have a wide, fan-shaped caudal fin that fills out as they mature. A popular fancy strain, sold as a pair from the farm.",
    care: ["Tank: planted community tank recommended", "Live-bearers — they breed readily", "Feed small flakes or micro-pellets", "Keep the water clean with regular partial changes"],
    image: deltaTailGuppy,
    imageAlt: "Delta tail guppy with a broad fan-shaped tail",
  },
  {
    id: "ribbon-tail-guppy",
    name: "Ribbon Tail Guppy",
    category: "Guppies",
    price: 220,
    unit: "per pair",
    stock: 8,
    short: "Long, flowing ribbon tails in fancy guppy colours.",
    description:
      "Ribbon-tail guppies carry long, flowing tail extensions. A striking fancy strain that is sold as a pair from the farm.",
    care: ["Tank: planted community tank recommended", "Live-bearers — keep a few females per male", "Feed small flakes or micro-pellets", "Keep the water clean with regular partial changes"],
    image: ribbonTailGuppy,
    imageAlt: "Ribbon tail guppy with long flowing tail",
  },
  {
    id: "black-molly",
    name: "Black Molly",
    category: "Mollies & Platies",
    price: 70,
    unit: "per pair",
    stock: 10,
    short: "Classic black molly — hardy and easy for community tanks.",
    description:
      "A hardy, solid-black molly that adapts well to community aquariums. Live-bearing and easy to keep, sold as a pair from the farm.",
    care: ["Tank: community tank with some plants", "Live-bearer — expect fry", "Feed flakes plus some vegetable matter", "Keep water clean and well aerated"],
    image: blackMolly,
    imageAlt: "Black molly fish",
  },
  {
    id: "balloon-molly",
    name: "Balloon Molly",
    category: "Mollies & Platies",
    price: 100,
    unit: "per pair",
    stock: 10,
    short: "Rounded, balloon-shaped body — a friendly community favourite.",
    description:
      "The balloon molly has a short, rounded body and a gentle temperament. A popular choice for community tanks, sold as a pair from the farm.",
    care: ["Tank: community tank with some plants", "Live-bearer — expect fry", "Feed flakes plus some vegetable matter", "Keep water clean and well aerated"],
    image: balloonMolly,
    imageAlt: "Balloon molly fish with a rounded body",
  },
  {
    id: "gold-molly",
    name: "Gold Molly",
    category: "Mollies & Platies",
    price: 180,
    unit: "per pair",
    stock: 4,
    short: "Golden-bodied molly that brightens any community tank.",
    description:
      "A golden molly with a bright, even colour. Hardy and live-bearing, sold as a pair from the farm.",
    care: ["Tank: community tank with some plants", "Live-bearer — expect fry", "Feed flakes plus some vegetable matter", "Keep water clean and well aerated"],
    image: goldMolly,
    imageAlt: "Gold molly fish",
  },
  {
    id: "mickey-mouse-platy",
    name: "Mickey Mouse Platy",
    category: "Mollies & Platies",
    price: 90,
    unit: "per pair",
    stock: 3,
    short: "Platy with the classic Mickey Mouse marking — great for beginners.",
    description:
      "The Mickey Mouse platy is named for its distinctive dark marking. Hardy and easy to keep, it suits beginners and community tanks. Sold as a pair from the farm.",
    care: ["Tank: community tank", "Live-bearer — breeds readily", "Feed flakes and some vegetable matter", "Keep water clean and well aerated"],
    image: mickeyMousePlaty,
    imageAlt: "Mickey Mouse platy fish",
  },
  {
    id: "bumblebee-platy",
    name: "Bumblebee Platy",
    category: "Mollies & Platies",
    price: 150,
    unit: "per pair",
    stock: 0,
    short: "Bold banded platy — currently out of stock.",
    description:
      "The bumblebee platy has bold banding and a hardy nature. Currently out of stock; enquire on WhatsApp to be told when more are available.",
    care: ["Tank: community tank", "Live-bearer — breeds readily", "Feed flakes and some vegetable matter", "Keep water clean and well aerated"],
    image: bumblebeePlaty,
    imageAlt: "Bumblebee platy fish",
  },
  {
    id: "fantail-goldfish",
    name: "Fantail Goldfish",
    category: "Goldfish",
    price: 300,
    unit: "per pair",
    stock: 0,
    short: "Fantail goldfish with a fan-shaped tail — currently out of stock.",
    description:
      "A fancy goldfish with a double, fan-shaped tail. Currently out of stock; enquire on WhatsApp for the next batch.",
    care: ["Needs a larger tank than tropical fish", "Cooler water than tropical species", "Feed quality goldfish food", "Regular partial water changes"],
    image: fantailGoldfish,
    imageAlt: "Fantail goldfish",
  },
  {
    id: "ryukin-goldfish",
    name: "Ryukin Goldfish",
    category: "Goldfish",
    price: 250,
    unit: "per pair",
    stock: 3,
    short: "Deep-bodied ryukin goldfish — a classic fancy variety.",
    description:
      "The ryukin has a deep, hump-backed body and a short, fancy tail. A classic fancy goldfish, sold as a pair from the farm.",
    care: ["Needs a larger tank than tropical fish", "Cooler water than tropical species", "Feed quality goldfish food", "Regular partial water changes"],
    image: ryukinGoldfish,
    imageAlt: "Ryukin goldfish with a deep body",
  },
  {
    id: "taiyo-guppy-flakes",
    name: "Taiyo Pluss Discovery Guppy Colour Mini Flakes",
    category: "Fish Food",
    price: 98,
    stock: 20,
    short: "Mini flakes formulated to bring out guppy colour.",
    description:
      "Mini colour flakes for guppies and other small tropical fish, designed to support healthy colour and growth. A practical everyday food to keep alongside your fish.",
    care: ["Feed only what fish eat within a few minutes", "Store sealed in a cool, dry place", "Feed once or twice a day"],
    image: taiyoFlakes,
    imageAlt: "Taiyo colour mini flakes fish food",
  },
  {
    id: "breeding-box",
    name: "VAYINATO Boyu Aquarium Breeding Box",
    category: "Accessories",
    price: 500,
    stock: 5,
    short: "Breeding box to separate fry from adults.",
    description:
      "A breeding box that gives newborn fry a safe, separate space inside the main aquarium, protecting them from being eaten by adults.",
    care: ["Float or hang inside the main tank", "Clean regularly to keep water quality high", "Move fry out once they are large enough"],
    image: breedingBox,
    imageAlt: "Aquarium breeding box for fry",
  },
];

export const formatINR = (n: number) =>
  "₹" + n.toLocaleString("en-IN", { maximumFractionDigits: 0 });

export const availability = (stock: number): { label: string; tone: "ok" | "low" | "pre" } => {
  if (stock <= 0) return { label: "Out of Stock", tone: "pre" };
  if (stock <= 5) return { label: "Few Left", tone: "low" };
  return { label: "In Stock", tone: "ok" };
};
