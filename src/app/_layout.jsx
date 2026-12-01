import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: '#0F766E' },
        headerTintColor: '#F0FDFA',
        headerTitleStyle: { color: '#F0FDFA', fontWeight: 'bold' },
        headerTitleAlign: 'center',
        headerShadowVisible: false,
      }}
    >
      <Stack.Screen name="index" options={{ title: 'Катталуу' }} />
      <Stack.Screen name="register" options={{ title: 'Катталуу' }} />
      <Stack.Screen name="login" options={{ title: 'Кирүү' }} />
    </Stack>
  );
}
