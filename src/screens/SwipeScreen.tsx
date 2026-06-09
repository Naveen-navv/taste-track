import { useMemo, useRef } from 'react';
import { Animated, PanResponder, StyleSheet, Text, View } from 'react-native';
import { FoodCard } from '../components/FoodCard';
import { GlassPanel } from '../components/GlassPanel';
import { ProgressBar } from '../components/ProgressBar';
import type { Food } from '../types';

type Props = {
  foods: Food[];
  currentIndex: number;
  likedCount: number;
  dislikedCount: number;
  onChoose: (liked: boolean) => void;
};

export function SwipeScreen({ foods, currentIndex, likedCount, dislikedCount, onChoose }: Props) {
  const pan = useRef(new Animated.ValueXY()).current;
  const currentFood = foods[currentIndex];
  const progress = currentIndex / foods.length;

  const rotate = pan.x.interpolate({
    inputRange: [-220, 0, 220],
    outputRange: ['-14deg', '0deg', '14deg']
  });

  const likeOpacity = pan.x.interpolate({
    inputRange: [24, 120],
    outputRange: [0, 1],
    extrapolate: 'clamp'
  });

  const dislikeOpacity = pan.x.interpolate({
    inputRange: [-120, -24],
    outputRange: [1, 0],
    extrapolate: 'clamp'
  });

  const settleChoice = (liked: boolean) => {
    Animated.timing(pan, {
      duration: 180,
      toValue: { x: liked ? 520 : -520, y: 20 },
      useNativeDriver: true
    }).start(() => {
      pan.setValue({ x: 0, y: 0 });
      onChoose(liked);
    });
  };

  const panResponder = useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponder: (_, gesture) => Math.abs(gesture.dx) > 8 || Math.abs(gesture.dy) > 8,
        onPanResponderMove: Animated.event([null, { dx: pan.x, dy: pan.y }], { useNativeDriver: false }),
        onPanResponderRelease: (_, gesture) => {
          if (gesture.dx > 110) {
            settleChoice(true);
            return;
          }
          if (gesture.dx < -110) {
            settleChoice(false);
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

  if (!currentFood) {
    return (
      <View style={styles.container}>
        <GlassPanel style={styles.donePanel}>
          <Text style={styles.doneTitle}>Taste profile complete</Text>
          <Text style={styles.doneText}>Open Profile to review the foods you liked and skipped.</Text>
        </GlassPanel>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.kicker}>CalorAI Taste Profile</Text>
        <Text style={styles.title}>What would you eat?</Text>
        <ProgressBar value={progress} />
      </View>

      <View style={styles.cardStage}>
        {foods[currentIndex + 1] ? (
          <View style={styles.nextCard}>
            <FoodCard
              food={foods[currentIndex + 1]}
              index={currentIndex + 1}
              total={foods.length}
              pan={new Animated.ValueXY()}
              panHandlers={{}}
              rotate="0deg"
              likeOpacity={new Animated.Value(0)}
              dislikeOpacity={new Animated.Value(0)}
              onChoose={() => undefined}
            />
          </View>
        ) : null}
        <FoodCard
          food={currentFood}
          index={currentIndex}
          total={foods.length}
          pan={pan}
          panHandlers={panResponder.panHandlers}
          rotate={rotate}
          likeOpacity={likeOpacity}
          dislikeOpacity={dislikeOpacity}
          onChoose={settleChoice}
        />
      </View>

      <GlassPanel style={styles.stats}>
        <View>
          <Text style={styles.statValue}>{likedCount}</Text>
          <Text style={styles.statLabel}>liked</Text>
        </View>
        <View>
          <Text style={styles.statValue}>{dislikedCount}</Text>
          <Text style={styles.statLabel}>skipped</Text>
        </View>
        <View>
          <Text style={styles.statValue}>{foods.length - currentIndex}</Text>
          <Text style={styles.statLabel}>left</Text>
        </View>
      </GlassPanel>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingBottom: 104
  },
  header: {
    gap: 10,
    marginBottom: 18
  },
  kicker: {
    color: '#76F2A5',
    fontSize: 13,
    fontWeight: '900'
  },
  title: {
    color: '#ffffff',
    fontSize: 31,
    fontWeight: '900',
    letterSpacing: 0
  },
  cardStage: {
    flex: 1,
    minHeight: 470
  },
  nextCard: {
    ...StyleSheet.absoluteFill,
    opacity: 0.35,
    transform: [{ scale: 0.95 }, { translateY: 16 }]
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 18,
    padding: 16
  },
  statValue: {
    color: '#ffffff',
    fontSize: 22,
    fontWeight: '900',
    textAlign: 'center'
  },
  statLabel: {
    color: '#a8bab1',
    fontSize: 12,
    fontWeight: '700',
    marginTop: 2,
    textAlign: 'center'
  },
  donePanel: {
    marginTop: 160,
    padding: 24
  },
  doneTitle: {
    color: '#ffffff',
    fontSize: 28,
    fontWeight: '900'
  },
  doneText: {
    color: '#c7d6cf',
    fontSize: 16,
    lineHeight: 23,
    marginTop: 10
  }
});
