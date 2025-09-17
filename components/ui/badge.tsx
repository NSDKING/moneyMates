import React from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Colors, Radii, Spacing, Typography } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

type Status = 'success' | 'warning' | 'error' | 'default';
type CategoryKey = keyof typeof Colors.light.category;

export function Badge({
  label,
  status = 'default',
  category,
  style,
}: {
  label: string;
  status?: Status;
  category?: CategoryKey;
  style?: StyleProp<ViewStyle>;
}) {
  const scheme = useColorScheme() ?? 'light';
  const c = Colors[scheme];
  const bg = category
    ? (c.category[category] as string)
    : status === 'success'
    ? c.success
    : status === 'warning'
    ? c.warning
    : status === 'error'
    ? c.error
    : c.muted;

  return (
    <View style={[styles.base, { backgroundColor: bg + '22' }, style]}> 
      <ThemedText style={[Typography.caption, { color: bg }]}>{label}</ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    alignSelf: 'flex-start',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: Radii.pill,
  },
});
