/* Screen look: online toggle top, live job feed cards, earnings summary */
import React, { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Switch, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import JobCard from '../../components/JobCard';
import { useAuth } from '../../context/AuthContext';
import { getJobFeed, updateOnlineStatus } from '../../services/firebaseService';

const ProviderHomeScreen = ({ navigation }) => {
  const { user, profile } = useAuth();
  const [online, setOnline] = useState(profile?.isOnline || false);
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    const unsub = getJobFeed(profile?.skills?.length ? profile.skills : ['Plumber', 'Electrician'], setJobs);
    return unsub;
  }, [profile?.skills]);

  const toggle = async (value) => {
    setOnline(value);
    await updateOnlineStatus(user.uid, value);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Provider Dashboard</Text>
        <Switch value={online} onValueChange={toggle} />
      </View>
      <Text style={styles.earn}>Today's earnings: $240</Text>
      <FlatList data={jobs} keyExtractor={(i) => i.id} renderItem={({ item }) => <JobCard item={item} onPress={() => navigation.navigate('SendQuote', { job: item })} />} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f8fafc' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  title: { fontSize: 22, fontWeight: '700' },
  earn: { marginBottom: 10, color: '#334155', fontWeight: '600' }
});

export default ProviderHomeScreen;
