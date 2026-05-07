/* Screen look: provider cards list with Chat / Accept / Reject actions */
import React, { useEffect, useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { collection, onSnapshot, query, where } from 'firebase/firestore';
import ProviderCard from '../../components/ProviderCard';
import { useAuth } from '../../context/AuthContext';
import { db } from '../../services/firebase';
import { acceptQuote } from '../../services/firebaseService';

const JobResponsesScreen = ({ route, navigation }) => {
  const { jobId } = route.params;
  const { user } = useAuth();
  const [quotes, setQuotes] = useState([]);

  useEffect(() => {
    const unsub = onSnapshot(query(collection(db, 'quotes'), where('jobId', '==', jobId)), (snap) =>
      setQuotes(snap.docs.map((d) => ({ id: d.id, ...d.data() })))
    );
    return unsub;
  }, [jobId]);

  const onAccept = async (quote) => {
    const chatId = await acceptQuote({ quoteId: quote.id, jobId, customerId: user.uid, providerId: quote.providerId });
    navigation.navigate('Chat', { chatId, jobId });
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={quotes}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => (
          <ProviderCard
            item={item}
            onChat={() => navigation.navigate('Chat', { chatId: `${jobId}_${user.uid}_${item.providerId}`, jobId })}
            onAccept={() => onAccept(item)}
            onReject={() => {}}
          />
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({ container: { flex: 1, padding: 14, backgroundColor: '#f8fafc' } });

export default JobResponsesScreen;
