
// Fix: Import React to provide access to the React namespace
import React from 'react';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  category: MenuCategory;
  image?: string;
  isPopular?: boolean;
}

export enum MenuCategory {
  SARAPAN = 'Sarapan',
  BRUNCH = 'Brunch',
  MAKAN_SIANG = 'Makan Siang',
  MAKAN_MALAM = 'Makan Malam',
  KOPI_TEH = 'Kopi & Teh',
  HIDANGAN_PENUTUP = 'Hidangan Penutup',
  ANAK = 'Menu Anak'
}

export interface Testimonial {
  id: number;
  name: string;
  rating: number;
  comment: string;
  role?: string;
}

export interface Feature {
  id: string;
  label: string;
  // Fix: React.ReactNode requires React to be imported in the file scope
  icon: React.ReactNode;
}
