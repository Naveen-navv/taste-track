import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { GlassPanel } from './GlassPanel';
import type { ScreenName } from '../types';

type Props = {
  active: ScreenName;
  onNavigate: (screen: ScreenName) => void;
};

const tabs: Array<{ key: ScreenName; label: string; icon: keyof typeof Ionicons.glyphMap }> = [
  { key: 'intro', label: 'Start', icon: 'sparkles-outline' },
  { key: 'swipe', label: 'Taste', icon: 'restaurant-outline' },
  { key: 'results', label: 'Profile', icon: 'stats-chart-outline' }
];

export function BottomNav({ active, onNavigate }: Props) {
  return (
    <GlassPanel style={styles.nav} intensity={30}>
      {tabs.map((tab) => {
        const selected = active === tab.key;
        return (
          <Pressable
            accessibilityRole="button"
            key={tab.key}
            onPress={() => onNavigate(tab.key)}
            style={[styles.item, selected && styles.itemActive]}
          >
            <Ionicons name={tab.icon} size={21} color={selected ? '#76F2A5' : '#9baaa3'} />
            <Text style={[styles.label, selected && styles.labelActive]}>{tab.label}</Text>
          </Pressable>
        );
      })}
    </GlassPanel>
  );
}

const styles = StyleSheet.create({
  nav: {
    alignItems: 'center',
    bottom: 18,
    flexDirection: 'row',
    gap: 6,
    left: 20,
    padding: 8,
    position: 'absolute',
    right: 20
  },
  item: {
    alignItems: 'center',
    borderRadius: 12,
    flex: 1,
    gap: 3,
    justifyContent: 'center',
    minHeight: 54
  },
  itemActive: {
    backgroundColor: 'rgba(118,242,165,0.12)'
  },
  label: {
    color: '#9baaa3',
    fontSize: 11,
    fontWeight: '700'
  },
  labelActive: {
    color: '#dfffe9'
  }
});
