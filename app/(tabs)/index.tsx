import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { DonutPlaceholder } from '@/components/ui/donut-placeholder';
import { FABMenu } from '@/components/ui/fab-menu';
import { ProgressBar } from '@/components/ui/progress';
import { SegmentedControl } from '@/components/ui/segmented-control';
import { Colors, Spacing, Typography } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useRouter } from 'expo-router';

export default function HomeScreen() {
  const scheme = useColorScheme() ?? 'light';
  const c = Colors[scheme];
  const router = useRouter();
  const [range, setRange] = React.useState('this-month');
  // Sample expense breakdown used in donut + to compute totals
  const expenseItems = [
    { key: 'groceries', label: 'Groceries', value: 180 },
    { key: 'entertainment', label: 'Entertainment', value: 80 },
    { key: 'bills', label: 'Bills', value: 120 },
    { key: 'transport', label: 'Transport', value: 50 },
  ] as const;
  const expensesTotal = expenseItems.reduce((sum, it) => sum + it.value, 0);
  const balance = 4280;
  const incomeTotal = balance + expensesTotal;
  const segments = [
    { key: 'this-month', label: 'This Month' },
    { key: 'last-month', label: 'Last Month' },
    { key: '3m', label: '3M' },
  ];
  return (
    <ParallaxScrollView>
      <ThemedView style={styles.headerRow}>
        <View style={{ flex: 1 }}>
          <ThemedText type="subtitle" style={{ color: c.textSecondary }}>Hi there 👋</ThemedText>
          <ThemedText type="title" style={Typography.title}>Your money snapshot</ThemedText>
        </View>
        <View style={styles.avatar} />
      </ThemedView>
  <SegmentedControl segments={segments} value={range} onChange={setRange} />

      <View style={styles.grid}>
        <Card>
          <ThemedText type="subtitle">Balance</ThemedText>
          <ThemedText style={{ ...Typography.display }}>
            $4,280
          </ThemedText>
          <View style={styles.row}>
            <Pressable onPress={() => router.push({ pathname: '/(tabs)/explore', params: { type: 'income' } })}>
              <Badge label={`Income · $${incomeTotal.toLocaleString('en-US')}`} status="success" />
            </Pressable>
            <Pressable onPress={() => router.push({ pathname: '/(tabs)/explore', params: { type: 'expense' } })}>
              <Badge label={`Expenses · $${expensesTotal.toLocaleString('en-US')}`} status="error" />
            </Pressable>
          </View>
          <View style={styles.row}>
            <ThemedText style={{ color: c.success }}>▲ 6% vs last month</ThemedText>
          </View>
        </Card>
        <Card>
          <ThemedText type="subtitle">Budget — Groceries</ThemedText>
          <ProgressBar value={320} max={400} />
          <ThemedText style={{ color: c.textSecondary }}>80% spent</ThemedText>
        </Card>
      </View>

      <ThemedText type="subtitle" style={{ marginTop: Spacing.lg }}>Spending Breakdown</ThemedText>
      <DonutPlaceholder total={expensesTotal} items={expenseItems as any} />

      <ThemedText type="subtitle" style={{ marginTop: Spacing.lg }}>Your Budgets</ThemedText>
      <View style={styles.grid}>
        <Card>
          <ThemedText>Dining</ThemedText>
          <ProgressBar value={120} max={200} />
        </Card>
        <Card>
          <ThemedText>Transport</ThemedText>
          <ProgressBar value={50} max={120} />
        </Card>
        <Button title="+ Add Budget" variant="outline" onPress={() => router.push('/budgets')} />
      </View>

      <ThemedText type="subtitle" style={{ marginTop: Spacing.lg }}>Recent Transactions</ThemedText>
      <Card>
        <ThemedText style={{ color: c.textSecondary }}>Showing last 4 items</ThemedText>
        <View style={{ height: 8 }} />
        <ThemedText>- Groceries – Carrefour · $54.20</ThemedText>
        <ThemedText>- Movie · $12.99</ThemedText>
        <ThemedText>+ Salary · $1,500</ThemedText>
        <View style={{ height: 8 }} />
        <Button title="View All" variant="ghost" onPress={() => router.push('/(tabs)/explore')} />
      </Card>

      <Button title="Add Transaction" onPress={() => router.push({ pathname: '/modal', params: { type: 'expense' } })} />
      <FABMenu
        onIncome={() => router.push({ pathname: '/modal', params: { type: 'income' } })}
        onExpense={() => router.push({ pathname: '/modal', params: { type: 'expense' } })}
      />
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerRow: {
    marginTop: Spacing.xl,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  grid: {
    gap: 16,
  },
  row: {
    flexDirection: 'row',
    gap: 8,
    marginTop: Spacing.sm,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#E5E7EB',
  },
  
});
