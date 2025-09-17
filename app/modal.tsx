import { Link } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { Platform, StyleSheet, TextInput, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Colors, Radii, Spacing, Typography } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function ModalScreen() {
  const scheme = useColorScheme() ?? 'light';
  const c = Colors[scheme];
  const categories = useMemo(() => Object.keys(Colors.light.category) as (keyof typeof Colors.light.category)[], []);

  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState(categories[0]);
  const [notes, setNotes] = useState('');

  const onSubmit = () => {
    // TODO: wire to persistence later
    console.log({ title, amount: parseFloat(amount || '0'), category, notes });
    alert('Transaction saved (mock).');
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Add Transaction</ThemedText>
      <Card style={{ width: '100%' }}>
        <View style={styles.field}> 
          <ThemedText style={Typography.bodyStrong}>Title</ThemedText>
          <TextInput
            placeholder="e.g., Groceries"
            placeholderTextColor={c.textSecondary}
            value={title}
            onChangeText={setTitle}
            style={[styles.input, { color: c.text, borderColor: c.border, backgroundColor: c.card }]}
          />
        </View>
        <View style={styles.field}> 
          <ThemedText style={Typography.bodyStrong}>Amount</ThemedText>
          <TextInput
            placeholder="e.g., -54.20 for expense, 1200 for income"
            placeholderTextColor={c.textSecondary}
            keyboardType="decimal-pad"
            value={amount}
            onChangeText={setAmount}
            style={[styles.input, { color: c.text, borderColor: c.border, backgroundColor: c.card }]}
          />
        </View>
        <View style={styles.field}> 
          <ThemedText style={Typography.bodyStrong}>Category</ThemedText>
          <View style={styles.categoryRow}>
            {categories.map((cat) => (
              <View
                key={cat}
                style={[
                  styles.category,
                  { borderColor: c.border, backgroundColor: category === cat ? (c.category[cat] + '22') : 'transparent' },
                ]}
              >
                <ThemedText
                  onPress={() => setCategory(cat)}
                  style={{ color: c.category[cat] }}
                >
                  {cat}
                </ThemedText>
              </View>
            ))}
          </View>
        </View>
        <View style={styles.field}> 
          <ThemedText style={Typography.bodyStrong}>Notes</ThemedText>
          <TextInput
            placeholder="Optional"
            placeholderTextColor={c.textSecondary}
            value={notes}
            onChangeText={setNotes}
            style={[styles.input, { color: c.text, borderColor: c.border, backgroundColor: c.card, height: 80 }]}
            multiline
          />
        </View>
        <Button title="Save" onPress={onSubmit} />
      </Card>
      <Link href="/" dismissTo style={styles.link}>
        <ThemedText type="link">Cancel</ThemedText>
      </Link>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    gap: Spacing.lg,
  },
  link: {
    marginTop: 15,
    paddingVertical: 15,
    alignSelf: 'center',
  },
  field: {
    marginBottom: Spacing.md,
    gap: Spacing.sm,
  },
  input: {
    borderWidth: 1,
    borderRadius: Radii.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Platform.select({ ios: 12, default: 8 }),
  },
  categoryRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  category: {
    borderWidth: 1,
    borderRadius: Radii.pill,
    paddingHorizontal: Spacing.md,
    paddingVertical: 6,
  },
});
