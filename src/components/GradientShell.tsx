import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import type { ReactNode } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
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
          <BlurView
            experimentalBlurMethod={Platform.OS === 'android' ? 'dimezisBlurView' : undefined}
            intensity={28}
            pointerEvents="none"
            style={StyleSheet.absoluteFillObject}
            tint="dark"
          />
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
    backgroundColor: 'rgba(25, 93, 112, 0.24)',
    borderRadius: 220,
    height: 300,
    left: -130,
    position: 'absolute',
    top: 110,
    width: 280
  },
  greenGlow: {
    backgroundColor: 'rgba(30, 117, 71, 0.28)',
    borderRadius: 250,
    bottom: 10,
    height: 360,
    position: 'absolute',
    right: -160,
    width: 300
  },
  softDarkBlur: {
    backgroundColor: 'rgba(0,0,0,0.22)',
    borderRadius: 260,
    height: 380,
    left: 30,
    position: 'absolute',
    top: 250,
    width: 380
  },
  backgroundVeil: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.16)'
  }
});
