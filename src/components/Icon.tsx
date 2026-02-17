import React from 'react';
import { Text, StyleSheet } from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { COLORS } from '../constants/config';

interface IconProps {
  name: string;
  size?: number;
  color?: string;
  style?: any;
}

/**
 * Safe Icon Component with fallback
 * Handles cases where react-native-vector-icons might not be properly loaded
 */
export const Icon: React.FC<IconProps> = ({
  name,
  size = 24,
  color = COLORS.text,
  style,
}) => {
  try {
    return (
      <MaterialIcons
        name={name}
        size={size}
        color={color}
        style={style}
      />
    );
  } catch (error) {
    // Fallback to text if icons fail to load
    console.warn('Icon failed to load:', name, error);
    return (
      <Text style={[styles.fallback, { fontSize: size, color }, style]}>
        ●
      </Text>
    );
  }
};

const styles = StyleSheet.create({
  fallback: {
    textAlign: 'center',
  },
});
