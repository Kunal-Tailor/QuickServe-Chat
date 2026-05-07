import React from 'react';
import { Text, View } from 'react-native';

const EmptyState = ({ title }) => (
  <View style={{ paddingVertical: 30, alignItems: 'center' }}>
    <Text style={{ color: '#64748b' }}>{title}</Text>
  </View>
);

export default EmptyState;
