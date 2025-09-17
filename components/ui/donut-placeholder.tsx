import React from 'react';
import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Colors, Radii, Spacing } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

type LegendItem = { key: keyof typeof Colors.light.category; label: string; value: number };

export function DonutPlaceholder({ total, items }: { total: number; items: LegendItem[] }) {
  const scheme = useColorScheme() ?? 'light';
  const c = Colors[scheme];
  return (
    <View style={[styles.box, { borderColor: c.border, backgroundColor: c.surface }]}> 
      <View style={styles.row}> 
        <View style={styles.donut}>
          <View style={[styles.donutHole, { backgroundColor: c.card }]}> 
            <ThemedText style={{ fontWeight: '700' }}>${total.toFixed(0)}</ThemedText>
            <ThemedText style={{ color: c.textSecondary }}>Expenses</ThemedText>
          </View>
        </View>
        <View style={{ flex: 1, gap: 8 }}>
          {items.map((it) => (
            <View key={it.key} style={styles.legendRow}>
              <View style={[styles.swatch, { backgroundColor: c.category[it.key] }]} />
              <ThemedText style={{ flex: 1 }}>{it.label}</ThemedText>
              <ThemedText>${it.value.toFixed(0)}</ThemedText>
            </View>
          ))}
        </View>
      </View>
      <ThemedText style={{ color: c.textSecondary, marginTop: Spacing.sm }}>
        Donut placeholder — integrate charts later
      </ThemedText>
    </View>
  );
}

const SIZE = 140;
const HOLE = 90;

const styles = StyleSheet.create({
  box: {
    borderWidth: 1,
    borderRadius: Radii.lg,
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  row: { flexDirection: 'row', gap: Spacing.lg, alignItems: 'center' },
  donut: {
    width: SIZE,
    height: SIZE,
    borderRadius: SIZE / 2,
    borderWidth: 16,
    borderColor: '#E5E7EB44',
    alignItems: 'center',
    justifyContent: 'center',
  },
  donutHole: {
    width: HOLE,
    height: HOLE,
    borderRadius: HOLE / 2,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  legendRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  swatch: { width: 12, height: 12, borderRadius: 2 },
});
