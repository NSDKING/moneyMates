import React from 'react';
import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Colors, Radii, Spacing } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export function ChartPlaceholder({ title = 'Spending by Category' }: { title?: string }) {
  const scheme = useColorScheme() ?? 'light';
  const c = Colors[scheme];
  return (
    <View style={[styles.box, { borderColor: c.border, backgroundColor: c.surface }]}> 
      <ThemedText type="subtitle" style={{ marginBottom: Spacing.md }}>
        {title}
      </ThemedText>
      <View style={[styles.chart, { borderColor: c.border }]} />
      <ThemedText style={{ marginTop: Spacing.md, color: c.textSecondary }}>
        Chart placeholder — plug in react-native-svg/Recharts later
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    borderWidth: 1,
    borderRadius: Radii.lg,
    padding: Spacing.lg,
  },
  chart: {
    height: 160,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderRadius: Radii.md,
  },
});
