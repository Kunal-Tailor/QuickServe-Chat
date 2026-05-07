/* Screen look: structured job form with category chips, slider, and post button */
import React, { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Slider from '@react-native-community/slider';
import * as Location from 'expo-location';
import * as ImagePicker from 'expo-image-picker';
import Input from '../../components/Input';
import Button from '../../components/Button';
import { useAuth } from '../../context/AuthContext';
import { postJob } from '../../services/firebaseService';

const categories = ['Plumber', 'Electrician', 'Cleaner', 'Carpenter', 'Painter', 'AC Repair'];

const PostJobScreen = ({ navigation }) => {
  const { user } = useAuth();
  const [form, setForm] = useState({ category: categories[0], title: '', description: '', budget: 500, urgency: 'Urgent' });
  const [img, setImg] = useState(null);

  const pickLocation = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') return null;
    const pos = await Location.getCurrentPositionAsync({});
    return { lat: pos.coords.latitude, lng: pos.coords.longitude };
  };

  const pickImage = async () => {
    const res = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'] });
    if (!res.canceled) setImg(res.assets[0]);
  };

  const submit = async () => {
    const location = await pickLocation();
    if (!location) return Alert.alert('Location permission needed');
    await postJob(
      {
        customerId: user.uid,
        title: form.title,
        description: form.description,
        category: form.category,
        budgetMin: Math.max(50, form.budget - 100),
        budgetMax: form.budget + 100,
        urgency: form.urgency,
        location
      },
      img
    );
    Alert.alert('Success', 'Job posted');
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={{ paddingBottom: 20 }} showsVerticalScrollIndicator={false}>
          <Text style={styles.label}>Category</Text>
          <View style={styles.wrap}>
            {categories.map((c) => (
              <Text key={c} style={[styles.chip, c === form.category && styles.activeChip]} onPress={() => setForm({ ...form, category: c })}>{c}</Text>
            ))}
          </View>
          <Input label="Job title" value={form.title} onChangeText={(v) => setForm({ ...form, title: v })} />
          <Input label="Description" value={form.description} onChangeText={(v) => setForm({ ...form, description: v })} multiline style={{ height: 100, textAlignVertical: 'top' }} />
          <Text style={styles.label}>Budget ${form.budget}</Text>
          <Slider minimumValue={50} maximumValue={2000} step={50} value={form.budget} onValueChange={(v) => setForm({ ...form, budget: v })} />
          <View style={styles.wrap}>
            {['Urgent', 'Today', 'This Week'].map((u) => (
              <Text key={u} style={[styles.chip, u === form.urgency && styles.activeChip]} onPress={() => setForm({ ...form, urgency: u })}>{u}</Text>
            ))}
          </View>
          <Button title={img ? 'Image Added' : 'Attach Image'} variant="secondary" onPress={pickImage} />
          <Button title="Post Job" onPress={submit} style={{ marginTop: 12 }} />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: '#f8fafc' },
  label: { fontWeight: '700', marginBottom: 8 },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 14 },
  chip: { paddingVertical: 8, paddingHorizontal: 12, borderRadius: 999, backgroundColor: '#e2e8f0' },
  activeChip: { backgroundColor: '#128C7E', color: '#fff' }
});

export default PostJobScreen;
