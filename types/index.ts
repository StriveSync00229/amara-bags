export interface Product {
  id: string;
  name: string;
  category: "main" | "dos" | "tote" | "pochette" | "accessoire";
  description: string;
  image: string;
  material: string;
  colors: string[];
  price: string;
  available: boolean;
  badge: string | null;
  featured: boolean;
  customizable: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  city: string;
  avatar: string;
  rating: 1 | 2 | 3 | 4 | 5;
  product: string;
  text: string;
}

export interface Material {
  id: string;
  name: string;
  description: string;
  image: string;
  badge: string;
  color: string;
}

export interface SavoirFaireStep {
  id: string;
  step: number;
  title: string;
  description: string;
  icon: string;
  image: string;
  duration: string;
}

export interface Collection {
  id: string;
  name: string;
  count: number;
  image: string;
  size: "large" | "medium" | "small";
}

export interface Stat {
  id: string;
  value: number;
  suffix: string;
  label: string;
  icon: string;
}

export interface NavLink {
  label: string;
  href: string;
}
