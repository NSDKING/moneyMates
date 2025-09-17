import * as Haptics from 'expo-haptics';
import React from 'react';
import { ActivityIndicator, Platform, Pressable, StyleProp, StyleSheet, TextStyle, ViewStyle } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Colors, Radii, Shadows, Spacing, Typography } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

type ButtonVariant = 'primary' | 'outline' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

export type ButtonProps = {
  title: string;
  onPress?: () => void;
  disabled?: boolean;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  haptic?: boolean;
};

export function Button({
  title,
  onPress,
  disabled,
  loading,
  leftIcon,
  rightIcon,
  variant = 'primary',
  size = 'md',
  style,
  textStyle,
  haptic = true,
}: ButtonProps) {
  const scheme = useColorScheme() ?? 'light';
  const c = Colors[scheme];

  const paddings: Record<ButtonSize, number> = { sm: Spacing.sm, md: Spacing.md, lg: Spacing.lg };
  const heights: Record<ButtonSize, number> = { sm: 36, md: 44, lg: 52 };
  const font: Record<ButtonSize, TextStyle> = {
    sm: Typography.body,
    md: Typography.bodyStrong,
    lg: Typography.subtitle,
  };

  const bg =
    variant === 'primary' ? c.tint : variant === 'outline' ? 'transparent' : 'transparent';
  const borderColor = variant === 'outline' ? c.border : 'transparent';
  const textColor = variant === 'primary' ? c.background : c.text;
  const underlay = variant === 'primary' ? c.textSecondary : c.muted;

  const handlePress = () => {
    if (disabled || loading) return;
    if (haptic) Haptics.selectionAsync();
    onPress?.();
  };

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={title}
      disabled={disabled || loading}
      android_ripple={{ color: underlay }}
      onPress={handlePress}
      style={({ pressed }) => [
        styles.base,
        {
          height: heights[size],
          paddingHorizontal: paddings[size],
          backgroundColor: bg,
          borderColor,
          opacity: disabled ? 0.5 : 1,
        },
        Platform.select({ ios: Shadows[scheme].card as any, default: undefined }),
        variant === 'outline' && styles.outline,
        variant === 'ghost' && styles.ghost,
        pressed && Platform.OS !== 'android' && { transform: [{ scale: 0.98 }] },
        style,
      ]}
    >
      {leftIcon}
      {loading ? (
        <ActivityIndicator color={textColor} />
      ) : (
        <ThemedText
          style={[
            { color: textColor },
            font[size],
            styles.text,
            textStyle,
          ]}
        >
          {title}
        </ThemedText>
      )}
      {rightIcon}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: Radii.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    borderWidth: 1,
  },
  outline: {
    backgroundColor: 'transparent',
  },
  ghost: {
    backgroundColor: 'transparent',
    borderWidth: 0,
  },
  text: {
    textAlign: 'center',
  },
});
