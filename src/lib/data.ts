import { products } from '../data/products';
import { categories } from '../data/categories';
import { Product, Category } from '../types';

export const getProducts = (): Product[] => {
  return products;
};

export const getAvailableProducts = (): Product[] => {
  return products.filter(p => p.disponible);
};

export const getProductBySlug = (slug: string): Product | undefined => {
  return products.find(p => p.slug === slug);
};

export const getProductsByCategory = (categorySlug: string): Product[] => {
  return products.filter(p => p.categoria === categorySlug && p.disponible);
};

export const getCategories = (): Category[] => {
  return categories;
};

export const getCategoryBySlug = (slug: string): Category | undefined => {
  return categories.find(c => c.slug === slug);
};
