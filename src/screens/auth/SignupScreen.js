/* Screen look: full signup form with role chips and profile image picker */
import React, { useState } from 'react';
import { Alert, Image, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';
import Input from '../../components/Input';
import Button from '../../components/Button';
import { useAuth } from '../../context/AuthContext';
import { validateEmail } from '../../utils/helpers';

const SignupScreen = ({ navigation }) => {
  const { signup } = useAuth();
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    role: 'customer',
    photoURL: ''
  });

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], quality: 0.7 });
    if (!result.canceled) setForm((s) => ({ ...s, photoURL: result.assets[0].uri }));
  };

  const submit = async () => {
    if (!form.name || !validateEmail(form.email) || form.password.length < 6 || form.phone.length < 8) {
      return Alert.alert('Please fill all fields correctly');
    }
    try {
      await signup(form);
    } catch (e) {
      Alert.alert('Signup failed', e.message);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={{ flexGrow: 1, paddingVertical: 20 }}>
          <Text style={styles.title}>Create Account</Text>
          <Pressable onPress={pickImage} style={styles.imageWrap}>
            {form.photoURL ? <Image source={{ uri: form.photoURL }} style={styles.image} /> : <Text>Add Photo</Text>}
          </Pressable>
          <Input label="Name" value={form.name} onChangeText={(v) => setForm({ ...form, name: v })} />
          <Input label="Email" value={form.email} onChangeText={(v) => setForm({ ...form, email: v })} autoCapitalize="none" />
          <Input label="Password" value={form.password} onChangeText={(v) => setForm({ ...form, password: v })} secureTextEntry />
          <Input label="Phone" value={form.phone} onChangeText={(v) => setForm({ ...form, phone: v })} keyboardType="phone-pad" />
          <View style={styles.roles}>
            {['customer', 'provider'].map((role) => (
              <Pressable key={role} style={[styles.roleChip, form.role === role && styles.roleActive]} onPress={() => setForm({ ...form, role })}>
                <Text style={{ color: form.role === role ? '#fff' : '#0f172a' }}>{role.toUpperCase()}</Text>
              </Pressable>
            ))}
          </View>
          <Button title="Signup" onPress={submit} />
          <Text style={styles.link} onPress={() => navigation.navigate('Login')}>Already have an account?</Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f8fafc' },
  title: { fontSize: 28, fontWeight: '700', marginBottom: 20 },
  imageWrap: { alignSelf: 'center', marginBottom: 15, width: 90, height: 90, borderRadius: 45, backgroundColor: '#e2e8f0', alignItems: 'center', justifyContent: 'center' },
  image: { width: 90, height: 90, borderRadius: 45 },
  roles: { flexDirection: 'row', gap: 10, marginBottom: 18 },
  roleChip: { flex: 1, borderWidth: 1, borderColor: '#cbd5e1', padding: 12, borderRadius: 10, alignItems: 'center' },
  roleActive: { backgroundColor: '#128C7E', borderColor: '#128C7E' },
  link: { color: '#128C7E', textAlign: 'center', marginTop: 16 }
});

export default SignupScreen;
