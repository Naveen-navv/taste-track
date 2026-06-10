import { useEffect, useRef } from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';
import { GlassPanel } from '../components/GlassPanel';

type Props = {
  onStart: () => void;
};

export function IntroScreen({ onStart }: Props) {
  const introAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(introAnim, {
      duration: 420,
      toValue: 1,
      useNativeDriver: true
    }).start();
  }, [introAnim]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Design Your Food Plan</Text>

      <Animated.View
        style={{
          opacity: introAnim,
          transform: [
            {
              translateY: introAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [16, 0]
              })
            }
          ]
        }}
      >
        <GlassPanel style={styles.card} intensity={30}>
          <Text style={styles.emoji}>😋</Text>
          <Text style={styles.cardTitle}>Build Your Taste Profile</Text>
          <Text style={styles.cardCopy}>Swipe right on foods you love, left on foods you don't.</Text>
          <Text style={styles.helper}>This helps us recommend meals you'll love eating.</Text>
          <Pressable accessibilityRole="button" onPress={onStart} style={styles.cta}>
            <Text style={styles.ctaText}>Start Swiping</Text>
          </Pressable>
          <Text style={styles.timing}>Takes about 2 minutes.</Text>
        </GlassPanel>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingTop: 48,
    paddingBottom: 118
  },
  title: {
    color: '#f6f6f6',
    fontSize: 33,
    fontWeight: '900',
    letterSpacing: 0,
    lineHeight: 39,
    marginBottom: 42
  },
  card: {
    alignItems: 'center',
    backgroundColor: 'rgba(42,42,42,0.34)',
    borderColor: 'rgba(255,255,255,0.08)',
    minHeight: 595,
    paddingBottom: 38,
    paddingHorizontal: 30,
    paddingTop: 48
  },
  emoji: {
    fontSize: 74,
    marginBottom: 44
  },
  cardTitle: {
    color: '#dddddd',
    fontSize: 26,
    fontWeight: '900',
    letterSpacing: 0,
    marginBottom: 58,
    textAlign: 'center'
  },
  cardCopy: {
    color: '#efefef',
    fontSize: 22,
    fontWeight: '500',
    lineHeight: 30,
    marginBottom: 62,
    textAlign: 'center'
  },
  helper: {
    color: '#d9d9d9',
    fontSize: 16,
    fontWeight: '500',
    lineHeight: 22,
    marginBottom: 50,
    textAlign: 'center'
  },
  cta: {
    alignItems: 'center',
    backgroundColor: '#4ADE80',
    borderRadius: 999,
    height: 50,
    justifyContent: 'center',
    marginBottom: 33,
    width: 173
  },
  ctaText: {
    color: '#04100a',
    fontSize: 16,
    fontWeight: '800'
  },
  timing: {
    color: '#d7d7d7',
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 8
  }
});
