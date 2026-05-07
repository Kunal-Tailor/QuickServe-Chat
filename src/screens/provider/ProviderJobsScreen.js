/* Screen look: segmented active/completed jobs with earning badges */
import React, { useEffect, useMemo, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { collection, onSnapshot, query, where } from 'firebase/firestore';
import JobCard from '../../components/JobCard';
import { useAuth } from '../../context/AuthContext';
import { db } from '../../services/firebase';

const ProviderJobsScreen = ({ navigation }) => {
  const { user } = useAuth();
  const [tab, setTab] = useState('active');
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    const unsub = onSnapshot(query(collection(db, 'jobs'), where('providerId', '==', user.uid)), (snap) =>
      setJobs(snap.docs.map((d) => ({ id: d.id, ...d.data() })))
    );
    return unsub;
  }, [user.uid]);

  const filtered = useMemo(() => (tab === 'active' ? jobs.filter((j) => j.status !== 'completed') : jobs.filter((j) => j.status === 'completed')), [jobs, tab]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.tabs}>
        {['active', 'completed'].map((t) => <Text key={t} style={[styles.tab, tab === t && styles.active]} onPress={() => setTab(t)}>{t}</Text>)}
      </View>
      <FlatList data={filtered} keyExtractor={(i) => i.id} renderItem={({ item }) => <JobCard item={item} onPress={() => navigation.navigate('ProviderChat', { chatId: item.chatId, jobId: item.id, customerId: item.customerId })} />} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f8fafc' },
  tabs: { flexDirection: 'row', gap: 8, marginBottom: 12 },
  tab: { backgroundColor: '#e2e8f0', borderRadius: 999, paddingHorizontal: 12, paddingVertical: 8, textTransform: 'capitalize' },
  active: { backgroundColor: '#128C7E', color: '#fff' }
});

export default ProviderJobsScreen;
