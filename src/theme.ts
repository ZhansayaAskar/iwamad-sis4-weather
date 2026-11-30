import { Platform, useColorScheme } from 'react-native';

// One place for the app's look (Week 5 tokens). Screens never type a colour
// or a font size themselves — they take them from useTheme().

const font = Platform.select({
  ios: 'Avenir Next',
  android: 'sans-serif',
  default: '"Trebuchet MS", "Segoe UI", system-ui, sans-serif',
});

const sizes = {
  small: 14,
  body: 17,
  title: 24,
  temperature: 64,
};

const spacing = {
  s: 8,
  m: 16,
  l: 24,
};

const radius = 14;

export type Theme = {
  dark: boolean;
  colors: {
    background: string;
    card: string;
    text: string;
    muted: string;
    primary: string;
    onPrimary: string;
    border: string;
    error: string;
  };
  sizes: typeof sizes;
  spacing: typeof spacing;
  radius: number;
  font: string;
};

export const lightTheme: Theme = {
  dark: false,
  colors: {
    background: '#EAF4FB',
    card: '#FFFFFF',
    text: '#0E2A3D',
    muted: '#4F6B7D',
    primary: '#0A6FB5',
    onPrimary: '#FFFFFF',
    border: '#B9D3E4',
    error: '#B3261E',
  },
  sizes,
  spacing,
  radius,
  font,
};

export const darkTheme: Theme = {
  dark: true,
  colors: {
    background: '#0B1622',
    card: '#152535',
    text: '#E8F1F8',
    muted: '#9DB4C6',
    primary: '#5DB8F5',
    onPrimary: '#06121C',
    border: '#2A4258',
    error: '#FF8A80',
  },
  sizes,
  spacing,
  radius,
  font,
};

export function useTheme(): Theme {
  return useColorScheme() === 'dark' ? darkTheme : lightTheme;
}
