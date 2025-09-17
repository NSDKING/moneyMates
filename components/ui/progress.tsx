import React from 'react';
import { StyleSheet, View } from 'react-native';

import { Colors, Radii } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export function ProgressBar({ value, max }: { value: number; max: number }) {
  const scheme = useColorScheme() ?? 'light';
  const c = Colors[scheme];
  const ratio = Math.max(0, Math.min(1, value / max));
  const color = ratio < 0.75 ? c.success : ratio < 1 ? c.warning : c.error;

  return (
    <View style={[styles.track, { backgroundColor: c.muted }]}> 
      <View style={[styles.fill, { width: `${ratio * 100}%`, backgroundColor: color }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    height: 10,
    borderRadius: Radii.pill,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: Radii.pill,
  },
});
