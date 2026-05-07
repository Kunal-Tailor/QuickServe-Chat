import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { getUserById } from '../../services/firebaseService';
import StarRating from '../../components/StarRating';

const ProviderProfileViewScreen = ({ route }) => {
  const { providerId } = route.params;
  const [provider, setProvider] = useState(null);

  useEffect(() => {
    getUserById(providerId).then(setProvider);
  }, [providerId]);

  if (!provider) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.name}>{provider.name}</Text>
      <Text>{provider.phone}</Text>
      <Text>{provider.bio || 'No bio yet'}</Text>
      <StarRating value={provider.rating || 0} />
      <Text>Total reviews: {provider.totalReviews || 0}</Text>
    </View>
  );
};

const styles = StyleSheet.create({ container: { flex: 1, padding: 16 }, name: { fontSize: 22, fontWeight: '700' } });

export default ProviderProfileViewScreen;
