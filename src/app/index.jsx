import { Label } from "expo-router";
import { useState } from "react";
// import {
//   Image,
//   KeyboardAvoidingView,
//   Platform,
//   Pressable,
//   StyleSheet,
//   Text,
//   TextInput,
//   View,
// } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import { Stack } from 'expo-router';

// export default function LoginScreen() {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [message, setMessage] = useState('');

//   const handleLogin = () => {
//     if (!email.trim() || !password) {
//       setMessage('Бардык талааларды толтуруңуз');
//       return;
//     }

//     setMessage(`Кош келиңиз, ${email.trim()}!`);
//   };

//   return (
//     <SafeAreaView style={styles.safe}>
//       <Stack.Screen options={{ headerShown: false }} />

//       <KeyboardAvoidingView
//         style={styles.container}
//         behavior={Platform.OS === 'ios' ? 'padding' : undefined}
//       >
//         <Image source={require('../../assets/images/icon.png')} style={styles.logo} />
//         <Text style={styles.title}>Кирүү</Text>
//         <Text style={styles.subtitle}>Аккаунтуңузга кириңиз</Text>

//         <TextInput
//           style={styles.input}
//           placeholder="Email"
//           value={email}
//           onChangeText={setEmail}
//           keyboardType="email-address"
//           autoCapitalize="none"
//           autoComplete="email"
//         />
//         <TextInput
//           style={styles.input}
//           placeholder="Сыр сөз"
//           value={password}
//           onChangeText={setPassword}
//           secureTextEntry
//           autoComplete="current-password"
//         />

//         <Pressable
//           onPress={handleLogin}
//           style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
//         >
//           <Text style={styles.buttonText}>Кирүү</Text>
//         </Pressable>
//         {message ? <Text style={styles.message}>{message}</Text> : null}

//         <View style={styles.footer}>
//           <Text>Аккаунтуңуз жокпу? </Text>
//           <Pressable onPress={() => setMessage('Катталуу 7-сабакта болот')}>
//             <Text style={styles.link}>Катталуу</Text>
//           </Pressable>
//         </View>
//       </KeyboardAvoidingView>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   safe: { flex: 1, backgroundColor: '#FFFFFF' },
//   container: { flex: 1, justifyContent: 'center', padding: 24 },
//   logo: { width: 80, height: 80, alignSelf: 'center', marginBottom: 16 },
//   title: {
//     fontSize: 28,
//     fontWeight: 'bold',
//     color: '#0B1F3A',
//     textAlign: 'center',
//   },
//   subtitle: {
//     fontSize: 15,
//     color: '#5A6B85',
//     textAlign: 'center',
//     marginBottom: 24,
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: '#C9D3E3',
//     borderRadius: 12,
//     paddingHorizontal: 16,
//     paddingVertical: 12,
//     fontSize: 16,
//     marginBottom: 12,
//   },
//   button: {
//     backgroundColor: '#2F80ED',
//     borderRadius: 12,
//     paddingVertical: 14,
//     alignItems: 'center',
//     marginTop: 8,
//   },
//   buttonPressed: { opacity: 0.8 },
//   buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
//   message: { textAlign: 'center', marginTop: 16, color: '#0B1F3A' },
//   footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 24 },
//   link: { color: '#2F80ED', fontWeight: '600' },
// });

