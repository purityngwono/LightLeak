export type Product = {
  id: string;
  name: string;
  category: string;
  price: string;
  description: string;

  frontImage: string;
  backImage?: string;
  modelImages?: string[];

  hasSleeveDesign?: boolean;
};

export const products: Product[] = [
  {
    id: "neon-sunset-hoodie",
    name: "Neon Sunset Landscape Hoodie",
    category: "Hoodies",
    price: "$54.92",
    description:
      "A bold neon sunset landscape design printed across a comfortable black hoodie.",
    frontImage:
      "/images/products/Screenshot 2026-08-12 022533.jpg",
    backImage:
      "/images/products/Screenshot 2026-08-12 022654.jpg",
    modelImages: [
      "/images/products/Screenshot 2026-08-12 022753.jpg",
      "/images/products/Screenshot 2026-08-12 022908.jpg",
    ],
    hasSleeveDesign: true,
  },

  {
    id: "lightleak-neon-sweatshirt",
    name: "Lightleak Neon Retro Graphic Sweatshirt",
    category: "Sweatshirts",
    price: "$50.73",
    description:
      "A retro Lightleak graphic sweatshirt with a futuristic neon aesthetic.",
    frontImage:
      "/images/products/Screenshot 2026-08-12 023031.jpg",
    backImage:
      "/images/products/Screenshot 2026-08-12 023104.jpg",
    modelImages: [
      "/images/products/Screenshot 2026-08-12 023215.jpg",
      "/images/products/Screenshot 2026-08-12 023247.jpg",
    ],
    hasSleeveDesign: false,
  },

  {
    id: "neon-sunset-tee",
    name: "Neon Sunset Mountain Tee",
    category: "T-Shirts",
    price: "$24.99",
    description:
      "A neon sunset mountain graphic inspired by retro landscapes and night skies.",
    frontImage:
      "/images/products/Screenshot 2026-08-12 023341.jpg",
    backImage:
      "/images/products/Screenshot 2026-08-12 023412.jpg",
    modelImages: [
      "/images/products/Screenshot 2026-08-12 023456.jpg",
      "/images/products/Screenshot 2026-08-12 023533.jpg",
    ],
    hasSleeveDesign: false,
  },

  {
    id: "lightleak-logo-tee",
    name: "Lightleak Signature Tee",
    category: "T-Shirts",
    price: "$24.00",
    description:
      "The signature Lightleak graphic printed on a classic everyday tee.",
    frontImage:
      "/images/products/Screenshot 2026-08-12 023638.jpg",
    backImage:
      "/images/products/Screenshot 2026-08-12 023717.jpg",
    modelImages: [
      "/images/products/Screenshot 2026-08-12 023757.jpg",
      "/images/products/Screenshot 2026-08-12 023842.jpg",
    ],
    hasSleeveDesign: false,
  },

  {
    id: "retro-sci-fi-tee",
    name: "Lightleak Retro Sci-Fi Poster Tee",
    category: "T-Shirts",
    price: "$30.99",
    description:
      "A cinematic retro sci-fi poster design inspired by futuristic exploration.",
    frontImage:
      "/images/products/Screenshot 2026-08-12 024031.jpg",
    backImage:
      "/images/products/Screenshot 2026-08-12 024120.jpg",
    modelImages: [
      "/images/products/Screenshot 2026-08-12 024154.jpg",
      "/images/products/Screenshot 2026-08-12 024223.jpg",
    ],
    hasSleeveDesign: false,
  },

  {
    id: "retro-sci-fi-sweatshirt",
    name: "Lightleak Retro Sci-Fi Sweatshirt",
    category: "Sweatshirts",
    price: "$50.73",
    description:
      "A clean retro sci-fi graphic sweatshirt with a soft neutral finish.",
    frontImage:
      "/images/products/Screenshot 2026-08-12 024508.jpg",
    backImage:
      "/images/products/Screenshot 2026-08-12 024540.jpg",
    modelImages: [
      "/images/products/Screenshot 2026-08-12 024620.jpg",
      "/images/products/Screenshot 2026-08-12 024702.jpg",
    ],
    hasSleeveDesign: false,
  },
];