import React from 'react';
import { ActivityIndicator, View } from 'react-native';
import colors from '../constants/colors';

const LoadingSpinner = () => (
  <View style={{ padding: 20 }}>
    <ActivityIndicator size="large" color={colors.primary} />
  </View>
);

export default LoadingSpinner;
