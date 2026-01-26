
export interface RawProduct {
  id: string;
  name: string;
  category: string;
  subcategory: string;
  pricePerKg: number;
  weights: string[];
  image: string;
  inStock: boolean;
}

export const PRODUCTS: RawProduct[] = [
  {
    id: "plain-cashew-w240",
    name: "Plain cashew",
    category: "Cashew",
    subcategory: "W240",
    pricePerKg: 700,
    weights: ["50g", "100g", "250g", "500g", "1kg"],
    image: "images/products/cashews/cashew-240-lwp-wsw.jpeg",
    inStock: false
  },
  {
    id: "plain-cashew-w320",
    name: "Plain cashew",
    category: "Cashew",
    subcategory: "W320",
    pricePerKg: 750,
    weights: ["50g", "100g", "250g", "500g", "1kg"],
    image: "images/products/cashews/cashew-320-jh.jpeg",
    inStock: true
  },
  {
    id: "plain-cashew-jh",
    name: "Plain cashew",
    category: "Cashew",
    subcategory: "JH",
    pricePerKg: 750,
    weights: ["50g", "100g", "250g", "500g", "1kg"],
    image: "images/products/cashews/cashew-320-jh.jpeg",
    inStock: true
  },
  {
    id: "plain-cashew-lwp",
    name: "Plain cashew",
    category: "Cashew",
    subcategory: "LWP",
    pricePerKg: 650,
    weights: ["50g", "100g", "250g", "500g", "1kg"],
    image: "images/products/cashews/cashew-240-lwp-wsw.jpeg",
    inStock: true
  },
  {
    id: "plain-cashew-lwp2",
    name: "Plain cashew",
    category: "Cashew",
    subcategory: "LWP2",
    pricePerKg: 560,
    weights: ["50g", "100g", "250g", "500g", "1kg"],
    image: "images/products/cashew-w240-premium.jpeg",
    inStock: true
  },
  {
    id: "plain-cashew-wsw",
    name: "Plain cashew",
    category: "Cashew",
    subcategory: "WSW",
    pricePerKg: 650,
    weights: ["50g", "100g", "250g", "500g", "1kg"],
    image: "images/products/cashews/cashew-240-lwp-wsw.jpeg",
    inStock: true
  },
  {
    id: "plain-cashew-w180",
    name: "Plain cashew",
    category: "Cashew",
    subcategory: "W180",
    pricePerKg: 975,
    weights: ["50g", "100g", "250g", "500g", "1kg"],
    image: "images/products/cashews/cashew-w180-w210.jpeg",
    inStock: true
  },
  {
    id: "plain-cashew-w210",
    name: "Plain cashew",
    category: "Cashew",
    subcategory: "W210",
    pricePerKg: 925,
    weights: ["50g", "100g", "250g", "500g", "1kg"],
    image: "images/products/cashews/cashew-w180-w210.jpeg",
    inStock: true
  },
  {
    id: "salted-cashew-pepper",
    name: "Salted cashew",
    category: "Cashew",
    subcategory: "Pepper salted",
    pricePerKg: 950,
    weights: ["50g", "100g", "250g", "500g", "1kg"],
    image: "images/products/cashews/pepper-salted-cashew.jpeg",
    inStock: true
  },
  {
    id: "salted-cashew-golden-flame",
    name: "Salted cashew",
    category: "Cashew",
    subcategory: "Golden flame",
    pricePerKg: 950,
    weights: ["50g", "100g", "250g", "500g", "1kg"],
    image: "images/products/cashews/salted-cashew.jpeg",
    inStock: true
  },
  {
    id: "pistachio-roasted",
    name: "Pistachio Kernels",
    category: "Pistachio",
    subcategory: "Roasted",
    pricePerKg: 1200,
    weights: ["50g", "100g", "250g", "500g", "1kg"],
    image: "images/products/nuts/pistachio.jpeg",
    inStock: true
  },
  {
    id: "dates-seeded",
    name: "Dates",
    category: "Dates",
    subcategory: "Seeded",
    pricePerKg: 360,
    weights: ["50g", "100g", "250g", "500g", "1kg"],
    image: "images/products/dried-fruits/dates.jpeg",
    inStock: true
  },
  {
    id: "walnut-processed",
    name: "Walnut",
    category: "Walnut",
    subcategory: "Processed",
    pricePerKg: 1200,
    weights: ["50g", "100g", "250g", "500g", "1kg"],
    image: "images/products/nuts/walnuts.jpeg",
    inStock: true
  },
  {
    id: "black-kismis",
    name: "Black kismis",
    category: "Black Kismis",
    subcategory: "Processed",
    pricePerKg: 400,
    weights: ["50g", "100g", "250g", "500g", "1kg"],
    image: "images/BLACK KISMIS.jpeg",
    inStock: true
  },
  {
    id: "kismis",
    name: "Kismis",
    category: "Black Kismis",
    subcategory: "Processed",
    pricePerKg: 500,
    weights: ["50g", "100g", "250g", "500g", "1kg"],
    image: "images/products/dried-fruits/green-kismis.jpeg",
    inStock: true
  },
  {
    id: "fig",
    name: "Fig",
    category: "Fig",
    subcategory: "Processed",
    pricePerKg: 1300,
    weights: ["50g", "100g", "250g", "500g", "1kg"],
    image: "images/products/dried-fruits/dry-fig.jpeg",
    inStock: true
  },
  {
    id: "amla",
    name: "Amla",
    category: "Amla",
    subcategory: "Processed",
    pricePerKg: 400,
    weights: ["50g", "100g", "250g", "500g", "1kg"],
    image: "images/products/dried-fruits/dry-amla.jpeg",
    inStock: true
  },
  {
    id: "cashew-milk",
    name: "Healthy mix",
    category: "Health Mix",
    subcategory: "Cashew milk",
    pricePerKg: 1200,
    weights: ["50ml", "100ml", "500ml"],
    image: "images/products/health-mix/cashew-milk.jpeg",
    inStock: true
  },
  {
    id: "healthy-drink",
    name: "Healthy mix",
    category: "Health Mix",
    subcategory: "Healthy drink",
    pricePerKg: 1100,
    weights: ["50ml", "100ml", "500ml"],
    image: "images/products/health-mix/healthy-drink.jpeg",
    inStock: true
  },
  {
    id: "ambani-immuno-mix",
    name: "Healthy mix",
    category: "Health Mix",
    subcategory: "Ambani immuno mix",
    pricePerKg: 1400,
    weights: ["50ml", "100ml", "500ml"],
    image: "images/products/health-mix/immuno-mix.jpeg",
    inStock: true
  },
  {
    id: "ambani-choco-nut",
    name: "Healthy mix",
    category: "Health Mix",
    subcategory: "Ambani choco nut",
    pricePerKg: 1300,
    weights: ["50ml", "100ml", "500ml"],
    image: "images/products/health-mix/choco-nut.jpeg",
    inStock: true
  },
  {
    id: "ambani-power-mix",
    name: "Healthy mix",
    category: "Health Mix",
    subcategory: "Ambani power mix",
    pricePerKg: 1500,
    weights: ["50ml", "100ml", "500ml"],
    image: "images/products/health-mix/power-mix.jpeg",
    inStock: true
  },
  {
    id: "gift-packs",
    name: "Mixed",
    category: "Cashew",
    subcategory: "Gift packs",
    pricePerKg: 1600,
    weights: ["50g", "100g", "250g", "500g", "1kg"],
    image: "images/products/cashews/gift-packs.png",
    inStock: true
  },
  {
    id: "almonds-california-plain",
    name: "Almonds",
    category: "Cashew",
    subcategory: "Plain",
    pricePerKg: 800,
    weights: ["50g", "100g", "250g", "500g", "1kg"],
    image: "images/products/nuts/almonds.jpeg",
    inStock: true
  }
];
