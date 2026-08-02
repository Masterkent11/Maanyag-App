import React, { useEffect } from 'react';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { AppQueryProvider } from '../shared/providers/QueryProvider';
import { ThemeProvider } from '../shared/providers/ThemeProvider';
import { useAuthListener } from '../modules/auth/presentation/hooks/useAuthListener';

SplashScreen.preventAutoHideAsync().catch(() => {});

function RootLayoutNav() {
  useAuthListener();

  useEffect(() => {
    SplashScreen.hideAsync().catch(() => {});
  }, []);

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="auth" />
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
