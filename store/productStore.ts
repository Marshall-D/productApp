import * as Crypto from 'expo-crypto';
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface Product {
  id: string;
  name: string;
  price: number;
  imageUri: string | null;
  createdAt: number;
}

export interface ProductStore {
  products: Product[];
  addProduct: (product: Omit<Product, 'id' | 'createdAt'>) => boolean;
  updateProduct: (id: string, updates: Partial<Omit<Product, 'id' | 'createdAt'>>) => void;
  deleteProduct: (id: string) => void;
  getProducts: () => Product[];
  canAddMore: () => boolean;
  getProductCount: () => number;
  clearAllProducts: () => void;
}

export const useProductStore = create<ProductStore>()(
  persist(
    (set, get) => ({
      products: [],

      addProduct: (product) => {
        const { products } = get();
        if (products.length >= 5) {
          return false;
        }
        const newProduct: Product = {
          ...product,
          id: Crypto.randomUUID(),
          createdAt: Date.now(),
        };
        set((state) => ({
          products: [...state.products, newProduct],
        }));
        return true;
      },

      updateProduct: (id, updates) => {
        set((state) => ({
          products: state.products.map((product) =>
            product.id === id ? { ...product, ...updates } : product
          ),
        }));
      },

      deleteProduct: (id) => {
        set((state) => ({
          products: state.products.filter((product) => product.id !== id),
        }));
      },

      getProducts: () => get().products,

      canAddMore: () => get().products.length < 5,

      getProductCount: () => get().products.length,

      clearAllProducts: () => {
        set({ products: [] });
      },
    }),
    {
      name: 'product-store',
      storage: createJSONStorage(() => AsyncStorage),
      version: 1,
    }
  )
);
