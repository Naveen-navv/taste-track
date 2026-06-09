import { BlurView } from 'expo-blur';
import type { ReactNode } from 'react';
import { Platform, StyleProp, StyleSheet, View, ViewStyle } from 'react-native';

type Props = {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  intensity?: number;
};

export function GlassPanel({ children, style, intensity = 24 }: Props) {
  if (Platform.OS === 'android') {
    return (
      <View style={[styles.androidGlass, style]}>
        <View pointerEvents="none" style={styles.topSheen} />
        <View pointerEvents="none" style={styles.bottomShade} />
        {children}
      </View>
    );
  }

  return (
    <BlurView intensity={intensity} tint="dark" style={[styles.glass, style]}>
      <View pointerEvents="none" style={styles.topSheen} />
      <View pointerEvents="none" style={styles.bottomShade} />
      {children}
    </BlurView>
  );
}

const styles = StyleSheet.create({
  glass: {
    backgroundColor: 'rgba(40,40,40,0.58)',
    borderColor: 'rgba(255,255,255,0.16)',
    borderRadius: 34,
    borderWidth: 1,
    overflow: 'hidden'
  },
  androidGlass: {
    backgroundColor: 'rgba(48,48,48,0.55)',
    borderColor: 'rgba(255,255,255,0.13)',
    borderRadius: 34,
    borderWidth: 1,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.38,
    shadowRadius: 30,
    elevation: 16
  },
  topSheen: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 999,
    height: 120,
    left: -24,
    position: 'absolute',
    right: -24,
    top: -92
  },
  bottomShade: {
    backgroundColor: 'rgba(0,0,0,0.24)',
    borderRadius: 999,
    bottom: -98,
    height: 150,
    left: -34,
    position: 'absolute',
    right: -34
  }
});
