// No public menu/pricing was available for CEKI Nyonya Restaurant at the time
// this site was built. These are illustrative traditional-Nyonya dishes in the
// right style and price range (RM 60-140 per person). Swap for the real menu
// when available.
// TODO: connect to backend / CMS once the real menu is provided.

export type MenuCategory =
  | "Starters"
  | "Salads & Kerabu"
  | "Curries & Gravies"
  | "Mains"
  | "Sides"
  | "Desserts & Drinks";

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: MenuCategory;
  image: string;
  badge?: "Signature" | "Traditional Recipe" | "Spicy" | "Popular";
  featured?: boolean;
};

export const categories: MenuCategory[] = [
  "Starters",
  "Salads & Kerabu",
  "Curries & Gravies",
  "Mains",
  "Sides",
  "Desserts & Drinks",
];

export const menu: MenuItem[] = [
  {
    id: "popiah-nyonya",
    name: "Popiah Nyonya",
    description: "Fresh rolled crepe with turnip, prawn, egg, and a touch of sweet sauce.",
    price: 18,
    category: "Starters",
    image:
      "https://images.unsplash.com/photo-1544148103-0773bf10d330?w=800&q=80&auto=format",
    badge: "Traditional Recipe",
  },
  {
    id: "kerabu-kacang-botol",
    name: "Kerabu Kacang Botol",
    description: "Winged bean salad tossed with coconut, chilli, and toasted shrimp.",
    price: 20,
    category: "Starters",
    image:
      "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&q=80&auto=format",
  },
  {
    id: "kerabu-mangga-muda",
    name: "Kerabu Mangga Muda",
    description: "Green mango salad, shallots, and dried shrimp in a tangy dressing.",
    price: 22,
    category: "Salads & Kerabu",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80&auto=format",
    badge: "Popular",
  },
  {
    id: "kerabu-bunga-kantan",
    name: "Kerabu Bunga Kantan",
    description: "Torch ginger flower salad with lime, chilli, and grated coconut.",
    price: 20,
    category: "Salads & Kerabu",
    image:
      "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&q=80&auto=format",
  },
  {
    id: "chicken-curry-kapitan",
    name: "Nyonya Chicken Curry Kapitan",
    description: "Classic dry-style chicken curry simmered in a fragrant spice paste.",
    price: 42,
    category: "Curries & Gravies",
    image:
      "https://images.unsplash.com/photo-1526318472351-c75fcf070305?w=1200&q=80&auto=format",
    badge: "Signature",
    featured: true,
  },
  {
    id: "assam-fish-curry",
    name: "Assam Fish Curry",
    description: "Tamarind-based fish curry with okra and eggplant, sour and spicy.",
    price: 48,
    category: "Curries & Gravies",
    image:
      "https://images.unsplash.com/photo-1526318472351-c75fcf070305?w=1200&q=80&auto=format",
    badge: "Spicy",
    featured: true,
  },
  {
    id: "ayam-buah-keluak",
    name: "Ayam Buah Keluak",
    description: "Chicken slow-braised with black nut and a deep, earthy gravy.",
    price: 52,
    category: "Curries & Gravies",
    image:
      "https://images.unsplash.com/photo-1526318472351-c75fcf070305?w=1200&q=80&auto=format",
    badge: "Traditional Recipe",
  },
  {
    id: "beef-rendang-tok",
    name: "Beef Rendang Tok",
    description: "Slow-cooked beef in coconut and roasted spice, Penang Nyonya style.",
    price: 46,
    category: "Mains",
    image:
      "https://images.unsplash.com/photo-1544148103-0773bf10d330?w=800&q=80&auto=format",
    badge: "Signature",
    featured: true,
  },
  {
    id: "babi-pongteh",
    name: "Babi Pongteh",
    description: "Braised pork belly with fermented bean paste and shiitake mushroom.",
    price: 44,
    category: "Mains",
    image:
      "https://images.unsplash.com/photo-1544148103-0773bf10d330?w=800&q=80&auto=format",
    badge: "Traditional Recipe",
  },
  {
    id: "kangkung-belacan",
    name: "Kangkung Belacan",
    description: "Water spinach stir-fried in a punchy shrimp paste sambal.",
    price: 18,
    category: "Sides",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80&auto=format",
  },
  {
    id: "chap-chye",
    name: "Chap Chye",
    description: "Braised mixed vegetables with glass noodles and dried lily buds.",
    price: 20,
    category: "Sides",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80&auto=format",
  },
  {
    id: "sago-gula-melaka",
    name: "Sago Gula Melaka",
    description: "Chilled sago pearls in coconut milk and palm sugar syrup.",
    price: 14,
    category: "Desserts & Drinks",
    image:
      "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&q=80&auto=format",
    badge: "Popular",
  },
  {
    id: "kuih-lapis-sampler",
    name: "Kuih Lapis Sampler",
    description: "A tasting plate of traditional steamed layer kuih.",
    price: 16,
    category: "Desserts & Drinks",
    image:
      "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&q=80&auto=format",
  },
  {
    id: "teh-tarik",
    name: "Teh Tarik",
    description: "Hand-pulled frothy milk tea, served hot or over ice.",
    price: 8,
    category: "Desserts & Drinks",
    image:
      "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&q=80&auto=format",
  },
  {
    id: "air-bunga-telang",
    name: "Air Bunga Telang",
    description: "Butterfly pea flower cordial with lime, served chilled.",
    price: 10,
    category: "Desserts & Drinks",
    image:
      "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&q=80&auto=format",
  },
];

export const featuredItems = menu.filter((item) => item.featured);
