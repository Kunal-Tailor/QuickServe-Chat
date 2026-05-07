import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import Button from './Button';

const ProviderCard = ({ item, onChat, onAccept, onReject }) => (
  <View style={styles.card}>
    <View style={styles.row}>
      <Image source={{ uri: item.photoURL || 'https://i.pravatar.cc/100' }} style={styles.img} />
      <View style={{ flex: 1 }}>
        <Text style={styles.name}>{item.name || 'Provider'}</Text>
        <Text>⭐ {item.rating || 4.5} • ${item.price}</Text>
        <Text numberOfLines={1}>{item.message}</Text>
      </View>
    </View>
    <View style={styles.actions}>
      <Button title="Chat" onPress={onChat} style={{ flex: 1 }} />
      <Button title="Accept" variant="secondary" onPress={onAccept} style={{ flex: 1 }} />
      <Button title="Reject" variant="danger" onPress={onReject} style={{ flex: 1 }} />
    </View>
  </View>
);

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', borderRadius: 14, padding: 12, marginBottom: 12 },
  row: { flexDirection: 'row', gap: 10 },
  img: { width: 50, height: 50, borderRadius: 25 },
  name: { fontWeight: '700' },
  actions: { flexDirection: 'row', gap: 8, marginTop: 10 }
});

export default ProviderCard;
