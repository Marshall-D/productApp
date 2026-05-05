import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { useProducts } from '../hooks/useProducts';
import { OperationSuccessModal } from './OperationSuccessModal';
import { ValidationModal } from './ValidationModal';

export const ProductForm: React.FC<{ onProductAdded?: () => void }> = ({
  onProductAdded,
}) => {
  const [productName, setProductName] = useState('');
  const [productPrice, setProductPrice] = useState('');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [validationMessage, setValidationMessage] = useState('');
  const [validationTitle, setValidationTitle] = useState('Validation Error');
  const [showValidationModal, setShowValidationModal] = useState(false);
  const [showAddSuccessModal, setShowAddSuccessModal] = useState(false);

  const { handleAddProduct, canAddMore } = useProducts();

  const openValidationModal = (message: string, title = 'Validation Error') => {
    setValidationTitle(title);
    setValidationMessage(message);
    setShowValidationModal(true);
  };

  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      openValidationModal('Please grant camera roll permissions', 'Permission Needed');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      setSelectedImage(result.assets[0].uri);
    }
  };

  const handleAddProduct_Click = async () => {
    if (!productName.trim()) {
      openValidationModal('Please enter a product name');
      return;
    }

    if (!productPrice.trim()) {
      openValidationModal('Please enter a price');
      return;
    }

    const price = parseFloat(productPrice);
    if (isNaN(price) || price <= 0) {
      openValidationModal('Please enter a valid price');
      return;
    }

    setIsLoading(true);

    try {
      const success = handleAddProduct({
        name: productName,
        price,
        imageUri: selectedImage || null,
      });

      if (success) {
        setProductName('');
        setProductPrice('');
        setSelectedImage(null);
        setShowAddSuccessModal(true);
        onProductAdded?.();
      } else {
        openValidationModal('You can only add up to 5 products', 'Limit Reached');
      }
    } catch (error) {
      openValidationModal('Failed to add product. Please try again.', 'Error');
      console.log('[v0] Error adding product:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <ScrollView className="flex-1 bg-white px-6 pt-14 pb-8">
        {/* Header */}
        <Text className="text-3xl font-bold text-gray-900 mb-2">Add Product</Text>
        <Text className="text-gray-500 mb-8">
          Create a new product with name, price, and photo
        </Text>

      {/* Image Picker */}
      <TouchableOpacity
        onPress={pickImage}
        className="mb-8 border-2 border-dashed border-blue-400 rounded-lg py-12 bg-blue-50 items-center justify-center"
      >
        {selectedImage ? (
          <Image
            source={{ uri: selectedImage }}
            className="w-full h-48 rounded-lg"
            resizeMode="cover"
          />
        ) : (
          <View className="items-center">
            <Text className="text-5xl mb-3">📷</Text>
            <Text className="text-lg font-semibold text-gray-700">
              Tap to add photo
            </Text>
            <Text className="text-sm text-gray-500 mt-2">
              Choose an image for your product
            </Text>
          </View>
        )}
      </TouchableOpacity>

      {/* Product Name Input */}
      <View className="mb-6">
        <Text className="text-sm font-semibold text-gray-700 mb-2">
          Product Name
        </Text>
        <TextInput
          placeholder="Enter product name"
          value={productName}
          onChangeText={setProductName}
          className="border border-gray-300 rounded-lg px-4 py-3 text-base text-gray-900"
          placeholderTextColor="#999"
        />
      </View>

      {/* Product Price Input */}
      <View className="mb-8">
        <Text className="text-sm font-semibold text-gray-700 mb-2">
          Price (₦)
        </Text>
        <TextInput
          placeholder="Enter price"
          value={productPrice}
          onChangeText={setProductPrice}
          keyboardType="decimal-pad"
          className="border border-gray-300 rounded-lg px-4 py-3 text-base text-gray-900"
          placeholderTextColor="#999"
        />
      </View>

      {/* Submit Button */}
      <TouchableOpacity
        onPress={handleAddProduct_Click}
        disabled={isLoading || !canAddMore()}
        className={`py-4 px-6 rounded-lg mb-4 items-center justify-center ${
          canAddMore()
            ? 'bg-blue-600 active:bg-blue-700'
            : 'bg-gray-300'
        }`}
      >
        <Text
          className={`font-semibold text-lg ${
            canAddMore() ? 'text-white' : 'text-gray-500'
          }`}
        >
          {isLoading ? 'Adding...' : 'Add Product'}
        </Text>
      </TouchableOpacity>

        {!canAddMore() && (
          <View className="bg-red-50 border border-red-200 rounded-lg p-4">
            <Text className="text-red-700 font-semibold text-center">
              Product limit reached (5/5)
            </Text>
          </View>
        )}
      </ScrollView>

      <ValidationModal
        visible={showValidationModal}
        title={validationTitle}
        message={validationMessage}
        onClose={() => setShowValidationModal(false)}
        onRequestClose={() => setShowValidationModal(false)}
      />

      <OperationSuccessModal
        visible={showAddSuccessModal}
        title="Product Added"
        message="Product added successfully."
        primaryLabel="OK"
        onClose={() => setShowAddSuccessModal(false)}
        onRequestClose={() => setShowAddSuccessModal(false)}
      />
    </>
  );
};
