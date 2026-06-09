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
        <View pointerEvents="none" style={styles.softWash} />
        {children}
      </View>
    );
  }

  return (
    <BlurView intensity={intensity} tint="dark" style={[styles.glass, style]}>
      <View pointerEvents="none" style={styles.softWash} />
      {children}
    </BlurView>
  );
}

const styles = StyleSheet.create({
  glass: {
    backgroundColor: 'rgba(38,38,38,0.5)',
    borderColor: 'rgba(255,255,255,0.1)',
    borderRadius: 34,
    borderWidth: 1,
    overflow: 'hidden'
  },
  androidGlass: {
    backgroundColor: 'rgba(42,42,42,0.5)',
    borderColor: 'rgba(255,255,255,0.09)',
    borderRadius: 34,
    borderWidth: 1,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.28,
    shadowRadius: 26,
    elevation: 10
  },
  softWash: {
    backgroundColor: 'rgba(255,255,255,0.018)',
    bottom: 1,
    left: 1,
    position: 'absolute',
    right: 1,
    top: 1
  }
});
