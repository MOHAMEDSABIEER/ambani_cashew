
export interface FAQItem {
  question: string;
  answer: string;
}

export interface ReviewItem {
  name: string;
  date: string;
  rating: number;
  title: string;
  text: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  subcategory: string;
  pricePerKg: number | null;
  price: number;
  originalPrice: number;
  discount: number;
  rating: number;
  image: string;
  weights: string[];
  description: string;
  benefits: string[];
  nutrients: Record<string, string>;
  specifications: Record<string, string>;
  faq: FAQItem[];
  reviews: ReviewItem[];
  inStock: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  picture: string;
}

export interface CartItem extends Product {
  selectedWeight: string;
  quantity: number;
}

export interface Address {
  fullName: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  landmark?: string;
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  total: number;
  status: string;
  address: Address;
}
