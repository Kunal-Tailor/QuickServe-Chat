/* Screen look: profile avatar, editable contact fields, logout button */
import React, { useState } from 'react';
import { Alert, Image, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';
import { doc, updateDoc } from 'firebase/firestore';
import Input from '../../components/Input';
import Button from '../../components/Button';
import { useAuth } from '../../context/AuthContext';
import { db } from '../../services/firebase';

const CustomerProfileScreen = () => {
  const { user, profile, logout } = useAuth();
  const [name, setName] = useState(profile?.name || '');
  const [phone, setPhone] = useState(profile?.phone || '');
  const [photoURL, setPhotoURL] = useState(profile?.photoURL || '');

  const pick = async () => {
    const r = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'] });
    if (!r.canceled) setPhotoURL(r.assets[0].uri);
  };

  const save = async () => {
    await updateDoc(doc(db, 'users', user.uid), { name, phone, photoURL });
    Alert.alert('Saved');
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>My Profile</Text>
      <Image source={{ uri: photoURL || 'https://i.pravatar.cc/200' }} style={styles.img} />
      <Button title="Change Photo" variant="secondary" onPress={pick} />
      <Input label="Name" value={name} onChangeText={setName} />
      <Input label="Email" value={profile?.email || ''} editable={false} />
      <Input label="Phone" value={phone} onChangeText={setPhone} />
      <Button title="Save Profile" onPress={save} />
      <Button title="Logout" variant="danger" onPress={logout} style={{ marginTop: 10 }} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f8fafc' },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 10 },
  img: { width: 96, height: 96, borderRadius: 48, alignSelf: 'center', marginBottom: 10 }
});

export default CustomerProfileScreen;
