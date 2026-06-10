import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import type { ReactNode } from 'react';
import { Platform, StyleProp, StyleSheet, View, ViewStyle } from 'react-native';

type Props = {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  intensity?: number;
  variant?: 'plain' | 'profile';
};

export function GlassPanel({ children, style, intensity = 24, variant = 'plain' }: Props) {
  const baseStyle = variant === 'profile' ? styles.profileGlass : styles.androidGlass;

  if (Platform.OS === 'android') {
    return (
      <View style={[baseStyle, style]}>
        {variant === 'profile' ? (
          <>
            <LinearGradient
              colors={['rgba(255,255,255,0.06)', 'rgba(255,255,255,0.012)', 'rgba(255,255,255,0.03)']}
              locations={[0, 0.5, 1]}
              start={{ x: 0.15, y: 0 }}
              end={{ x: 0.85, y: 1 }}
              style={StyleSheet.absoluteFillObject}
            />
            <View style={styles.profileTopEdge} />
          </>
        ) : null}
        {children}
      </View>
    );
  }

  return (
    <BlurView intensity={intensity} tint="dark" style={[variant === 'profile' ? styles.profileGlass : styles.glass, style]}>
      {variant === 'profile' ? (
        <>
          <LinearGradient
            colors={['rgba(255,255,255,0.05)', 'rgba(255,255,255,0.008)', 'rgba(255,255,255,0.026)']}
            locations={[0, 0.5, 1]}
            start={{ x: 0.15, y: 0 }}
            end={{ x: 0.85, y: 1 }}
            style={StyleSheet.absoluteFillObject}
          />
          <View style={styles.profileTopEdge} />
        </>
      ) : null}
      {children}
    </BlurView>
  );
}

const styles = StyleSheet.create({
  glass: {
    backgroundColor: 'rgba(32,34,35,0.78)',
    borderColor: 'rgba(255,255,255,0.08)',
    borderRadius: 34,
    borderWidth: 1,
    overflow: 'hidden'
  },
  androidGlass: {
    backgroundColor: 'rgba(32,34,35,0.78)',
    borderColor: 'rgba(255,255,255,0.08)',
    borderRadius: 34,
    borderWidth: 1,
    overflow: 'hidden',
    elevation: 4
  },
  profileGlass: {
    backgroundColor: 'rgba(42,42,42,0.34)',
    borderColor: 'rgba(255,255,255,0.08)',
    borderRadius: 34,
    borderWidth: 1,
    overflow: 'hidden',
    elevation: 6
  },
  profileTopEdge: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    height: 0.5,
    left: 24,
    position: 'absolute',
    right: 24,
    top: 0
  }
});
