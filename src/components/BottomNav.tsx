import { Pressable, StyleSheet, Text, View } from 'react-native';
import { GlassPanel } from './GlassPanel';
import type { ScreenName } from '../types';

type Props = {
  active: ScreenName;
  onNavigate: (screen: ScreenName) => void;
};

const TASTE_ICON = '\u2661\ufe0e';

const tabs: Array<{ key: ScreenName; label: string }> = [
  { key: 'intro', label: 'Start' },
  { key: 'swipe', label: 'Taste' },
  { key: 'results', label: 'Profile' }
];

export function BottomNav({ active, onNavigate }: Props) {
  return (
    <GlassPanel style={styles.nav} intensity={26}>
      {tabs.map((tab) => {
        const selected = active === tab.key;
        return (
          <Pressable key={tab.key} accessibilityRole="button" onPress={() => onNavigate(tab.key)} style={styles.item}>
            <View style={[styles.iconWrap, selected && styles.iconWrapActive]}>
              <TabIcon name={tab.key} active={selected} />
              {selected ? <View style={styles.activeDot} /> : null}
            </View>
            <Text style={[styles.label, selected && styles.labelActive]}>{tab.label}</Text>
          </Pressable>
        );
      })}
    </GlassPanel>
  );
}

function TabIcon({ name, active }: { name: ScreenName; active: boolean }) {
  const tint = active ? '#f4f4f4' : '#8c8c8c';

  if (name === 'intro') {
    return (
      <View style={[styles.startRing, { borderColor: tint }]}>
        <View style={[styles.startTriangle, { borderLeftColor: tint }]} />
      </View>
    );
  }

  if (name === 'results') {
    return (
      <View style={styles.profileGrid}>
        {[0, 1, 2, 3].map((dot) => (
          <View key={dot} style={[styles.profileDot, { backgroundColor: tint }]} />
        ))}
      </View>
    );
  }

  return <Text style={[styles.icon, active && styles.iconActive]}>{TASTE_ICON}</Text>;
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
  },
  startRing: {
    alignItems: 'center',
    borderRadius: 999,
    borderWidth: 1.6,
    height: 20,
    justifyContent: 'center',
    width: 20
  },
  startTriangle: {
    borderBottomColor: 'transparent',
    borderBottomWidth: 5,
    borderLeftWidth: 7,
    borderTopColor: 'transparent',
    borderTopWidth: 5,
    height: 0,
    marginLeft: 2,
    width: 0
  },
  icon: {
    color: '#8c8c8c',
    fontSize: 18,
    fontWeight: '900',
    lineHeight: 20
  },
  iconActive: {
    color: '#f4f4f4'
  },
  activeDot: {
    backgroundColor: 'rgba(255,255,255,0.74)',
    borderRadius: 999,
    bottom: -4,
    height: 3,
    position: 'absolute',
    width: 12
  },
  profileGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
    height: 18,
    width: 18
  },
  profileDot: {
    borderRadius: 3,
    height: 7,
    width: 7
  },
  label: {
    color: '#858585',
    fontSize: 11,
    fontWeight: '800'
  },
  labelActive: {
    color: '#f4f4f4'
  }
});
