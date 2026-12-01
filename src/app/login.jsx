import { useState } from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Stack } from 'expo-router';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleLogin = () => {
    if (!email.trim() || !password) {
      setMessage('Бардык талааларды толтуруңуз');
      return;
    }

    setMessage(`Кош келиңиз, ${email.trim()}!`);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <Stack.Screen options={{ headerShown: false }} />

      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <Image source={require('../../assets/images/icon.png')} style={styles.logo} />
        <Text style={styles.title}>Кирүү</Text>
        <Text style={styles.subtitle}>Аккаунтуңузга кириңиз</Text>

        <TextInput
          style={styles.input}
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
        />
        <TextInput
          style={styles.input}
          placeholder="Сыр сөз"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          autoComplete="current-password"
        />

        <Pressable
          onPress={handleLogin}
          style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        >
          <Text style={styles.buttonText}>Кирүү</Text>
        </Pressable>
        {message ? <Text style={styles.message}>{message}</Text> : null}

        <View style={styles.footer}>
          <Text>Аккаунтуңуз жокпу? </Text>
          <Pressable onPress={() => setMessage('Катталуу 7-сабакта болот')}>
            <Text style={styles.link}>Катталуу</Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFFFFF' },
  container: { flex: 1, justifyContent: 'center', padding: 24 },
  logo: { width: 80, height: 80, alignSelf: 'center', marginBottom: 16 },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#0B1F3A',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 15,
    color: '#5A6B85',
    textAlign: 'center',
    marginBottom: 24,
  },
  input: {
    borderWidth: 1,
    borderColor: '#C9D3E3',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    marginBottom: 12,
  },
  button: {
    backgroundColor: '#2F80ED',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonPressed: { opacity: 0.8 },
  buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
  message: { textAlign: 'center', marginTop: 16, color: '#0B1F3A' },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 24 },
  link: { color: '#2F80ED', fontWeight: '600' },
});
