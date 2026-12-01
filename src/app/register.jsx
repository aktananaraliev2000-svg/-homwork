import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Checkbox } from 'expo-checkbox';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Stack } from 'expo-router';


const initialForm = {
  name: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: '',
};

export default function RegisterScreen() {
  const [form, setForm] = useState(initialForm);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('error');

  const isFormComplete = Object.values(form).every((value) => value.trim().length > 0);
  const canRegister = isFormComplete && acceptedTerms;

  const updateField = (field, value) => {
    setForm((currentForm) => ({ ...currentForm, [field]: value }));
    setMessage('');
  };

  const handleRegister = () => {
    const { name, email, password, confirmPassword } = form;

    if (!name.trim() || !email.trim() || !form.phone.trim() || !password || !confirmPassword) {
      setMessageType('error');
      setMessage('Бардык талааларды толтуруңуз.');
      return;
    }

    if (!acceptedTerms) {
      setMessageType('error');
      setMessage('Please agree to the terms before registering.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setMessageType('error');
      setMessage('Email дарегин туура форматта жазыңыз.');
      return;
    }

    if (password !== confirmPassword) {
      setMessageType('error');
      setMessage('Сыр сөздөр бири-бирине дал келбейт.');
      return;
    }

    setMessageType('success');
    setMessage(`Ийгиликтүү катталдыңыз, ${name.trim()}!`);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <Stack.Screen options={{ headerShown: false }} />
      <KeyboardAvoidingView
        style={styles.keyboardAvoiding}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <View style={styles.brandMark}>
              <Text style={styles.brandMarkText}>R</Text>
            </View>
            <Text style={styles.eyebrow}>ЖАҢЫ АККАУНТ</Text>
            <Text style={styles.title}>Катталуу</Text>
            <Text style={styles.subtitle}>Маалыматтарыңызды киргизип, аккаунт түзүңүз.</Text>
          </View>

          <View style={styles.form}>
            <Text style={styles.label}>Аты</Text>
            <TextInput
              style={styles.input}
              placeholder="Атыңызды жазыңыз"
              placeholderTextColor="#94A3B8"
              value={form.name}
              onChangeText={(value) => updateField('name', value)}
              keyboardType="default"
              autoCapitalize="words"
              autoComplete="name"
              returnKeyType="next"
            />

            <Text style={styles.label}>Email</Text>
            <TextInput
              style={styles.input}
              placeholder="name@example.com"
              placeholderTextColor="#94A3B8"
              value={form.email}
              onChangeText={(value) => updateField('email', value)}
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              returnKeyType="next"
            />

            <Text style={styles.label}>Телефон</Text>
            <TextInput
              style={styles.input}
              placeholder="+996 700 000 000"
              placeholderTextColor="#94A3B8"
              value={form.phone}
              onChangeText={(value) => updateField('phone', value)}
              keyboardType="phone-pad"
              autoComplete="tel"
              returnKeyType="next"
            />

            <Text style={styles.label}>Сыр сөз</Text>
            <TextInput
              style={styles.input}
              placeholder="Сыр сөзүңүздү түзүңүз"
              placeholderTextColor="#94A3B8"
              value={form.password}
              onChangeText={(value) => updateField('password', value)}
              secureTextEntry
              autoCapitalize="none"
              autoComplete="new-password"
              returnKeyType="next"
            />

            <Text style={styles.label}>Сыр сөздү кайталоо</Text>
            <TextInput
              style={styles.input}
              placeholder="Сыр сөздү кайра жазыңыз"
              placeholderTextColor="#94A3B8"
              value={form.confirmPassword}
              onChangeText={(value) => updateField('confirmPassword', value)}
              secureTextEntry
              autoCapitalize="none"
              autoComplete="new-password"
              returnKeyType="done"
              onSubmitEditing={handleRegister}
            />

            <Pressable
              accessibilityRole="checkbox"
              accessibilityState={{ checked: acceptedTerms }}
              onPress={() => setAcceptedTerms((current) => !current)}
              style={styles.termsRow}
            >
              <Checkbox
                value={acceptedTerms}
                onValueChange={setAcceptedTerms}
                color={acceptedTerms ? '#087F68' : undefined}
                accessibilityLabel="Agree to the terms"
              />
              <Text style={styles.termsText}>Мен шарттарга макулмун.</Text>
            </Pressable>

            {message ? (
              <Text
                accessibilityRole="alert"
                style={[styles.message, messageType === 'success' ? styles.success : styles.error]}
              >
                {message}
              </Text>
            ) : null}

            <Pressable
              accessibilityRole="button"
              accessibilityState={{ disabled: !canRegister }}
              disabled={!canRegister}
              onPress={handleRegister}
              style={({ pressed }) => [
                styles.button,
                !canRegister && styles.buttonDisabled,
                pressed && canRegister && styles.buttonPressed,
              ]}
            >
              <Text style={styles.buttonText}>Катталуу</Text>
            </Pressable>

            <Text style={styles.footnote}>Катталуу менен шарттарга макул болосуз.</Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F4F7FB' },
  keyboardAvoiding: { flex: 1 },
  scrollContent: { flexGrow: 1, justifyContent: 'center', padding: 24 },
  header: { alignItems: 'center', marginBottom: 28 },
  brandMark: {
    width: 52,
    height: 52,
    borderRadius: 18,
    backgroundColor: '#DDF5EF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },
  brandMarkText: { color: '#087F68', fontSize: 25, fontWeight: '800' },
  eyebrow: { color: '#087F68', fontSize: 11, fontWeight: '800', letterSpacing: 1.8 },
  title: { color: '#102A43', fontSize: 32, fontWeight: '800', marginTop: 7 },
  subtitle: {
    color: '#64748B',
    fontSize: 14,
    lineHeight: 21,
    marginTop: 8,
    textAlign: 'center',
    maxWidth: 300,
  },
  form: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E5EAF1',
    borderRadius: 22,
    borderWidth: 1,
    padding: 20,
    shadowColor: '#18324B',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.06,
    shadowRadius: 20,
    elevation: 3,
  },
  label: { color: '#243B53', fontSize: 13, fontWeight: '700', marginBottom: 7 },
  input: {
    backgroundColor: '#FBFCFE',
    borderColor: '#DCE4ED',
    borderRadius: 12,
    borderWidth: 1,
    color: '#102A43',
    fontSize: 15,
    minHeight: 48,
    paddingHorizontal: 14,
    marginBottom: 16,
  },
  termsRow: { alignItems: 'center', flexDirection: 'row', marginBottom: 16, gap: 10 },
  termsText: { color: '#64748B', flex: 1, fontSize: 13, lineHeight: 19 },
  message: { fontSize: 13, lineHeight: 19, marginBottom: 12, textAlign: 'center' },
  error: { color: '#B42318' },
  success: { color: '#087F68' },
  button: {
    alignItems: 'center',
    backgroundColor: '#087F68',
    borderRadius: 13,
    justifyContent: 'center',
    minHeight: 50,
    marginTop: 2,
  },
  buttonDisabled: { backgroundColor: '#A8C9C1' },
  buttonPressed: { opacity: 0.82 },
  buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  footnote: { color: '#8190A5', fontSize: 11, marginTop: 14, textAlign: 'center' },
});
