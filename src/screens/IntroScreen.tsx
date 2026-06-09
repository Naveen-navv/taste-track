import { Ionicons } from '@expo/vector-icons';
import { ImageBackground, Pressable, StyleSheet, Text, View } from 'react-native';
import { GlassPanel } from '../components/GlassPanel';

type Props = {
  onStart: () => void;
};

export function IntroScreen({ onStart }: Props) {
  return (
    <View style={styles.container}>
      <ImageBackground
        source={{ uri: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=1200' }}
        resizeMode="cover"
        style={styles.hero}
      >
        <View style={styles.overlay} />
        <View style={styles.logoRow}>
          <View style={styles.logoMark}>
            <Ionicons name="nutrition" size={24} color="#06130f" />
          </View>
          <Text style={styles.brand}>CalorAI</Text>
        </View>
        <View style={styles.copy}>
          <Text style={styles.eyebrow}>Taste Profile</Text>
          <Text style={styles.title}>Swipe your way to smarter meals.</Text>
          <Text style={styles.subtitle}>Teach CalorAI what you crave, skip, and keep coming back to.</Text>
        </View>
      </ImageBackground>

      <GlassPanel style={styles.panel}>
        <View style={styles.metrics}>
          <View>
            <Text style={styles.metricValue}>30</Text>
            <Text style={styles.metricLabel}>foods</Text>
          </View>
          <View>
            <Text style={styles.metricValue}>3</Text>
            <Text style={styles.metricLabel}>steps</Text>
          </View>
          <View>
            <Text style={styles.metricValue}>60fps</Text>
            <Text style={styles.metricLabel}>swipes</Text>
          </View>
        </View>
        <Pressable accessibilityRole="button" onPress={onStart} style={styles.cta}>
          <Text style={styles.ctaText}>Begin Taste Profile</Text>
          <Ionicons name="arrow-forward" size={20} color="#06130f" />
        </Pressable>
      </GlassPanel>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingBottom: 100
  },
  hero: {
    borderRadius: 28,
    flex: 1,
    justifyContent: 'space-between',
    minHeight: 460,
    overflow: 'hidden',
    padding: 24
  },
  overlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(0,0,0,0.35)'
  },
  logoRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 10
  },
  logoMark: {
    alignItems: 'center',
    backgroundColor: '#76F2A5',
    borderRadius: 14,
    height: 44,
    justifyContent: 'center',
    width: 44
  },
  brand: {
    color: '#ffffff',
    fontSize: 22,
    fontWeight: '900'
  },
  copy: {
    gap: 12
  },
  eyebrow: {
    color: '#76F2A5',
    fontSize: 14,
    fontWeight: '900'
  },
  title: {
    color: '#ffffff',
    fontSize: 42,
    fontWeight: '900',
    letterSpacing: 0,
    lineHeight: 46
  },
  subtitle: {
    color: '#d9e5df',
    fontSize: 17,
    fontWeight: '600',
    lineHeight: 24
  },
  panel: {
    marginTop: -44,
    padding: 18
  },
  metrics: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 18
  },
  metricValue: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: '900'
  },
  metricLabel: {
    color: '#a9b9b1',
    fontSize: 12,
    fontWeight: '700',
    marginTop: 2
  },
  cta: {
    alignItems: 'center',
    backgroundColor: '#76F2A5',
    borderRadius: 16,
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'center',
    minHeight: 56
  },
  ctaText: {
    color: '#06130f',
    fontSize: 16,
    fontWeight: '900'
  }
});
