import React from 'react';
import { Stack } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { AppQueryProvider } from '../shared/providers/QueryProvider';
import { ThemeProvider } from '../shared/providers/ThemeProvider';

function RootLayoutNav() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="auth" />
      <Stack.Screen name="subscription/paywall" />
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="expenses/add" options={{ headerShown: false, presentation: 'fullScreenModal' }} />
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <AppQueryProvider>
        <ThemeProvider>
          <RootLayoutNav />
        </ThemeProvider>
      </AppQueryProvider>
    </GestureHandlerRootView>
  );
}
