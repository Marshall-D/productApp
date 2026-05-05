import React, { useEffect, useRef } from 'react';
import { Modal, View, Text, TouchableOpacity, Animated } from 'react-native';

type ModalVariant = 'success' | 'error' | 'warning' | 'info';
type ButtonTone = 'default' | 'destructive';

interface BaseStatusModalProps {
  visible: boolean;
  title: string;
  message: string;
  variant: ModalVariant;
  primaryLabel: string;
  onPrimary: () => void;
  secondaryLabel?: string;
  onSecondary?: () => void;
  onRequestClose?: () => void;
  primaryTone?: ButtonTone;
}

const variantStyles: Record<
  ModalVariant,
  {
    icon: string;
    iconBgClass: string;
    iconTextClass: string;
  }
> = {
  success: {
    icon: '✓',
    iconBgClass: 'bg-green-100',
    iconTextClass: 'text-green-700',
  },
  error: {
    icon: '✕',
    iconBgClass: 'bg-red-100',
    iconTextClass: 'text-red-700',
  },
  warning: {
    icon: '!',
    iconBgClass: 'bg-orange-100',
    iconTextClass: 'text-orange-700',
  },
  info: {
    icon: 'i',
    iconBgClass: 'bg-red-100',
    iconTextClass: 'text-red-700',
  },
};

export const BaseStatusModal: React.FC<BaseStatusModalProps> = ({
  visible,
  title,
  message,
  variant,
  primaryLabel,
  onPrimary,
  secondaryLabel,
  onSecondary,
  onRequestClose,
  primaryTone = 'default',
}) => {
  const opacity = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    if (visible) {
      opacity.setValue(0);
      scale.setValue(0.8);
      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 180,
          useNativeDriver: true,
        }),
        Animated.timing(scale, {
          toValue: 1,
          duration: 180,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [visible, opacity, scale]);

  const { icon, iconBgClass, iconTextClass } = variantStyles[variant];
  const isDestructive = primaryTone === 'destructive';

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onRequestClose ?? onPrimary}
    >
      <View className="flex-1 items-center justify-center bg-black/50 px-6">
        <Animated.View
          style={{ opacity, transform: [{ scale }] }}
          className="w-full rounded-2xl bg-white px-6 py-6 items-center"
        >
          <View className={`mb-5 h-16 w-16 items-center justify-center rounded-full ${iconBgClass}`}>
            <Text className={`text-3xl font-bold ${iconTextClass}`}>{icon}</Text>
          </View>

          <Text className="mb-2 text-center text-[20px] font-semibold text-gray-900">
            {title}
          </Text>
          <Text className="mb-6 text-center text-sm text-gray-500">{message}</Text>

          <View className="w-full gap-3">
            <TouchableOpacity
              accessibilityRole="button"
              accessibilityLabel={primaryLabel}
              onPress={onPrimary}
              className={`w-full rounded-lg py-3 items-center ${
                isDestructive ? 'bg-red-600 active:bg-red-700' : 'bg-blue-600 active:bg-blue-700'
              }`}
            >
              <Text className="text-base font-semibold text-white">{primaryLabel}</Text>
            </TouchableOpacity>

            {secondaryLabel && onSecondary ? (
              <TouchableOpacity
                accessibilityRole="button"
                accessibilityLabel={secondaryLabel}
                onPress={onSecondary}
                className="w-full rounded-lg border border-gray-300 bg-white py-3 items-center"
              >
                <Text className="text-base font-semibold text-gray-700">{secondaryLabel}</Text>
              </TouchableOpacity>
            ) : null}
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
};
