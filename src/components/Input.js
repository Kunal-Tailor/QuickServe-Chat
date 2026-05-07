import React from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import colors from '../constants/colors';

const Input = ({ label, error, style, ...props }) => (
  <View style={styles.wrapper}>
    {!!label && <Text style={styles.label}>{label}</Text>}
    <TextInput
      style={[styles.input, !!error && styles.errorInput, style]}
      placeholderTextColor={colors.muted}
      {...props}
    />
    {!!error && <Text style={styles.error}>{error}</Text>}
  </View>
);

const styles = StyleSheet.create({
  wrapper: { marginBottom: 14 },
  label: { color: colors.text, marginBottom: 6, fontWeight: '600' },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    backgroundColor: '#fff',
    paddingHorizontal: 14,
    paddingVertical: 12
  },
  errorInput: { borderColor: colors.danger },
  error: { color: colors.danger, marginTop: 5 }
});

export default Input;
