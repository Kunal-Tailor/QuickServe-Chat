import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import colors from '../constants/colors';

const Button = ({ title, onPress, variant = 'primary', style, textStyle, disabled }) => (
  <Pressable
    onPress={onPress}
    disabled={disabled}
    style={[styles.base, styles[variant], disabled && styles.disabled, style]}
  >
    <Text style={[styles.text, variant === 'secondary' && { color: colors.text }, textStyle]}>{title}</Text>
  </Pressable>
);

const styles = StyleSheet.create({
  base: { paddingVertical: 14, borderRadius: 12, alignItems: 'center' },
  primary: { backgroundColor: colors.primary },
  secondary: { backgroundColor: '#EAF6F5' },
  danger: { backgroundColor: colors.danger },
  text: { color: '#fff', fontWeight: '700' },
  disabled: { opacity: 0.6 }
});

export default Button;
