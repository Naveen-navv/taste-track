import { useMemo, useRef } from 'react';
import { Animated, PanResponder, Pressable, StyleSheet, Text, View } from 'react-native';
import { GlassPanel } from '../components/GlassPanel';
import { ProgressBar } from '../components/ProgressBar';
import type { Decision, Food } from '../types';

const HEART_SYMBOL = String.fromCharCode(9829);
const STAR_SYMBOL = String.fromCharCode(9733);
const CLOSE_SYMBOL = String.fromCharCode(215);

type Props = {
  foods: Food[];
  currentIndex: number;
  likedCount: number;
  dislikedCount: number;
  onChoose: (decision: Decision) => void;
};

const foodIcons: Record<string, string> = {
  'Grilled Salmon': '🐟',
  'Chicken Breast': '🍗',
  Steak: '🥩',
  Tofu: '⬜',
  Eggs: '🥚',
  Shrimp: '🍤',
  'White Rice': '🍚',
  Pasta: '🍝',
  Potatoes: '🥔',
  Quinoa: '🥣',
  Oatmeal: '🥣',
  Bread: '🍞',
  Broccoli: '🥦',
  Spinach: '🥗',
  Kale: '🥬',
  Carrots: '🥕',
  'Bell Peppers': '🫑',
  Avocado: '🥑',
  'Sweet Potato': '🍠',
  Cheese: '🧀',
  'Greek Yogurt': '🥣',
  Nuts: '🥜',
  'Black Beans': '🫘',
  Sushi: '🍣',
  Pizza: '🍕',
  Salad: '🥗',
  Burger: '🍔',
  'Smoothie Bowl': '🍓',
  Tacos: '🌮',
  Ramen: '🍜'
};

function promptFor(food: Food) {
  const plural = food.name === 'Salad' ? 'salads' : food.name.toLowerCase();
  return `I love eating ${plural}`;
}

export function SwipeScreen({ foods, currentIndex, likedCount, dislikedCount, onChoose }: Props) {
  const pan = useRef(new Animated.ValueXY()).current;
  const currentFood = foods[currentIndex];
  const progress = currentIndex / foods.length;

  const rotate = pan.x.interpolate({
    inputRange: [-220, 0, 220],
    outputRange: ['-10deg', '0deg', '10deg']
  });

  const panResponder = useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponder: (_, gesture) => Math.abs(gesture.dx) > 8 || Math.abs(gesture.dy) > 8,
        onPanResponderMove: Animated.event([null, { dx: pan.x, dy: pan.y }], { useNativeDriver: false }),
        onPanResponderRelease: (_, gesture) => {
          if (gesture.dx > 110) {
            choose('liked');
            return;
          }
          if (gesture.dx < -110) {
            choose('disliked');
            return;
          }
          Animated.spring(pan, {
            friction: 6,
            tension: 80,
            toValue: { x: 0, y: 0 },
            useNativeDriver: true
          }).start();
        }
      }),
    [pan, currentIndex]
  );

  const choose = (decision: Decision) => {
    const direction = decision === 'disliked' ? -520 : 520;
    Animated.timing(pan, {
      duration: decision === 'unsure' ? 120 : 180,
      toValue: { x: decision === 'unsure' ? 0 : direction, y: decision === 'unsure' ? -40 : 18 },
      useNativeDriver: true
    }).start(() => {
      pan.setValue({ x: 0, y: 0 });
      onChoose(decision);
    });
  };

  if (!currentFood) {
    return (
      <View style={styles.container}>
        <GlassPanel style={styles.donePanel}>
          <Text style={styles.doneTitle}>Taste profile complete</Text>
        </GlassPanel>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.progressWrap}>
        <ProgressBar value={progress} />
      </View>

      <Animated.View
        {...panResponder.panHandlers}
        style={[styles.cardWrap, { transform: [{ translateX: pan.x }, { translateY: pan.y }, { rotate }] }]}
      >
        <GlassPanel style={styles.card} intensity={30}>
          <Text style={styles.foodIcon}>{foodIcons[currentFood.name] ?? '🍽️'}</Text>
          <Text style={styles.statement}>{promptFor(currentFood)}</Text>
        </GlassPanel>
      </Animated.View>

      <View style={styles.actions}>
        <ActionButton color="#ff1010" label="Swipe Left" icon={CLOSE_SYMBOL} size="large" onPress={() => choose('disliked')} glow />
        <ActionButton color="#8b8b8b" label="Not Sure" icon="?" size="small" onPress={() => choose('unsure')} />
        <ActionButton color="#6f6cff" label="Super Like" icon={STAR_SYMBOL} size="small" onPress={() => choose('superLiked')} />
        <ActionButton color="#00c90d" label="Swipe Right" icon={HEART_SYMBOL} size="large" onPress={() => choose('liked')} glow />
      </View>

      <Text style={styles.hiddenCounts}>{likedCount} liked · {dislikedCount} disliked</Text>
    </View>
  );
}

function ActionButton({
  color,
  icon,
  label,
  glow,
  size,
  onPress
}: {
  color: string;
  icon: string;
  label: string;
  glow?: boolean;
  size: 'small' | 'large';
  onPress: () => void;
}) {
  const large = size === 'large';
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={[styles.action, { marginTop: large ? 0 : 18, width: large ? 82 : 68 }]}>
      <View
        style={[
          styles.actionCircle,
          {
            backgroundColor: `${color}cc`,
            borderColor: `${color}ee`,
            height: large ? 76 : 56,
            width: large ? 76 : 56
          },
          glow && { shadowColor: color, shadowOpacity: 0.88, shadowRadius: 23 }
        ]}
      >
        <View pointerEvents="none" style={styles.actionGlass} />
        <Text style={[styles.actionIcon, { fontSize: large ? 38 : 28, lineHeight: large ? 42 : 32 }]}>{icon}</Text>
      </View>
      <Text style={styles.actionLabel}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 42
  },
  progressWrap: {
    marginHorizontal: 15,
    marginBottom: 110
  },
  cardWrap: {
    height: 498
  },
  card: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 36
  },
  foodIcon: {
    fontSize: 78,
    marginBottom: 58
  },
  statement: {
    color: '#dedede',
    fontSize: 26,
    fontWeight: '900',
    letterSpacing: 0,
    lineHeight: 32,
    textAlign: 'center'
  },
  actions: {
    bottom: 32,
    flexDirection: 'row',
    justifyContent: 'space-between',
    left: 26,
    position: 'absolute',
    right: 26
  },
  action: {
    alignItems: 'center'
  },
  actionCircle: {
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 999,
    justifyContent: 'center',
    marginBottom: 12,
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: 18,
    elevation: 10
  },
  actionGlass: {
    backgroundColor: 'rgba(255,255,255,0.24)',
    borderRadius: 999,
    height: '42%',
    left: 9,
    position: 'absolute',
    right: 9,
    top: 5
  },
  actionIcon: {
    color: '#ffffff',
    fontWeight: '700',
  },
  actionLabel: {
    color: '#686868',
    fontSize: 11,
    fontWeight: '700',
    textAlign: 'center'
  },
  hiddenCounts: {
    color: 'transparent',
    height: 0
  },
  donePanel: {
    marginTop: 160,
    padding: 24
  },
  doneTitle: {
    color: '#ffffff',
    fontSize: 28,
    fontWeight: '900'
  }
});
