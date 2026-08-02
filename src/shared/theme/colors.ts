export const colors = {
  brand: {
    plum: '#42224A',        // Deep Plum Primary
    coral: '#EF8767',       // Vibrant Coral Accent & Scan Floating Action Button
    mauve: '#8F659A',       // Subtle Mauve Accent & Links
    primary: '#42224A',     // Plum Primary Brand
    primaryDark: '#351A3C',
    primaryLight: '#8F659A',
    accent: '#EF8767',
  },
  neutral: {
    paper: '#F7F4F7',       // Warm Paper Background
    ink: '#120216',         // Deep Ink Primary Text
    gray: '#9A97A0',        // Soft Gray Subtext
    white: '#FFFFFF',
    border: '#ECE9EE',
    
    bgLight: '#F7F4F7',
    cardLight: '#FFFFFF',
    textLight: '#120216',
    subtextLight: '#9A97A0',
    borderLight: '#F0EDF1',
    
    bgDark: '#120216',
    cardDark: '#1E0D24',
    textDark: '#F7F4F7',
    subtextDark: '#C9C3CC',
    borderDark: '#2D1436',
  },
  utility: {
    electricity: '#EF8767',  // Coral
    water: '#8F659A',        // Mauve
    internet: '#42224A',     // Plum
    grocery: '#120216',      // Ink
    transportation: '#EF8767',
    food: '#8F659A',
    danger: '#EF8767',
    success: '#8F659A',
    warning: '#EF8767',
    info: '#8F659A',
  },
  status: {
    danger: '#EF8767',
    success: '#34D399',
    warning: '#F59E0B',
    info: '#60A5FA',
  }
} as const;
