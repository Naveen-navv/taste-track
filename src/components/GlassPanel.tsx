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
        <LinearGradient
          colors={['rgba(255,255,255,0.06)', 'rgba(255,255,255,0.012)', 'rgba(255,255,255,0.03)']}
          locations={[0, 0.5, 1]}
          start={{ x: 0.15, y: 0 }}
          end={{ x: 0.85, y: 1 }}
          style={StyleSheet.absoluteFillObject}
        />
        <View style={styles.topEdge} />
        {children}
      </View>
    );
  }

  return (
    <BlurView intensity={intensity} tint="dark" style={[styles.glass, style]}>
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
    backgroundColor: 'rgba(20,22,24,0.74)',
    borderColor: 'rgba(255,255,255,0.045)',
    borderRadius: 34,
    borderWidth: 0.5,
    overflow: 'hidden',
    elevation: 4
  },
  topEdge: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    height: 0.5,
    left: 24,
    position: 'absolute',
    right: 24,
    top: 0
  }
});
