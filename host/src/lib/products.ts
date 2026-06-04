import vase from "@/assets/product-vase.jpg";
import notebook from "@/assets/product-notebook.jpg";
import lamp from "@/assets/product-lamp.jpg";
import throwBlanket from "@/assets/product-throw.jpg";
import mug from "@/assets/product-mug.jpg";
import clock from "@/assets/product-clock.jpg";

export type Product = {
  id: string;
  name: string;
  category: "Objects" | "Paper" | "Light" | "Textiles";
  price: number;
  image: string;
  blurb: string;
  description: string;
  materials: string[];
};

export const products: Product[] = [
  {
    id: "ceramic-vase-01",
    name: "Stoneware Vase No. 01",
    category: "Objects",
    price: 148,
    image: vase,
    blurb: "Hand-thrown vessel, off-white glaze.",
    description:
      "A quiet object made for daylight. Thrown by hand in small batches, finished with a soft matte glaze that holds a single stem or stands alone.",
    materials: ["Stoneware clay", "Food-safe glaze", "Made in Portugal"],
  },
  {
    id: "leather-notebook",
    name: "Leather Field Notebook",
    category: "Paper",
    price: 64,
    image: notebook,
    blurb: "Vegetable-tanned leather, 192 pages.",
    description:
      "Full-grain leather softens with use. Lay-flat binding, acid-free cream paper, ribbon marker. Refillable.",
    materials: ["Full-grain leather", "FSC paper", "Bound in Italy"],
  },
  {
    id: "arc-table-lamp",
    name: "Arc Table Lamp",
    category: "Light",
    price: 320,
    image: lamp,
    blurb: "Sculpted base, dimmable warm light.",
    description:
      "A continuous curve from base to shade. Cast aluminum in matte ink black with an integrated dimmer for ambient evenings.",
    materials: ["Cast aluminum", "Linen shade", "Dimmable LED"],
  },
  {
    id: "wool-throw",
    name: "Heavy Wool Throw",
    category: "Textiles",
    price: 210,
    image: throwBlanket,
    blurb: "Brushed lambswool, charcoal.",
    description:
      "Woven on traditional looms in the Scottish borders. Heavy hand, brushed for warmth without weight.",
    materials: ["100% lambswool", "130 × 180 cm", "Made in Scotland"],
  },
  {
    id: "matte-mug",
    name: "Daily Mug",
    category: "Objects",
    price: 38,
    image: mug,
    blurb: "Matte black stoneware, 300ml.",
    description:
      "A morning ritual in your hand. Substantial weight, comfortable handle, microwave and dishwasher safe.",
    materials: ["Stoneware", "Lead-free glaze", "Dishwasher safe"],
  },
  {
    id: "brass-clock",
    name: "Brass Desk Clock",
    category: "Objects",
    price: 185,
    image: clock,
    blurb: "Solid brass, silent sweep.",
    description:
      "Solid brass case with a deep navy face. Silent quartz movement. Develops a patina over the years.",
    materials: ["Solid brass", "Quartz movement", "10-year battery"],
  },
];

export const getProduct = (id: string) => products.find((p) => p.id === id);
export const categories = ["All", "Objects", "Paper", "Light", "Textiles"] as const;
