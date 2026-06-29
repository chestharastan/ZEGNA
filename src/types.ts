/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  name: string;
  category: 'mens' | 'womens' | 'accessories' | 'atelier';
  subCategory: string;
  price: number;
  originalPrice?: number;
  description: string;
  details: string[];
  image: string;
  images: string[];
  sizes: string[];
  colors: { name: string; hex: string }[];
  rating: number;
  isNew?: boolean;
  isFeatured?: boolean;
}

export interface CartItem {
  product: Product;
  selectedSize: string;
  selectedColor: { name: string; hex: string };
  quantity: number;
  customizations?: SuitCustomization; // If added from Tailoring Atelier
}

export interface SuitCustomization {
  fabric: {
    id: string;
    name: string;
    material: string;
    color: string;
    hex: string;
    price: number;
    image: string;
  };
  jacketStyle: {
    id: string;
    name: string;
    description: string;
    price: number;
  };
  lapel: {
    id: string;
    name: string;
    description: string;
  };
  lining: {
    id: string;
    name: string;
    hex: string;
    price: number;
  };
  buttons: {
    id: string;
    name: string;
    price: number;
  };
  fitType: 'slim' | 'regular' | 'athletic';
  monogram: string;
}

export interface StylistMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: Date;
  suggestedProducts?: Product[];
}
