import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { useProducts } from '../hooks/useProducts';
import { OperationSuccessModal } from './OperationSuccessModal';
import { ValidationModal } from './ValidationModal';

export const ProductForm: React.FC<{ onProductAdded?: () => void }> = ({
  onProductAdded,
}) => {
  const scrollViewRef = useRef<ScrollView>(null);
  const [productName, setProductName] = useState('');
  const [productPrice, setProductPrice] = useState('');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [productNameY, setProductNameY] = useState(0);
  const [productPriceY, setProductPriceY] = useState(0);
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

  const imagePickerOptions: ImagePicker.ImagePickerOptions = {
    mediaTypes: ['images'],
    allowsEditing: true,
    aspect: [1, 1],
    quality: 0.8,
  };

  const pickImageFromLibrary = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      openValidationModal('Please grant photo library permissions', 'Permission Needed');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync(imagePickerOptions);

    if (!result.canceled) {
      setSelectedImage(result.assets[0].uri);
    }
  };

  const takePhoto = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) {
      openValidationModal('Please grant camera permissions', 'Permission Needed');
      return;
    }

    const result = await ImagePicker.launchCameraAsync(imagePickerOptions);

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

  const scrollToInput = (y: number, offset = 120) => {
    const targetY = Math.max(0, y - offset);
    const delay = Platform.OS === 'android' ? 180 : 80;

    requestAnimationFrame(() => {
      scrollViewRef.current?.scrollTo({
        y: targetY,
        animated: true,
      });
    });

    // Run a second pass after keyboard opens for more reliable positioning.
    setTimeout(() => {
      scrollViewRef.current?.scrollTo({
        y: targetY,
        animated: true,
      });
    }, delay);
  };

  return (
    <>
      <KeyboardAvoidingView
        className="flex-1 bg-white"
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
      >
        <ScrollView
          ref={scrollViewRef}
          className="flex-1 px-6 pt-14 pb-8"
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{ paddingBottom: selectedImage ? 180 : 90 }}
        >
          {/* Header */}
          <Text className="text-3xl font-bold text-gray-900 mb-2">Add Product</Text>
          <Text className="text-gray-500 mb-8">
            Create a new product with name, price, and photo
          </Text>

        {/* Image Picker */}
        <View className="mb-8 border-2 border-dashed border-blue-400 rounded-lg py-8 px-4 bg-blue-50 items-center justify-center">
          {selectedImage ? (
            <>
              <Image
                source={{ uri: selectedImage }}
                className="w-full h-48 rounded-lg"
                resizeMode="cover"
              />
              <View className="w-full flex-row mt-4 gap-3">
                <TouchableOpacity
                  onPress={takePhoto}
                  className="flex-1 bg-blue-600 rounded-lg py-3 items-center"
                >
                  <Text className="text-white font-semibold">Retake Photo</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={pickImageFromLibrary}
                  className="flex-1 bg-white border border-blue-300 rounded-lg py-3 items-center"
                >
                  <Text className="text-blue-700 font-semibold">Choose Another</Text>
                </TouchableOpacity>
              </View>
            </>
          ) : (
            <View className="items-center w-full">
              <Text className="text-5xl mb-3">📷</Text>
              <Text className="text-lg font-semibold text-gray-700">
                Add product photo
              </Text>
              <Text className="text-sm text-gray-500 mt-2 mb-5">
                Use your camera or photo library
              </Text>
              <View className="w-full flex-row gap-3">
                <TouchableOpacity
                  onPress={takePhoto}
                  className="flex-1 bg-blue-600 rounded-lg py-3 items-center"
                >
                  <Text className="text-white font-semibold">Take Photo</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={pickImageFromLibrary}
                  className="flex-1 bg-white border border-blue-300 rounded-lg py-3 items-center"
                >
                  <Text className="text-blue-700 font-semibold">Choose from Library</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </View>

      {/* Product Name Input */}
      <View
        className="mb-6"
        onLayout={(event) => setProductNameY(event.nativeEvent.layout.y)}
      >
        <Text className="text-sm font-semibold text-gray-700 mb-2">
          Product Name
        </Text>
        <TextInput
          placeholder="Enter product name"
          value={productName}
          onChangeText={setProductName}
          onFocus={() => scrollToInput(productNameY, 110)}
          className="border border-gray-300 rounded-lg px-4 py-3 text-base text-gray-900"
          placeholderTextColor="#999"
        />
      </View>

      {/* Product Price Input */}
      <View
        className="mb-8"
        onLayout={(event) => setProductPriceY(event.nativeEvent.layout.y)}
      >
        <Text className="text-sm font-semibold text-gray-700 mb-2">
          Price (₦)
        </Text>
        <TextInput
          placeholder="Enter price"
          value={productPrice}
          onChangeText={setProductPrice}
          onFocus={() => {
            setTimeout(() => scrollToInput(productPriceY, selectedImage ? 220 : 150), 40);
          }}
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
      </KeyboardAvoidingView>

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
