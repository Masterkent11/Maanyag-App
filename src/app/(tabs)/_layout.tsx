import React from 'react';
import { Tabs } from 'expo-router';
import { Compass, Receipt, Camera, BarChart3, User } from 'lucide-react-native';
import { useAppTheme } from '../../shared/providers/ThemeProvider';
import { colors } from '../../shared/theme/colors';
import { View, StyleSheet } from 'react-native';

export default function TabsLayout() {
  const { themeColors } = useAppTheme();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.brand.plum,
        tabBarInactiveTintColor: '#C9C3CC',
        tabBarStyle: {
          backgroundColor: themeColors.card,
          borderTopColor: themeColors.border,
          height: 82,
          paddingBottom: 12,
          paddingTop: 10,
          elevation: 12,
          shadowColor: colors.neutral.ink,
          shadowOffset: { width: 0, height: -6 },
          shadowOpacity: 0.06,
          shadowRadius: 16,
        },
        tabBarLabelStyle: {
          fontSize: 10.5,
          fontWeight: '600',
          marginTop: 2,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Discover',
          tabBarIcon: ({ color, focused }) => (
            <Compass size={22} color={color} strokeWidth={focused ? 2.5 : 2} />
          ),
        }}
      />
      <Tabs.Screen
        name="vault"
        options={{
          title: 'Receipts',
          tabBarIcon: ({ color, focused }) => (
            <Receipt size={22} color={color} strokeWidth={focused ? 2.5 : 2} />
          ),
        }}
      />
      <Tabs.Screen
        name="scan"
        options={{
          title: '',
          tabBarIcon: ({ focused }) => (
            <View style={[styles.floatingScanBtn, focused && styles.floatingScanBtnActive]}>
              <Camera size={24} color="#FFFFFF" strokeWidth={2.5} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="expenses"
        options={{
          title: 'Stats',
          tabBarIcon: ({ color, focused }) => (
            <BarChart3 size={22} color={color} strokeWidth={focused ? 2.5 : 2} />
          ),
        }}
      />
      <Tabs.Screen
        name="reminders"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color, focused }) => (
            <User size={22} color={color} strokeWidth={focused ? 2.5 : 2} />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  floatingScanBtn: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: colors.brand.coral,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 22,
    borderWidth: 4,
    borderColor: '#FFFFFF',
    elevation: 8,
    shadowColor: colors.brand.coral,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.45,
    shadowRadius: 12,
  },
  floatingScanBtnActive: {
    transform: [{ scale: 1.05 }],
  },
});
