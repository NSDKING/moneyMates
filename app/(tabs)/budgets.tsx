import React from 'react';
import { StyleSheet, View } from 'react-native';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { ProgressBar } from '@/components/ui/progress';

export default function BudgetsScreen() {
  return (
    <ParallaxScrollView headerBackgroundColor={{ light: '#D0F0E0', dark: '#20302A' }} headerImage={<View />}> 
      <ThemedView style={styles.container}>
        <ThemedText type="title">Budgets</ThemedText>
        <Card>
          <ThemedText type="subtitle">Groceries</ThemedText>
          <ProgressBar value={320} max={400} />
          <Badge label="80%" status="warning" />
        </Card>
        <Card>
          <ThemedText type="subtitle">Entertainment</ThemedText>
          <ProgressBar value={220} max={200} />
          <Badge label="110%" status="error" />
        </Card>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  container: { gap: 12 },
});
