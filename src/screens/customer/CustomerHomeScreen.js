/* Screen look: welcome header, big Post Job CTA, active jobs and recent chats */
import React, { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { collection, onSnapshot, query, where } from 'firebase/firestore';
import Button from '../../components/Button';
import JobCard from '../../components/JobCard';
import NotificationBadge from '../../components/NotificationBadge';
import { useAuth } from '../../context/AuthContext';
import { db } from '../../services/firebase';

const CustomerHomeScreen = ({ navigation }) => {
  const { user, profile } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [unread, setUnread] = useState(0);

  useEffect(() => {
    const unsub1 = onSnapshot(query(collection(db, 'jobs'), where('customerId', '==', user.uid)), (snap) =>
      setJobs(snap.docs.map((d) => ({ id: d.id, ...d.data() })))
    );
    const unsub2 = onSnapshot(query(collection(db, 'chats'), where('customerId', '==', user.uid)), (snap) =>
      setUnread(snap.docs.reduce((sum, c) => sum + (c.data().unreadCountCustomer || 0), 0))
    );
    return () => {
      unsub1();
      unsub2();
    };
  }, [user.uid]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Hi, {profile?.name || 'Customer'}</Text>
        <NotificationBadge count={unread} />
      </View>
      <Button title="Post a Job" onPress={() => navigation.navigate('PostJob')} style={{ marginVertical: 16 }} />
      <Text style={styles.section}>Active Requests</Text>
      <FlatList data={jobs} keyExtractor={(i) => i.id} renderItem={({ item }) => <JobCard item={item} onPress={() => navigation.navigate('JobResponses', { jobId: item.id })} />} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f8fafc' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontSize: 24, fontWeight: '700' },
  section: { fontSize: 16, fontWeight: '700', marginBottom: 10 }
});

export default CustomerHomeScreen;
