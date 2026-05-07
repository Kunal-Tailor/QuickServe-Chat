/* Screen look: clean login card with email/password and primary sign in button */
import React, { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Input from '../../components/Input';
import Button from '../../components/Button';
import { useAuth } from '../../context/AuthContext';
import { validateEmail } from '../../utils/helpers';

const demoAccounts = {
  customer: {
    name: 'Demo Customer',
    email: 'customer.demo@quickserve.app',
    password: 'Demo1234',
    phone: '9999990001',
    role: 'customer'
  },
  provider: {
    name: 'Demo Provider',
    email: 'provider.demo@quickserve.app',
    password: 'Demo1234',
    phone: '9999990002',
    role: 'provider'
  }
};

const LoginScreen = ({ navigation }) => {
  const { login, signup } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    if (!validateEmail(email)) return Alert.alert('Invalid email');
    if (password.length < 6) return Alert.alert('Password must be at least 6 characters');
    try {
      setLoading(true);
      await login(email.trim(), password);
    } catch (e) {
      Alert.alert('Login failed', e.message);
    } finally {
      setLoading(false);
    }
  };

  const useDemoAccount = async (type) => {
    const demo = demoAccounts[type];
    try {
      setLoading(true);
      await login(demo.email, demo.password);
    } catch (loginError) {
      try {
        await signup(demo);
        await login(demo.email, demo.password);
      } catch (signupError) {
        Alert.alert('Demo login failed', signupError.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView style={{ flex: 1, justifyContent: 'center' }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <Text style={styles.title}>Welcome Back</Text>
        <Input label="Email" value={email} onChangeText={setEmail} autoCapitalize="none" />
        <Input label="Password" value={password} onChangeText={setPassword} secureTextEntry />
        <Button title={loading ? 'Signing in...' : 'Login'} onPress={submit} disabled={loading} />
        <Text style={styles.demoTitle}>Quick Demo Login</Text>
        <Button
          title="Use Customer Demo Account"
          onPress={() => useDemoAccount('customer')}
          variant="secondary"
          style={{ marginTop: 8 }}
          disabled={loading}
        />
        <Button
          title="Use Provider Demo Account"
          onPress={() => useDemoAccount('provider')}
          variant="secondary"
          style={{ marginTop: 8 }}
          disabled={loading}
        />
        <Text style={styles.demoHint}>Demo password for both: Demo1234</Text>
        <Text style={styles.link} onPress={() => navigation.navigate('ForgotPassword')}>Forgot password?</Text>
        <Text style={styles.link} onPress={() => navigation.navigate('Signup')}>Create account</Text>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center', backgroundColor: '#f8fafc' },
  title: { fontSize: 28, fontWeight: '700', marginBottom: 20 },
  demoTitle: { marginTop: 18, fontWeight: '700', color: '#0f172a' },
  demoHint: { marginTop: 8, color: '#64748b', textAlign: 'center' },
  link: { color: '#128C7E', textAlign: 'center', marginTop: 15, fontWeight: '600' }
});

export default LoginScreen;
