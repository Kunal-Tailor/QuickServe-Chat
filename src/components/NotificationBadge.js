import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const NotificationBadge = ({ count = 0 }) => {
  if (!count) return null;
  return (
    <View style={styles.badge}>
      <Text style={styles.text}>{count > 99 ? '99+' : count}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#ef4444',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4
  },
  text: { color: '#fff', fontSize: 11, fontWeight: '700' }
});

export default NotificationBadge;
