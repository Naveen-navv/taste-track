import { LinearGradient } from 'expo-linear-gradient';
import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type Props = {
  children: ReactNode;
  variant?: 'ambient' | 'plain';
};

export function GradientShell({ children, variant = 'ambient' }: Props) {
  return (
    <LinearGradient colors={variant === 'plain' ? ['#000000', '#000000', '#000000'] : ['#050505', '#101112', '#070707']} style={styles.root}>
      {variant === 'ambient' ? (
        <>
          <View style={styles.blueGlow} />
          <View style={styles.greenGlow} />
          <View style={styles.softDarkBlur} />
          <View style={styles.blueHaze} />
          <View style={styles.greenHaze} />
          <View pointerEvents="none" style={styles.backgroundVeil} />
        </>
      ) : null}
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
  blueGlow: {
    backgroundColor: 'rgba(25, 93, 112, 0.16)',
    borderRadius: 220,
    height: 340,
    left: -155,
    position: 'absolute',
    top: 85,
    width: 330
  },
  greenGlow: {
    backgroundColor: 'rgba(30, 117, 71, 0.18)',
    borderRadius: 250,
    bottom: -30,
    height: 420,
    position: 'absolute',
    right: -190,
    width: 370
  },
  softDarkBlur: {
    backgroundColor: 'rgba(0,0,0,0.28)',
    borderRadius: 260,
    height: 380,
    left: 30,
    position: 'absolute',
    top: 250,
    width: 380
  },
  blueHaze: {
    backgroundColor: 'rgba(95, 192, 220, 0.06)',
    borderRadius: 320,
    height: 520,
    left: -220,
    position: 'absolute',
    top: 20,
    width: 500
  },
  greenHaze: {
    backgroundColor: 'rgba(83, 232, 142, 0.055)',
    borderRadius: 320,
    bottom: -120,
    height: 560,
    position: 'absolute',
    right: -260,
    width: 520
  },
  backgroundVeil: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.18)'
  }
});
