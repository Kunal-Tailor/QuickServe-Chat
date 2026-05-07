import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Button from './Button';
import colors from '../constants/colors';

const JobCard = ({ item, onPress }) => (
  <View style={styles.card}>
    <Text style={styles.title}>{item.title}</Text>
    <Text style={styles.sub}>{item.category} • {item.urgency}</Text>
    <Text style={styles.sub}>Budget: ${item.budgetMin} - ${item.budgetMax}</Text>
    {!!onPress && <Button title="Open" onPress={() => onPress(item)} style={{ marginTop: 10 }} />}
  </View>
);

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', borderRadius: 14, padding: 14, marginBottom: 12 },
  title: { fontWeight: '700', color: colors.text, fontSize: 16 },
  sub: { color: colors.muted, marginTop: 4 }
});

export default JobCard;
