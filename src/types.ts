export interface Product {
  id: string;
  name: string;
  category: 'sand_granite' | 'timber' | 'blocks' | 'cement' | 'general';
  description: string;
  subDescription: string;
  price: number; // in Nigerian Naira (NGN)
  image: string;
  unit: string; // e.g., "per 15-Ton Truck", "per Planks Section", "per Block", "per Bag"
  features: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface QuoteFormData {
  fullName: string;
  phone: string;
  email: string;
  material: string;
  quantity: string;
  deliveryLocation: string;
  projectType: string;
  message: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  text: string;
  rating: number;
  company?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
}
