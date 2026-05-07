/* Screen look: tabs for Active/Completed/Cancelled with compact booking cards */
import React, { useEffect, useMemo, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { collection, onSnapshot, query, where } from 'firebase/firestore';
import JobCard from '../../components/JobCard';
import { useAuth } from '../../context/AuthContext';
import { db } from '../../services/firebase';

const CustomerBookingsScreen = ({ navigation }) => {
  const { user } = useAuth();
  const [tab, setTab] = useState('active');
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    const unsub = onSnapshot(query(collection(db, 'jobs'), where('customerId', '==', user.uid)), (snap) =>
      setJobs(snap.docs.map((d) => ({ id: d.id, ...d.data() })))
    );
    return unsub;
  }, [user.uid]);

  const filtered = useMemo(() => {
    if (tab === 'active') return jobs.filter((j) => ['pending', 'accepted', 'in_progress'].includes(j.status));
    if (tab === 'completed') return jobs.filter((j) => j.status === 'completed');
    return jobs.filter((j) => j.status === 'cancelled');
  }, [jobs, tab]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.tabs}>
        {['active', 'completed', 'cancelled'].map((t) => <Text key={t} style={[styles.tab, tab === t && styles.active]} onPress={() => setTab(t)}>{t}</Text>)}
      </View>
      <FlatList data={filtered} keyExtractor={(i) => i.id} renderItem={({ item }) => <JobCard item={item} onPress={() => {
        if (item.chatId) {
          navigation.navigate('Chat', { jobId: item.id, chatId: item.chatId });
        } else {
          navigation.navigate('JobResponses', { jobId: item.id });
        }
      }} />} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f8fafc' },
  tabs: { flexDirection: 'row', gap: 8, marginBottom: 12 },
  tab: { paddingVertical: 8, paddingHorizontal: 12, borderRadius: 999, backgroundColor: '#e2e8f0', textTransform: 'capitalize' },
  active: { backgroundColor: '#128C7E', color: '#fff' }
});

export default CustomerBookingsScreen;
