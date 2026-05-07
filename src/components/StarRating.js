import React from 'react';
import { Pressable, Text, View } from 'react-native';

const StarRating = ({ value = 0, onChange }) => (
  <View style={{ flexDirection: 'row', gap: 6 }}>
    {[1, 2, 3, 4, 5].map((n) => (
      <Pressable key={n} onPress={() => onChange?.(n)}>
        <Text style={{ fontSize: 26 }}>{n <= value ? '⭐' : '☆'}</Text>
      </Pressable>
    ))}
  </View>
);

export default StarRating;
