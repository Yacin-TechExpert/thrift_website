import { Product } from "@/types";

export const products: Product[] = [
  {
    id: "1",
    name: "tshirt black",
    price: 1800,
    category: "Tops",
    featured: true,
    image: "/images/tshirt3F.png",
    images: [
    "/images/tshirt3F.png",
    "/images/tshirt3B.png",
  ],
  measurementImage: "/images/mesure_huff.png",
  },
  {
    id: "6",
    name: "white chemise",
    price: 1400,
    category: "chemises",
    featured: true,
    image: "/images/chemise1F.png",
    images: [
    "/images/chemise1F.png",
    "/images/chemise1B.png",
    ],
    measurementImage: "/images/mesure_white_chemise.png",
  },
  {
  id: "7",
  name: "Pink Chemise",
  price: 1400,      // ← set your price
  category: "Chemises",
  featured: true,
  image: "/images/pink-chemise-front.png",
  images: [
    "/images/pink-chemise-front.png",
    "/images/pink-chemise-back.png",
  ],
  measurementImage: "/images/mesure_pink_chemise.png",
},
  {
  id: "8",
  name: "Surf City",
  price: 1500,      // ← set your price
  category: "Tops",
  featured: true,
  image: "/images/tshirt_blue_f.png",
  images: [
    "/images/tshirt_blue_f.png",
    "/images/tshirt_blue_b.png",
  ],
  measurementImage: "/images/mesure_blue_egy.png",
},
  {
  id: "9",
  name: "Popeye Hawaiian Squad",
  price: 1500,      // ← set your price
  category: "Tops",
  featured: true,
  image: "/images/pink_tshirt.png",
  measurementImage: "/images/mesure_tshirt2.png",
},
  {
  id: "10",
  name: "A",
  price: 2000,      // ← set your price
  category: "Tops",
  featured: true,
  image: "/images/tshirt_black_rock.png",
  measurementImage: "/images/mesure_A.png",
},
  {
  id: "11",
  name: "Everything comes together",
  price: 1200,      // ← set your price
  category: "Tops",
  featured: true,
  image: "/images/thsirt_black_2.png",
  measurementImage: "/images/mesure_tshirt1.png",
},
];

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}
