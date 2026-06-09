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
    return <View style={[styles.androidGlass, style]}>{children}</View>;
  }

  return (
    <BlurView intensity={intensity} tint="dark" style={[styles.glass, style]}>
      {children}
    </BlurView>
  );
}

const styles = StyleSheet.create({
  glass: {
    backgroundColor: 'rgba(45,45,45,0.68)',
    borderColor: 'rgba(255,255,255,0.24)',
    borderRadius: 34,
    borderWidth: 1,
    overflow: 'hidden'
  },
  androidGlass: {
    backgroundColor: 'rgba(45,45,45,0.72)',
    borderColor: 'rgba(255,255,255,0.22)',
    borderRadius: 34,
    borderWidth: 1,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.26,
    shadowRadius: 24,
    elevation: 8
  }
});
