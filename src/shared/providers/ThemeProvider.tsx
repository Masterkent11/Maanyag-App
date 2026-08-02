import React, { createContext, useContext, useState } from 'react';
import { useColorScheme } from 'react-native';
import { colors } from '../theme/colors';

type ThemeMode = 'light' | 'dark' | 'system';

export interface ThemeColors {
  bg: string;
  background: string;
  card: string;
  text: string;
  subtext: string;
  border: string;
}

interface ThemeContextType {
  mode: ThemeMode;
  isDark: boolean;
  themeColors: ThemeColors;
  setMode: (mode: ThemeMode) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const systemColorScheme = useColorScheme();
  const [mode, setMode] = useState<ThemeMode>('system');

  const isDark = mode === 'system' ? systemColorScheme === 'dark' : mode === 'dark';

  const themeColors: ThemeColors = {
    bg: isDark ? colors.neutral.bgDark : colors.neutral.paper,
    background: isDark ? colors.neutral.bgDark : colors.neutral.paper,
    card: isDark ? colors.neutral.cardDark : colors.neutral.cardLight,
    text: isDark ? colors.neutral.textDark : colors.neutral.ink,
    subtext: isDark ? colors.neutral.subtextDark : colors.neutral.gray,
    border: isDark ? colors.neutral.borderDark : colors.neutral.border,
  };

  const toggleTheme = () => {
    setMode(isDark ? 'light' : 'dark');
  };

  return (
    <ThemeContext.Provider value={{ mode, isDark, themeColors, setMode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useAppTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useAppTheme must be used within a ThemeProvider');
  }
  return context;
};
