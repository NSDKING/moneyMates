/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from 'react-native';

// Accent brand tones (vibrant but soft)
const tintColorLight = '#0a7ea4'; // sky blue
const tintColorDark = '#ffffff';

const emerald = '#10B981';
const teal = '#14B8A6';
const sky = '#0EA5E9';
const coral = '#FB7185';
const purple = '#8B5CF6';
const orange = '#F59E0B';
const yellow = '#FACC15';
const red = '#EF4444';

// Grays
const gray950 = '#0B0F14';
const gray900 = '#11181C';
const gray800 = '#1F2933';
const gray700 = '#374151';
const gray600 = '#6B7280';
const gray500 = '#9BA1A6';
const gray400 = '#C5C9CE';
const gray300 = '#E5E7EB';
const gray200 = '#EDF2F7';
const gray100 = '#F7FAFC';
const white = '#FFFFFF';

export const Colors = {
  light: {
    // Base
    text: gray900,
    textSecondary: gray600,
    background: white,
    surface: gray100,
    card: white,
    border: gray300,
    muted: gray200,

    // Brand / Accent
    tint: sky,
    icon: '#687076',
    tabIconDefault: '#687076',
    tabIconSelected: sky,

    // Feedback
    success: emerald,
    warning: yellow,
    error: red,

    // Category colors (consistent mapping)
    category: {
      groceries: emerald,
      entertainment: purple,
      bills: orange,
      transport: teal,
      dining: coral,
      savings: sky,
      other: gray500,
    },
  },
  dark: {
    // Base
    text: '#ECEDEE',
    textSecondary: gray500,
    background: gray950,
    surface: gray800,
    card: gray900,
    border: gray700,
    muted: '#1A1F25',

    // Brand / Accent
    tint: tintColorDark,
    icon: '#9BA1A6',
    tabIconDefault: '#9BA1A6',
    tabIconSelected: tintColorDark,

    // Feedback
    success: '#34D399',
    warning: '#FDE047',
    error: '#F87171',

    // Category colors
    category: {
      groceries: '#34D399',
      entertainment: '#A78BFA',
      bills: '#F59E0B',
      transport: '#2DD4BF',
      dining: '#FB7185',
      savings: '#38BDF8',
      other: gray500,
    },
  },
} as const;

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  '2xl': 32,
} as const;

export const Radii = {
  sm: 8,
  md: 12,
  lg: 16,
  pill: 999,
} as const;

export const Shadows = {
  light: {
    card: {
      shadowColor: '#000',
      shadowOpacity: 0.08,
      shadowRadius: 12,
      shadowOffset: { width: 0, height: 8 },
      elevation: 3,
    },
  },
  dark: {
    card: {
      shadowColor: '#000',
      shadowOpacity: 0.4,
      shadowRadius: 16,
      shadowOffset: { width: 0, height: 8 },
      elevation: 0,
    },
  },
} as const;

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});

export const Typography = {
  // Sizes are in dp for RN
  display: { fontSize: 34, lineHeight: 40, fontWeight: '700' as const },
  title: { fontSize: 28, lineHeight: 34, fontWeight: '700' as const },
  subtitle: { fontSize: 20, lineHeight: 26, fontWeight: '600' as const },
  body: { fontSize: 16, lineHeight: 24, fontWeight: '400' as const },
  bodyStrong: { fontSize: 16, lineHeight: 24, fontWeight: '600' as const },
  caption: { fontSize: 12, lineHeight: 16, fontWeight: '400' as const },
} as const;

export const Motion = {
  duration: {
    fast: 120,
    normal: 200,
    slow: 300,
    slower: 450,
  },
  easing: {
    standard: [0.2, 0.0, 0, 1],
    emphasized: [0.2, 0.0, 0, 1],
  },
} as const;
