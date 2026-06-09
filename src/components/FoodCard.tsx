import { Ionicons } from '@expo/vector-icons';
import { Animated, ImageBackground, PanResponder, Pressable, StyleSheet, Text, View } from 'react-native';
import type { Food } from '../types';

type Props = {
  food: Food;
  index: number;
  total: number;
  pan: Animated.ValueXY;
  panHandlers: ReturnType<typeof PanResponder.create>['panHandlers'];
  rotate: string | Animated.AnimatedInterpolation<string | number>;
  likeOpacity: number | Animated.Value | Animated.AnimatedInterpolation<string | number>;
  dislikeOpacity: number | Animated.Value | Animated.AnimatedInterpolation<string | number>;
  onChoose: (liked: boolean) => void;
};

export function FoodCard({
  food,
  index,
  total,
  pan,
  panHandlers,
  rotate,
  likeOpacity,
  dislikeOpacity,
  onChoose
}: Props) {
  return (
    <Animated.View
      {...panHandlers}
      style={[
        styles.card,
        {
          transform: [{ translateX: pan.x }, { translateY: pan.y }, { rotate }]
        }
      ]}
    >
      <ImageBackground source={{ uri: food.image }} resizeMode="cover" style={styles.image}>
        <View style={styles.scrim} />
        <Animated.View style={[styles.badge, styles.likeBadge, { opacity: likeOpacity }]}>
          <Text style={styles.badgeText}>LIKE</Text>
        </Animated.View>
        <Animated.View style={[styles.badge, styles.nopeBadge, { opacity: dislikeOpacity }]}>
          <Text style={styles.badgeText}>NOPE</Text>
        </Animated.View>
        <View style={styles.meta}>
          <Text style={styles.counter}>{index + 1} / {total}</Text>
          <Text style={styles.name}>{food.name}</Text>
          <Text style={styles.category}>{food.category.toUpperCase()}</Text>
          <View style={styles.tags}>
            {food.tags.map((tag) => (
              <Text key={tag} style={styles.tag}>#{tag}</Text>
            ))}
          </View>
          <View style={styles.actions}>
            <Pressable accessibilityLabel="Dislike food" onPress={() => onChoose(false)} style={[styles.actionButton, styles.reject]}>
              <Ionicons name="close" size={30} color="#ff8b8b" />
            </Pressable>
            <Pressable accessibilityLabel="Like food" onPress={() => onChoose(true)} style={[styles.actionButton, styles.accept]}>
              <Ionicons name="heart" size={28} color="#76F2A5" />
            </Pressable>
          </View>
        </View>
      </ImageBackground>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderColor: 'rgba(255,255,255,0.2)',
    borderRadius: 26,
    borderWidth: 1,
    height: '100%',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 18 },
    shadowOpacity: 0.36,
    shadowRadius: 30,
    width: '100%',
    elevation: 12
  },
  image: {
    flex: 1,
    justifyContent: 'flex-end'
  },
  scrim: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(0,0,0,0.18)'
  },
  meta: {
    backgroundColor: 'rgba(7,17,14,0.66)',
    borderTopColor: 'rgba(255,255,255,0.14)',
    borderTopWidth: 1,
    padding: 22
  },
  counter: {
    color: '#b7c6bf',
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 8
  },
  name: {
    color: '#ffffff',
    fontSize: 32,
    fontWeight: '900',
    letterSpacing: 0
  },
  category: {
    color: '#76F2A5',
    fontSize: 12,
    fontWeight: '900',
    marginTop: 8
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 14
  },
  tag: {
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 999,
    color: '#d8eee3',
    fontSize: 12,
    fontWeight: '700',
    paddingHorizontal: 10,
    paddingVertical: 6
  },
  actions: {
    flexDirection: 'row',
    gap: 18,
    justifyContent: 'center',
    marginTop: 20
  },
  actionButton: {
    alignItems: 'center',
    borderRadius: 999,
    height: 58,
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.22,
    shadowRadius: 18,
    width: 58,
    elevation: 6
  },
  reject: {
    backgroundColor: 'rgba(255,139,139,0.14)',
    borderColor: 'rgba(255,139,139,0.32)',
    borderWidth: 1
  },
  accept: {
    backgroundColor: 'rgba(118,242,165,0.15)',
    borderColor: 'rgba(118,242,165,0.35)',
    borderWidth: 1
  },
  badge: {
    borderRadius: 14,
    borderWidth: 3,
    paddingHorizontal: 18,
    paddingVertical: 8,
    position: 'absolute',
    top: 36,
    zIndex: 2
  },
  likeBadge: {
    borderColor: '#76F2A5',
    left: 24,
    transform: [{ rotate: '-12deg' }]
  },
  nopeBadge: {
    borderColor: '#ff8b8b',
    right: 24,
    transform: [{ rotate: '12deg' }]
  },
  badgeText: {
    color: '#ffffff',
    fontSize: 22,
    fontWeight: '900'
  }
});
