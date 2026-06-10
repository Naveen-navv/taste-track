import type { ReactNode } from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';

type Props = {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
};

export function PlainGlassCard({ children, style }: Props) {
  return (
    <View style={[styles.card, style]}>
      <View pointerEvents="none" style={[styles.edge, styles.topLeft]} />
      <View pointerEvents="none" style={[styles.edge, styles.topRight]} />
      <View pointerEvents="none" style={[styles.sideEdge, styles.leftEdge]} />
      <View pointerEvents="none" style={[styles.sideEdge, styles.rightEdge]} />
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'rgba(34,36,37,0.44)',
    borderRadius: 34,
    elevation: 2,
    overflow: 'hidden'
  },
  edge: {
    backgroundColor: 'rgba(255,255,255,0.34)',
    height: 1.25,
    position: 'absolute',
    top: 0,
    width: 108
  },
  sideEdge: {
    backgroundColor: 'rgba(255,255,255,0.18)',
    height: 76,
    position: 'absolute',
    top: 22,
    width: 1.25
  },
  topLeft: {
    left: 28
  },
  topRight: {
    right: 28
  },
  leftEdge: {
    left: 0
  },
  rightEdge: {
    right: 0
  }
});
