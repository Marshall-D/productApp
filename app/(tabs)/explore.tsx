import React, { useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { ProductList } from '@/components/ProductList';

export default function MyProductsScreen() {
  const [refreshKey, setRefreshKey] = useState(0);

  useFocusEffect(
    React.useCallback(() => {
      // Refresh the list when the screen comes into focus
      setRefreshKey((prev) => prev + 1);
    }, [])
  );

  return <ProductList refreshKey={refreshKey} />;
}
