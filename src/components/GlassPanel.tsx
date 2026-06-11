import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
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
        <View style={styles.solidBackdrop} />
        <View style={styles.tintLayer} />
        <LinearGradient
          colors={['rgba(255,255,255,0.075)', 'rgba(255,255,255,0.015)', 'rgba(255,255,255,0.045)']}
          locations={[0, 0.5, 1]}
          start={{ x: 0.15, y: 0 }}
          end={{ x: 0.85, y: 1 }}
          style={StyleSheet.absoluteFillObject}
        />
        <LinearGradient
          colors={['rgba(255,255,255,0.055)', 'rgba(255,255,255,0)']}
          locations={[0, 1]}
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 0.45 }}
          style={StyleSheet.absoluteFillObject}
        />
        <View style={styles.topEdge} />
        {children}
      </View>
    );
  }

  return (
    <BlurView intensity={intensity} tint="dark" style={[styles.glass, style]}>
      <LinearGradient
        colors={['rgba(255,255,255,0.04)', 'rgba(255,255,255,0.006)', 'rgba(255,255,255,0.02)']}
        locations={[0, 0.5, 1]}
        start={{ x: 0.15, y: 0 }}
        end={{ x: 0.85, y: 1 }}
        style={StyleSheet.absoluteFillObject}
      />
      <View style={styles.topEdge} />
      {children}
    </BlurView>
  );
}

const styles = StyleSheet.create({
  glass: {
    backgroundColor: 'rgba(34,34,34,0.38)',
    borderColor: 'rgba(255,255,255,0.065)',
    borderRadius: 34,
    borderWidth: 1,
    overflow: 'hidden'
  },
  androidGlass: {
    backgroundColor: 'transparent',
    borderColor: 'rgba(255,255,255,0.12)',
    borderRadius: 34,
    borderWidth: 1,
    overflow: 'hidden'
  },
  solidBackdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.3)'
  },
  tintLayer: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(64,64,70,0.22)'
  },
  topEdge: {
    backgroundColor: 'rgba(255,255,255,0.14)',
    height: 1,
    left: 24,
    position: 'absolute',
    right: 24,
    top: 0
  }
});
