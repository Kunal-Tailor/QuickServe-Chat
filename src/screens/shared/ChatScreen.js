/* Screen look: WhatsApp-style bubbles, status stepper on top, sticky input at bottom */
import React, { useEffect, useRef, useState } from 'react';
import { FlatList, KeyboardAvoidingView, Platform, StyleSheet, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import { doc, onSnapshot } from 'firebase/firestore';
import Button from '../../components/Button';
import ChatBubble from '../../components/ChatBubble';
import TypingIndicator from '../../components/TypingIndicator';
import JobStatusStepper from '../../components/JobStatusStepper';
import { useAuth } from '../../context/AuthContext';
import { db } from '../../services/firebase';
import { getMessages, sendMessage, shareLocation, updateJobStatus } from '../../services/firebaseService';

const ChatScreen = ({ route, navigation }) => {
  const { user, profile } = useAuth();
  const { chatId, jobId } = route.params;
  const [messages, setMessages] = useState([]);
  const [chatMeta, setChatMeta] = useState(null);
  const [text, setText] = useState('');
  const [typing, setTyping] = useState(false);
  const listRef = useRef(null);

  useEffect(() => {
    if (!chatId) return;
    const unsub1 = getMessages(chatId, (msgs) => {
      setMessages(msgs);
      // Auto-scroll to bottom on new messages
      setTimeout(() => listRef.current?.scrollToEnd({ animated: true }), 100);
    });
    const unsub2 = onSnapshot(doc(db, 'chats', chatId), (snap) => setChatMeta(snap.data()));
    return () => {
      unsub1();
      unsub2();
    };
  }, [chatId]);

  const receiverRole = profile?.role === 'customer' ? 'provider' : 'customer';

  const onSend = async () => {
    if (!text.trim()) return;
    await sendMessage({ chatId, senderId: user.uid, receiverRole, text: text.trim() });
    setText('');
  };

  const sendImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'] });
    if (!result.canceled) {
      await sendMessage({ chatId, senderId: user.uid, receiverRole, type: 'image', text: result.assets[0].uri, imageURL: result.assets[0].uri });
    }
  };

  const sendLocationMsg = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') return;
    const current = await Location.getCurrentPositionAsync({});
    await shareLocation(chatId, user.uid, receiverRole, current.coords);
  };

  const handleComplete = async () => {
    await updateJobStatus(jobId, 'completed');
    if (navigation?.navigate) {
      navigation.navigate('Rating', { jobId, revieweeId: chatMeta?.providerId || chatMeta?.customerId });
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined} keyboardVerticalOffset={90}>
        <JobStatusStepper status={chatMeta?.status || 'pending'} />
        <FlatList
          ref={listRef}
          data={messages}
          keyExtractor={(i) => i.id}
          renderItem={({ item }) => <ChatBubble item={item} mine={item.senderId === user.uid} />}
          contentContainerStyle={{ paddingBottom: 8 }}
        />
        {typing && <TypingIndicator />}
        <View style={styles.row}>
          <Button title="+" variant="secondary" onPress={sendImage} style={{ width: 45 }} />
          <Button title="📍" variant="secondary" onPress={sendLocationMsg} style={{ width: 45 }} />
          <TextInput
            style={styles.input}
            value={text}
            onChangeText={(v) => {
              setText(v);
              setTyping(!!v);
            }}
            placeholder="Type message"
          />
          <Button title="Send" onPress={onSend} style={{ width: 80 }} />
        </View>
        {chatMeta?.status !== 'completed' && (
          <Button title="Mark as Complete" variant="danger" onPress={handleComplete} style={{ marginTop: 8 }} />
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12, backgroundColor: '#f8fafc' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  input: { flex: 1, borderWidth: 1, borderColor: '#d1d5db', borderRadius: 10, backgroundColor: '#fff', paddingHorizontal: 10, height: 44 }
});

export default ChatScreen;
