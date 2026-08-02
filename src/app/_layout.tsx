import React, { useEffect } from 'react';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { AppQueryProvider } from '../shared/providers/QueryProvider';
import { ThemeProvider } from '../shared/providers/ThemeProvider';
import { useAuth } from '../features/auth/hooks/useAuth';

// Keep the splash screen visible while we fetch resources & initialize SQLite
SplashScreen.preventAutoHideAsync().catch(() => {
  /* ignore reload error */
});

function RootLayoutNav() {
  const initializeAuth = useAuth((s) => s.initializeAuth);

  useEffect(() => {
    async function prepare() {
      try {
        await initializeAuth();
      } catch (e) {
        console.warn('Initialization error on app launch:', e);
      } finally {
        await SplashScreen.hideAsync().catch(() => {});
      }
    }
    prepare();
  }, []);

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" />
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <AppQueryProvider>
      <ThemeProvider>
        <RootLayoutNav />
      </ThemeProvider>
    </AppQueryProvider>
  );
}
