import React from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  Animated,
  Dimensions,
} from 'react-native';

interface LimitModalProps {
  visible: boolean;
  onDismiss: () => void;
}

const { height } = Dimensions.get('window');

export const LimitModal: React.FC<LimitModalProps> = ({
  visible,
  onDismiss,
}) => {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onDismiss}>
      {/* Overlay */}
      <View className="flex-1 bg-black/50 items-center justify-center p-6">
        {/* Modal Content */}
        <View className="w-full bg-white rounded-2xl p-8 items-center shadow-lg">
          {/* Icon */}
          <View className="w-20 h-20 rounded-full bg-red-100 items-center justify-center mb-6">
            <Text className="text-5xl">⚠️</Text>
          </View>

          {/* Title */}
          <Text className="text-2xl font-bold text-gray-900 text-center mb-3">
            Product Limit Reached
          </Text>

          {/* Description */}
          <Text className="text-center text-gray-600 mb-8 leading-relaxed">
            You&apos;ve reached the maximum of 5 products. Delete a product to add a new one.
          </Text>

          {/* Stats */}
          <View className="w-full bg-blue-50 rounded-lg p-4 mb-8 border border-blue-200">
            <View className="flex-row items-center justify-between mb-3">
              <Text className="text-gray-700 font-medium">Products Added</Text>
              <Text className="text-2xl font-bold text-blue-600">5/5</Text>
            </View>
            <View className="h-2 bg-blue-200 rounded-full overflow-hidden">
              <View className="h-full bg-blue-600 w-full" />
            </View>
          </View>

          {/* Action Button */}
          <TouchableOpacity
            onPress={onDismiss}
            className="w-full bg-blue-600 active:bg-blue-700 rounded-lg py-4 items-center"
          >
            <Text className="text-white font-bold text-lg">Got It</Text>
          </TouchableOpacity>

          {/* Secondary Text */}
          <Text className="text-center text-gray-500 text-sm mt-6">
            Manage your products by deleting or editing existing ones.
          </Text>
        </View>
      </View>
    </Modal>
  );
};
