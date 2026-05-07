/* Screen look: job summary card + quote form + send button */
import React, { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Input from '../../components/Input';
import Button from '../../components/Button';
import { useAuth } from '../../context/AuthContext';
import { sendQuote } from '../../services/firebaseService';

const SendQuoteScreen = ({ route, navigation }) => {
  const { job } = route.params;
  const { user } = useAuth();
  const [price, setPrice] = useState('');
  const [message, setMessage] = useState('');
  const [estimatedTime, setEstimatedTime] = useState('');

  const submit = async () => {
    await sendQuote({ jobId: job.id, providerId: user.uid, price, message, estimatedTime });
    Alert.alert('Quote sent');
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={{ paddingBottom: 20 }} showsVerticalScrollIndicator={false}>
          <Text style={styles.title}>{job.title}</Text>
          <Text style={styles.sub}>{job.description}</Text>
          <Input label="Quote Price" value={price} onChangeText={setPrice} keyboardType="numeric" />
          <Input label="Message" value={message} onChangeText={setMessage} multiline style={{ height: 100, textAlignVertical: 'top' }} />
          <Input label="Estimated Time" value={estimatedTime} onChangeText={setEstimatedTime} placeholder="e.g. 2 hours" />
          <Button title="Send Quote" onPress={submit} />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f8fafc' },
  title: { fontWeight: '700', fontSize: 20 },
  sub: { color: '#64748b', marginBottom: 14, marginTop: 6 }
});

export default SendQuoteScreen;
