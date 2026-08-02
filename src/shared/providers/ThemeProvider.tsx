import React, { createContext, useContext, useState } from 'react';
import { useColorScheme } from 'react-native';
import { colors } from '../theme/colors';
import { gradients } from '../theme/gradients';
import { shadows } from '../theme/shadows';
import { opacity } from '../theme/opacity';
import { motion } from '../theme/motion';

type ThemeMode = 'light' | 'dark' | 'system';

export interface ThemeColors {
  bg: string;
  background: string;
  surface: string;
  card: string;
  elevated: string;
  text: string;
  subtext: string;
  border: string;
  primary: string;
  secondary: string;
  accent: string;
  cta: string;
  premium: string;
}

interface ThemeContextType {
  mode: ThemeMode;
  isDark: boolean;
  themeColors: ThemeColors;
  gradients: typeof gradients;
  shadows: typeof shadows;
  opacity: typeof opacity;
  motion: typeof motion;
  chartColors: typeof colors.chart;
  categoryColors: typeof colors.expenseCategory;
  setMode: (mode: ThemeMode) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const systemColorScheme = useColorScheme();
  const [mode, setMode] = useState<ThemeMode>('system');

  const isDark = mode === 'system' ? systemColorScheme === 'dark' : mode === 'dark';

  const themeColors: ThemeColors = {
    bg: isDark ? colors.dark.background : colors.background.primary,
    background: isDark ? colors.dark.background : colors.background.primary,
    surface: isDark ? colors.dark.surface : colors.background.secondary,
    card: isDark ? colors.dark.card : colors.background.card,
    elevated: isDark ? colors.dark.card : colors.background.elevated,
    text: isDark ? colors.dark.text : colors.text.primary,
    subtext: isDark ? colors.dark.subtext : colors.text.secondary,
    border: isDark ? colors.dark.border : colors.border.light,
    primary: isDark ? colors.dark.primary : colors.brand.primary,
    secondary: colors.brand.secondary,
    accent: isDark ? colors.dark.accent : colors.brand.accent,
    cta: colors.brand.cta,
    premium: colors.brand.premiumAccent,
  };

  const toggleTheme = () => {
    setMode(isDark ? 'light' : 'dark');
  };

  return (
    <ThemeContext.Provider
      value={{
        mode,
        isDark,
        themeColors,
        gradients,
        shadows,
        opacity,
        motion,
        chartColors: colors.chart,
        categoryColors: colors.expenseCategory,
        setMode,
        toggleTheme,
      }}
    >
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
