import { useCallback } from 'react';
import { useProductStore, type Product } from '../store/productStore';

export const useProducts = () => {
  const products = useProductStore((state) => state.products);
  const addProduct = useProductStore((state) => state.addProduct);
  const updateProduct = useProductStore((state) => state.updateProduct);
  const deleteProduct = useProductStore((state) => state.deleteProduct);
  const productCount = useProductStore((state) => state.products.length);
  const canAddMore = useProductStore((state) => state.products.length < 5);

  const handleAddProduct = useCallback(
    (product: Omit<Product, 'id' | 'createdAt'>) => {
      return addProduct(product);
    },
    [addProduct]
  );

  const handleUpdateProduct = useCallback(
    (id: string, updates: Partial<Omit<Product, 'id' | 'createdAt'>>) => {
      updateProduct(id, updates);
    },
    [updateProduct]
  );

  const handleDeleteProduct = useCallback(
    (id: string) => {
      deleteProduct(id);
    },
    [deleteProduct]
  );

  return {
    products,
    handleAddProduct,
    handleUpdateProduct,
    handleDeleteProduct,
    canAddMore: () => canAddMore,
    productCount,
  };
};
