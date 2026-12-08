
export type Product = {
  id: number;
  slug: string;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  description: string;
  image: string;
  images: string[];
  colors: string[];
  sizes: string[];
  featured: boolean;
};

export const products: Product[] = [
  {
    id: 1,
    slug: "classic-linen-shirt",
    name: "Classic Linen Shirt",
    category: "Clothing",
    price: 2499,
    originalPrice: 3299,
    description:
      "A relaxed-fit linen shirt crafted for everyday comfort. Lightweight, breathable and effortlessly versatile.",
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800",
    images: [
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800",
      "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=800"
    ],
    colors: ["White", "Beige", "Black"],
    sizes: ["S", "M", "L", "XL"],
    featured: true
  },
  {
    id: 2,
    slug: "minimalist-sneakers",
    name: "Minimalist Sneakers",
    category: "Footwear",
    price: 3999,
    description: "Clean everyday sneakers with a timeless silhouette.",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800",
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800"
    ],
    colors: ["White", "Red"],
    sizes: ["7", "8", "9", "10"],
    featured: true
  },
  {
    id: 3,
    slug: "everyday-tote",
    name: "Everyday Tote Bag",
    category: "Accessories",
    price: 1899,
    description: "A spacious everyday tote designed for modern living.",
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800",
    images: [
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800"
    ],
    colors: ["Brown", "Black"],
    sizes: ["One Size"],
    featured: true
  },
  {
    id: 4,
    slug: "premium-cotton-tshirt",
    name: "Premium Cotton T-Shirt",
    category: "Clothing",
    price: 1299,
    description: "An everyday essential made with soft premium cotton.",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800",
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800"
    ],
    colors: ["White", "Black", "Grey"],
    sizes: ["S", "M", "L", "XL"],
    featured: false
  },
  {
    id: 5,
    slug: "urban-sunglasses",
    name: "Urban Sunglasses",
    category: "Accessories",
    price: 2199,
    description: "Contemporary sunglasses with a versatile everyday design.",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800",
    images: [
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800"
    ],
    colors: ["Black", "Brown"],
    sizes: ["One Size"],
    featured: true
  },
  {
    id: 6,
    slug: "casual-running-shoes",
    name: "Casual Running Shoes",
    category: "Footwear",
    price: 4599,
    description: "Lightweight shoes designed for comfort and everyday movement.",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800",
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800"
    ],
    colors: ["Red", "White"],
    sizes: ["7", "8", "9", "10"],
    featured: false
  }
];

export const getProduct = (slug: string) =>
  products.find((product) => product.slug === slug);

export const getCategory = (slug: string) =>
  products.find((product) => product.category === slug);
