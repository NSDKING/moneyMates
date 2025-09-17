import React from 'react';
import { StyleSheet, View } from 'react-native';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export default function WalletsScreen() {
  return (
    <ParallaxScrollView headerBackgroundColor={{ light: '#E0E9FF', dark: '#28324A' }} headerImage={<View />}> 
      <ThemedView style={styles.container}>
        <ThemedText type="title">Wallets</ThemedText>
        <Card>
          <ThemedText type="subtitle">Checking</ThemedText>
          <ThemedText>$2,340.50</ThemedText>
        </Card>
        <Card>
          <ThemedText type="subtitle">Savings</ThemedText>
          <ThemedText>$5,120.00</ThemedText>
        </Card>
        <Button title="Transfer" variant="primary" />
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  container: { gap: 12 },
});
