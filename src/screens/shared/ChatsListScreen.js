import React, { useEffect, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { collection, onSnapshot, query, where } from 'firebase/firestore';
import NotificationBadge from '../../components/NotificationBadge';
import { useAuth } from '../../context/AuthContext';
import { db } from '../../services/firebase';

const ChatsListScreen = ({ navigation }) => {
  const { user, profile } = useAuth();
  const [chats, setChats] = useState([]);
  const roleKey = profile?.role === 'provider' ? 'providerId' : 'customerId';
  const unreadKey = profile?.role === 'provider' ? 'unreadCountProvider' : 'unreadCountCustomer';

  useEffect(() => {
    const unsub = onSnapshot(query(collection(db, 'chats'), where(roleKey, '==', user.uid)), (snap) =>
      setChats(snap.docs.map((d) => ({ id: d.id, ...d.data() })))
    );
    return unsub;
  }, [roleKey, user.uid]);

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={chats}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => (
          <Pressable style={styles.row} onPress={() => navigation.navigate(profile?.role === 'provider' ? 'ProviderChat' : 'Chat', { chatId: item.id, jobId: item.jobId, customerId: item.customerId })}>
            <View style={{ flex: 1 }}>
              <Text style={styles.title}>{item.lastMessage || 'No messages yet'}</Text>
              <Text style={styles.sub}>Job: {item.jobId}</Text>
            </View>
            <NotificationBadge count={item[unreadKey] || 0} />
          </Pressable>
        )}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f8fafc' },
  row: { backgroundColor: '#fff', borderRadius: 12, padding: 12, marginBottom: 10, flexDirection: 'row', alignItems: 'center' },
  title: { fontWeight: '700' },
  sub: { color: '#64748b', marginTop: 3 }
});

export default ChatsListScreen;