import React from "react";
import {
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

export default function App() {
  return (
    <ScrollView contentContainerStyle={styles.screen}>
      {/* Телефондун экранындай тыкан контейнер */}
      <View style={styles.container}>
        {/* 1. Үстүнкү баскычтар (ROW) */}
        <View style={styles.topBar}>
          <Text style={styles.topIcon}>←</Text>
          <Text style={styles.topIcon}>☾</Text>
        </View>

        {/* 2. Аватар жана Absolute сары белги */}
        <View style={styles.profileSection}>
          <View style={styles.avatarWrapper}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>NA</Text>
            </View>
            {/* ТАЛАП: Бир absolute элемент */}
            <View style={styles.editBadge}>
              <Text style={styles.editIcon}>✎</Text>
            </View>
          </View>

          <Text style={styles.name}>Nicolas Adams</Text>
          <Text style={styles.email}>nicolasadams@gmail.com</Text>

          {/* Сары кнопка */}
          <TouchableOpacity style={styles.proButton}>
            <Text style={styles.proButtonText}>Upgrade to PRO</Text>
          </TouchableOpacity>
        </View>

        {/* 3. Меню тизмеси (ROW катарлар) */}
        <View style={styles.menuList}>
          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuLeft}>
              <Text style={styles.menuIcon}>🛡️</Text>
              <Text style={styles.menuTitle}>Privacy</Text>
            </View>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuLeft}>
              <Text style={styles.menuIcon}>🕒</Text>
              <Text style={styles.menuTitle}>Purchase History</Text>
            </View>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuLeft}>
              <Text style={styles.menuIcon}>❓</Text>
              <Text style={styles.menuTitle}>Help & Support</Text>
            </View>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuLeft}>
              <Text style={styles.menuIcon}>⚙️</Text>
              <Text style={styles.menuTitle}>Settings</Text>
            </View>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuLeft}>
              <Text style={styles.menuIcon}>👥</Text>
              <Text style={styles.menuTitle}>Invite a Friend</Text>
            </View>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuLeft}>
              <Text style={styles.menuIcon}>↪️</Text>
              <Text style={styles.menuTitle}>Logout</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* 4. ТАЛАП: flexWrap (Тапшырмадагы критерий үчүн) */}
        <View style={styles.tagsWrap}>
          <View style={styles.tag}>
            <Text style={styles.tagText}>PRO Account</Text>
          </View>
          <View style={styles.tag}>
            <Text style={styles.tagText}>Verified</Text>
          </View>
          <View style={styles.tag}>
            <Text style={styles.tagText}>Member</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flexGrow: 1,
    backgroundColor: "#e5e5e5",
    alignItems: "center",
    paddingVertical: 20,
  },
  container: {
    width: "100%",
    maxWidth: 380,
    backgroundColor: "#ffffff",
    borderRadius: 30,
    padding: 20,
  },
  topBar: {
    flexDirection: "row", // ROW талабы
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  topIcon: {
    fontSize: 22,
    color: "#222",
  },
  profileSection: {
    alignItems: "center",
    marginBottom: 25,
  },
  avatarWrapper: {
    position: "relative",
    marginBottom: 12,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "#2c3e50",
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: {
    color: "#fff",
    fontSize: 26,
    fontWeight: "bold",
  },
  editBadge: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: "#ffc107", // Сүрөттөгү сары тегерек
    justifyContent: "center",
    alignItems: "center",
    position: "absolute", // ABSOLUTE талабы
    bottom: 0,
    right: 0,
  },
  editIcon: {
    fontSize: 13,
    color: "#000",
    fontWeight: "bold",
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#111",
  },
  email: {
    fontSize: 13,
    color: "#888",
    marginTop: 3,
    marginBottom: 15,
  },
  proButton: {
    backgroundColor: "#ffc107", // Сүрөттөгү сары кнопка
    paddingVertical: 12,
    paddingHorizontal: 35,
    borderRadius: 25,
  },
  proButtonText: {
    color: "#111",
    fontWeight: "bold",
    fontSize: 14,
  },
  menuList: {
    gap: 12,
  },
  menuItem: {
    flexDirection: "row", // ROW талабы
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#f4f5f7", // Сүрөттөгү ачык боз тилкелер
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderRadius: 25,
  },
  menuLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  menuIcon: {
    fontSize: 16,
  },
  menuTitle: {
    fontSize: 15,
    fontWeight: "500",
    color: "#222",
  },
  arrow: {
    fontSize: 20,
    color: "#555",
  },
  tagsWrap: {
    flexDirection: "row",
    flexWrap: "wrap", // FLEXWRAP талабы
    justifyContent: "center",
    gap: 8,
    marginTop: 20,
  },
  tag: {
    backgroundColor: "#f4f5f7",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
  },
  tagText: {
    fontSize: 12,
    color: "#666",
  },
});
