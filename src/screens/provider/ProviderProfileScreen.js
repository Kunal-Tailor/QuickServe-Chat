/* Screen look: provider profile with skills chips, availability toggle, logout */
import React, { useState } from 'react';
import { Alert, StyleSheet, Switch, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { doc, updateDoc } from 'firebase/firestore';
import Button from '../../components/Button';
import Input from '../../components/Input';
import { useAuth } from '../../context/AuthContext';
import { db } from '../../services/firebase';

const allSkills = ['Plumber', 'Electrician', 'Cleaner', 'Carpenter', 'Painter', 'AC Repair'];

const ProviderProfileScreen = () => {
  const { user, profile, logout } = useAuth();
  const [name, setName] = useState(profile?.name || '');
  const [phone, setPhone] = useState(profile?.phone || '');
  const [bio, setBio] = useState(profile?.bio || '');
  const [skills, setSkills] = useState(profile?.skills || []);
  const [isOnline, setIsOnline] = useState(profile?.isOnline || false);

  const toggleSkill = (s) => setSkills((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]));
  const save = async () => {
    await updateDoc(doc(db, 'users', user.uid), { name, phone, bio, skills, isOnline });
    Alert.alert('Saved');
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Provider Profile</Text>
      <Input label="Name" value={name} onChangeText={setName} />
      <Input label="Phone" value={phone} onChangeText={setPhone} />
      <Input label="Bio" value={bio} onChangeText={setBio} multiline style={{ height: 80, textAlignVertical: 'top' }} />
      <Text style={styles.label}>Service Categories</Text>
      <View style={styles.skillsWrap}>
        {allSkills.map((s) => <Text key={s} style={[styles.chip, skills.includes(s) && styles.active]} onPress={() => toggleSkill(s)}>{s}</Text>)}
      </View>
      <View style={styles.row}>
        <Text>Available</Text>
        <Switch value={isOnline} onValueChange={setIsOnline} />
      </View>
      <Button title="Save Profile" onPress={save} />
      <Button title="Logout" variant="danger" onPress={logout} style={{ marginTop: 12 }} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f8fafc' },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 10 },
  label: { fontWeight: '700', marginBottom: 6 },
  skillsWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 12 },
  chip: { backgroundColor: '#e2e8f0', borderRadius: 999, paddingHorizontal: 12, paddingVertical: 8 },
  active: { backgroundColor: '#128C7E', color: '#fff' },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }
});

export default ProviderProfileScreen;
