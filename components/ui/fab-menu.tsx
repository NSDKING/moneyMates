import React, { useState } from 'react';
import { Animated, Easing, Pressable, StyleSheet, View } from 'react-native';

import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors, Radii, Shadows, Spacing } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export function FABMenu({ onIncome, onExpense }: { onIncome?: () => void; onExpense?: () => void }) {
  const scheme = useColorScheme() ?? 'light';
  const c = Colors[scheme];
  const [open, setOpen] = useState(false);
  const rotation = new Animated.Value(0);

  const toggle = () => {
    setOpen((o) => !o);
    Animated.timing(rotation, {
      toValue: open ? 0 : 1,
      duration: 200,
      easing: Easing.out(Easing.ease),
      useNativeDriver: true,
    }).start();
  };

  const rotate = rotation.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '45deg'] });

  return (
    <View pointerEvents="box-none" style={styles.root}>
      {open && (
        <>
          <Pressable
            style={[styles.smallFab, { bottom: 96, backgroundColor: c.success }, Shadows[scheme].card as any]}
            onPress={onIncome}
          >
            <IconSymbol name="plus" color={c.background} size={22} />
          </Pressable>
          <Pressable
            style={[styles.smallFab, { bottom: 160, backgroundColor: c.error }, Shadows[scheme].card as any]}
            onPress={onExpense}
          >
            <IconSymbol name="plus" color={c.background} size={22} />
          </Pressable>
        </>
      )}
      <Animated.View style={{ transform: [{ rotate: rotate }] }}>
        <Pressable
          onPress={toggle}
          style={[styles.fab, { backgroundColor: c.tint }, Shadows[scheme].card as any]}
        >
          <IconSymbol name="plus" color={c.background} size={28} />
        </Pressable>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { position: 'absolute', right: 24, bottom: 24 },
  fab: {
    width: 56,
    height: 56,
    borderRadius: Radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  smallFab: {
    position: 'absolute',
    right: 0,
    width: 44,
    height: 44,
    borderRadius: Radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.sm,
  },
});
