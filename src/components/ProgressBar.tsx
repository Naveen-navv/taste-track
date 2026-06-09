import { StyleSheet, View } from 'react-native';

type Props = {
  value: number;
};

export function ProgressBar({ value }: Props) {
  return (
    <View style={styles.track}>
      <View style={[styles.fill, { width: `${Math.max(0, Math.min(1, value)) * 100}%` }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 999,
    height: 9,
    overflow: 'hidden'
  },
  fill: {
    backgroundColor: '#76F2A5',
    borderRadius: 999,
    height: '100%'
  }
});
