import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { useEffect } from 'react';

import { useColorScheme } from '@/hooks/use-color-scheme';
import { AuthProvider, useAuth } from '@/contexts/AuthContext';

export const unstable_settings = {
  anchor: '(tabs)',
};

function RootLayoutNav() {
  const colorScheme = useColorScheme();
  const { isAuthenticated, userType, isLoading } = useAuth();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (isLoading) return;

    const inAuthGroup = segments[0] === '(tabs)' || segments[0] === '(director)';

    if (!isAuthenticated && inAuthGroup) {
      // Usuário não autenticado tentando acessar área protegida
      router.replace('/welcome');
    } else if (isAuthenticated) {
      // Usuário autenticado - redireciona para área correta
      if (userType === 'aluno' && segments[0] !== '(tabs)') {
        router.replace('/(tabs)');
      } else if (userType === 'diretor' && segments[0] !== '(director)') {
        router.replace('/(director)');
      }
    }
  }, [isAuthenticated, userType, segments, isLoading]);

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack
        screenOptions={{
          headerShown: false,
        }}
        initialRouteName="welcome"
      >
        <Stack.Screen name="welcome" />
        <Stack.Screen name="signup-choice" />
        <Stack.Screen name="signup-student" />
        <Stack.Screen name="signup-director" />
        <Stack.Screen name="login" />
        <Stack.Screen name="school-code" />
        <Stack.Screen name="qr-code" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="(director)" />
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <RootLayoutNav />
    </AuthProvider>
  );
}