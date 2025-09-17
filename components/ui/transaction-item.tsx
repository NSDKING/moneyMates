import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Swipeable } from 'react-native-gesture-handler';

import { ThemedText } from '@/components/themed-text';
import { Colors, Radii, Spacing } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export type Transaction = {
  id: string;
  title: string;
  amount: number; // positive for income, negative for expense
  category: keyof typeof Colors.light.category;
  date: string; // ISO
};

export function TransactionItem({ item, onDelete, onEdit }: {
  item: Transaction;
  onDelete?: (id: string) => void;
  onEdit?: (id: string) => void;
}) {
  const scheme = useColorScheme() ?? 'light';
  const c = Colors[scheme];
  const isExpense = item.amount < 0;
  const amountColor = isExpense ? c.error : c.success;

  const renderRightActions = () => (
    <View style={[styles.actions]}> 
      <View style={[styles.action, { backgroundColor: c.warning }]}>
        <ThemedText style={{ color: c.background }} onPress={() => onEdit?.(item.id)}>Edit</ThemedText>
      </View>
      <View style={[styles.action, { backgroundColor: c.error }]}>
        <ThemedText style={{ color: c.background }} onPress={() => onDelete?.(item.id)}>Delete</ThemedText>
      </View>
    </View>
  );

  return (
    <Swipeable renderRightActions={renderRightActions} friction={2}>
      <View style={[styles.row]}> 
        <View style={[styles.avatar, { backgroundColor: c.category[item.category] + '22' }]} />
        <View style={{ flex: 1 }}>
          <ThemedText style={styles.title}>{item.title}</ThemedText>
          <ThemedText style={{ color: c.textSecondary }}>{new Date(item.date).toDateString()}</ThemedText>
        </View>
        <ThemedText style={{ color: amountColor, fontWeight: '600' }}>
          {isExpense ? '-' : '+'}${Math.abs(item.amount).toFixed(2)}
        </ThemedText>
      </View>
    </Swipeable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    paddingVertical: Spacing.md,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: Radii.pill,
  },
  title: {
    fontWeight: '600',
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  action: {
    paddingHorizontal: Spacing.md,
    justifyContent: 'center',
  },
});
