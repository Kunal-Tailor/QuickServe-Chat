/* Screen look: chat view with Start Job and Complete Job actions in header panel */
import React from 'react';
import { Alert, View } from 'react-native';
import Button from '../../components/Button';
import ChatScreen from '../shared/ChatScreen';
import { updateJobStatus } from '../../services/firebaseService';

const ProviderChatScreen = ({ route, navigation }) => {
  const { jobId, customerId } = route.params;

  const handleComplete = async () => {
    if (!customerId) {
      Alert.alert('Error', 'Customer info unavailable for review');
      return;
    }
    await updateJobStatus(jobId, 'completed');
    navigation.navigate('Rating', { jobId, revieweeId: customerId });
  };

  return (
    <View style={{ flex: 1 }}>
      <View style={{ flexDirection: 'row', gap: 8, padding: 10 }}>
        <Button title="Start Job" onPress={() => updateJobStatus(jobId, 'in_progress')} style={{ flex: 1 }} />
        <Button
          title="Complete Job"
          variant="danger"
          onPress={handleComplete}
          style={{ flex: 1 }}
        />
      </View>
      <ChatScreen route={route} />
    </View>
  );
};

export default ProviderChatScreen;
