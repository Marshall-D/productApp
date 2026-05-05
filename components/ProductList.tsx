import React from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  Alert,
  Dimensions,
} from 'react-native';
import { useProducts } from '../hooks/useProducts';

const { width } = Dimensions.get('window');
const itemWidth = width / 2 - 18;

interface ProductListProps {
  refreshKey?: number;
}

export const ProductList: React.FC<ProductListProps> = ({ refreshKey }) => {
  const { products, handleDeleteProduct, productCount } = useProducts();

  const handleDelete = (id: string, name: string) => {
    Alert.alert('Delete Product', `Are you sure you want to delete "${name}"?`, [
      { text: 'Cancel', onPress: () => {} },
      {
        text: 'Delete',
        onPress: () => {
          handleDeleteProduct(id);
          Alert.alert('Deleted', 'Product removed successfully');
        },
        style: 'destructive',
      },
    ]);
  };

  if (productCount === 0) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <Text className="text-6xl mb-4">📦</Text>
        <Text className="text-2xl font-bold text-gray-900 mb-2">
          No Products Yet
        </Text>
        <Text className="text-center text-gray-500 px-6">
          Add your first product to get started. You can add up to 5 products.
        </Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-white">
      {/* Header with count */}
      <View className="px-6 py-6 border-b border-gray-200">
        <Text className="text-2xl font-bold text-gray-900">
          Your Products
        </Text>
        <Text className="text-sm text-gray-500 mt-2">
          {productCount} of 5 products
        </Text>
        {/* Progress bar */}
        <View className="mt-4 h-2 bg-gray-200 rounded-full overflow-hidden">
          <View
            className="h-full bg-blue-600"
            style={{ width: `${(productCount / 5) * 100}%` }}
          />
        </View>
      </View>

      {/* Product Grid */}
      <FlatList
        key={refreshKey}
        data={products}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={{
          paddingHorizontal: 12,
          marginBottom: 12,
          gap: 12,
        }}
        contentContainerStyle={{
          paddingHorizontal: 6,
          paddingVertical: 12,
        }}
        scrollEnabled={true}
        renderItem={({ item }) => (
          <View
            className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-200"
            style={{ width: itemWidth }}
          >
            {/* Product Image */}
            {item.imageUri ? (
              <Image
                source={{ uri: item.imageUri }}
                className="w-full h-40 bg-gray-200"
                resizeMode="cover"
              />
            ) : (
              <View className="w-full h-40 bg-gray-100 items-center justify-center">
                <Text className="text-4xl">🖼️</Text>
              </View>
            )}

            {/* Product Info */}
            <View className="p-4">
              <Text
                className="font-bold text-gray-900 text-base mb-2"
                numberOfLines={2}
              >
                {item.name}
              </Text>

              <View className="flex-row items-center justify-between mb-4">
                <Text className="text-xl font-bold text-blue-600">
                  ${item.price.toFixed(2)}
                </Text>
              </View>

              {/* Delete Button */}
              <TouchableOpacity
                onPress={() => handleDelete(item.id, item.name)}
                className="bg-red-50 border border-red-200 rounded-lg py-2 px-3 items-center"
              >
                <Text className="text-red-600 font-semibold text-sm">
                  Delete
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
};
