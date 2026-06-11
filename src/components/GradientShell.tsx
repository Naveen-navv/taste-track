import { LinearGradient } from 'expo-linear-gradient';
import type { ReactNode } from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type Props = {
  children: ReactNode;
  variant?: 'ambient' | 'plain';
};

const GLOW_LAYERS = [
  { scale: 1, alpha: 0.06 },
  { scale: 1.35, alpha: 0.045 },
  { scale: 1.75, alpha: 0.035 },
  { scale: 2.2, alpha: 0.025 },
  { scale: 2.8, alpha: 0.015 }
];

function BlurredGlow({ rgb, size, style }: { rgb: string; size: number; style: ViewStyle }) {
  return (
    <View pointerEvents="none" style={[style, { height: size, position: 'absolute', width: size }]}>
      {GLOW_LAYERS.map(({ scale, alpha }, index) => {
        const layerSize = size * scale;
        const offset = (size - layerSize) / 2;
        return (
          <View
            key={index}
            style={{
              backgroundColor: `rgba(${rgb},${alpha})`,
              borderRadius: layerSize / 2,
              height: layerSize,
              left: offset,
              position: 'absolute',
              top: offset,
              width: layerSize
            }}
          />
        );
      })}
    </View>
  );
}

export function GradientShell({ children, variant = 'ambient' }: Props) {
  return (
    <LinearGradient colors={variant === 'plain' ? ['#000000', '#000000', '#000000'] : ['#050505', '#101112', '#070707']} style={styles.root}>
      {variant === 'ambient' ? (
        <>
          <BlurredGlow rgb="25, 93, 112" size={330} style={{ left: -155, top: 85 }} />
          <BlurredGlow rgb="30, 117, 71" size={370} style={{ bottom: -30, right: -190 }} />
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
  backgroundVeil: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.18)'
  }
});
