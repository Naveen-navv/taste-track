import { Pressable, StyleSheet, Text, View } from 'react-native';
import { GlassPanel } from './GlassPanel';
import type { ScreenName } from '../types';

type Props = {
  active: ScreenName;
  onNavigate: (screen: ScreenName) => void;
};

const tabs: Array<{ key: ScreenName; label: string; icon: string }> = [
  { key: 'intro', label: 'Start', icon: '•' },
  { key: 'swipe', label: 'Taste', icon: '♥︎' },
  { key: 'results', label: 'Profile', icon: '▦' }
];

export function BottomNav({ active, onNavigate }: Props) {
  return (
    <GlassPanel style={styles.nav} intensity={26}>
      {tabs.map((tab) => {
        const selected = active === tab.key;
        return (
          <Pressable key={tab.key} accessibilityRole="button" onPress={() => onNavigate(tab.key)} style={styles.item}>
            <View style={[styles.iconWrap, selected && styles.iconWrapActive]}>
              <Text style={[styles.icon, selected && styles.iconActive]}>{tab.icon}</Text>
            </View>
            <Text style={[styles.label, selected && styles.labelActive]}>{tab.label}</Text>
          </Pressable>
        );
      })}
    </GlassPanel>
  );
}

export const BOTTOM_NAV_HEIGHT = 72;

const styles = StyleSheet.create({
  nav: {
    alignItems: 'center',
    bottom: 10,
    flexDirection: 'row',
    height: BOTTOM_NAV_HEIGHT,
    left: 20,
    paddingHorizontal: 10,
    position: 'absolute',
    right: 20,
    zIndex: 20
  },
  item: {
    alignItems: 'center',
    flex: 1,
    gap: 4,
    justifyContent: 'center'
  },
  iconWrap: {
    alignItems: 'center',
    borderRadius: 999,
    height: 28,
    justifyContent: 'center',
    width: 36
  },
  iconWrapActive: {
    backgroundColor: 'rgba(74,222,128,0.16)'
  },
  icon: {
    color: '#858585',
    fontSize: 17,
    fontWeight: '900',
    lineHeight: 20
  },
  iconActive: {
    color: '#4ADE80'
  },
  label: {
    color: '#858585',
    fontSize: 11,
    fontWeight: '800'
  },
  labelActive: {
    color: '#d7ffe5'
  }
});
