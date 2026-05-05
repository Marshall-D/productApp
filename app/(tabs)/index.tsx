import React, { useState } from 'react';
import { ProductForm } from '@/components/ProductForm';
import { LimitModal } from '@/components/LimitModal';
import { useProducts } from '@/hooks/useProducts';

export default function AddProductScreen() {
  const [showLimitModal, setShowLimitModal] = useState(false);
  const { canAddMore } = useProducts();

  const handleProductAdded = () => {
    if (!canAddMore()) {
      setShowLimitModal(true);
    }
  };

  return (
    <>
      <ProductForm onProductAdded={handleProductAdded} />
      <LimitModal visible={showLimitModal} onDismiss={() => setShowLimitModal(false)} />
    </>
  );
}
