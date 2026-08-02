export const colors = {
  // Brand Palette
  brand: {
    primary: '#321E48',
    secondary: '#5B3A82',
    accent: '#7E57A8',
    cta: '#FF8A65',
    premiumAccent: '#D4A95D',
    // Backward compatibility aliases
    plum: '#321E48',
    coral: '#FF8A65',
    mauve: '#7E57A8',
    primaryDark: '#1F122E',
    primaryLight: '#5B3A82',
  },

  // Background Colors (Light Theme)
  background: {
    primary: '#FFFAF3',
    secondary: '#F7F2EB',
    tertiary: '#EFE7DC',
    card: '#FFFFFF',
    elevated: '#FCF7F1',
  },

  // Dark Theme Palette
  dark: {
    background: '#15121C',
    surface: '#1E1828',
    card: '#261F33',
    primary: '#7E57A8',
    text: '#FFFFFF',
    subtext: '#BEB7CA',
    border: '#3A3147',
    accent: '#FF8A65',
  },

  // Text Hierarchy (Light Theme Defaults)
  text: {
    primary: '#321E48',
    secondary: '#5F5670',
    muted: '#8A8198',
    disabled: '#B7B2C0',
    inverse: '#FFFFFF',
  },

  // Borders
  border: {
    light: '#EEE6DB',
    medium: '#DDD3C7',
    dark: '#C9BEAF',
  },

  // Status Colors
  status: {
    success: '#2E7D32',
    warning: '#F9A825',
    danger: '#D32F2F',
    info: '#1976D2',
  },

  // Expense Category Colors
  expenseCategory: {
    food: '#F2994A',
    transport: '#56CCF2',
    shopping: '#BB6BD9',
    bills: '#5B3A82',
    income: '#27AE60',
    investment: '#D4A95D',
    entertainment: '#FF8A65',
    healthcare: '#26A69A',
    education: '#5C6BC0',
    savings: '#00897B',
  },

  // Chart Colors
  chart: {
    food: '#F2994A',
    transport: '#56CCF2',
    shopping: '#BB6BD9',
    bills: '#5B3A82',
    income: '#27AE60',
    investment: '#D4A95D',
    entertainment: '#FF8A65',
    healthcare: '#26A69A',
    education: '#5C6BC0',
    savings: '#00897B',
  },

  // Backward compatibility neutral object
  neutral: {
    paper: '#FFFAF3',
    ink: '#321E48',
    gray: '#5F5670',
    white: '#FFFFFF',
    border: '#EEE6DB',
    bgLight: '#FFFAF3',
    cardLight: '#FFFFFF',
    textLight: '#321E48',
    subtextLight: '#5F5670',
    borderLight: '#EEE6DB',
    bgDark: '#15121C',
    cardDark: '#261F33',
    textDark: '#FFFFFF',
    subtextDark: '#BEB7CA',
    borderDark: '#3A3147',
  },

  // Backward compatibility utility mapping
  utility: {
    electricity: '#FF8A65',
    water: '#7E57A8',
    internet: '#321E48',
    grocery: '#321E48',
    transportation: '#FF8A65',
    food: '#7E57A8',
    danger: '#D32F2F',
    success: '#2E7D32',
    warning: '#F9A825',
    info: '#1976D2',
  },
} as const;
