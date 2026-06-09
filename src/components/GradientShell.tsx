import { LinearGradient } from 'expo-linear-gradient';
import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type Props = {
  children: ReactNode;
};

export function GradientShell({ children }: Props) {
  return (
    <LinearGradient colors={['#06130f', '#10251d', '#1c3429']} style={styles.root}>
      <View style={styles.glowTop} />
      <View style={styles.glowBottom} />
      <SafeAreaView style={styles.safe}>{children}</SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1
  },
  safe: {
    flex: 1
  },
  glowTop: {
    backgroundColor: 'rgba(91, 255, 164, 0.16)',
    borderRadius: 160,
    height: 240,
    left: -80,
    position: 'absolute',
    top: -120,
    width: 240
  },
  glowBottom: {
    backgroundColor: 'rgba(255, 193, 102, 0.1)',
    borderRadius: 180,
    bottom: -110,
    height: 280,
    position: 'absolute',
    right: -120,
    width: 280
  }
});
