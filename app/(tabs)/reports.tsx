import React from 'react';
import { StyleSheet, View } from 'react-native';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { ChartPlaceholder } from '@/components/ui/chart-placeholder';

export default function ReportsScreen() {
  return (
    <ParallaxScrollView headerBackgroundColor={{ light: '#FFEAD5', dark: '#3A2A20' }} headerImage={<View />}> 
      <ThemedView style={styles.container}>
        <ThemedText type="title">Reports</ThemedText>
        <ChartPlaceholder title="Monthly Trends" />
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  container: { gap: 12 },
});
