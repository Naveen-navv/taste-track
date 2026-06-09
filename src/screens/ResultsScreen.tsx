import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { GlassPanel } from '../components/GlassPanel';
import type { TasteChoice } from '../types';
import { summarizeTaste } from '../utils/profile';

type Props = {
  choices: TasteChoice[];
  onRestart: () => void;
};

const goalItems = ['Active', 'Gym-Goer', 'Walks a lot', 'PCOS & GI Diet'];
const favoriteCuisines = ['Italian', 'Indian', 'Mexican', 'Lebanese'];

export function ResultsScreen({ choices, onRestart }: Props) {
  const summary = summarizeTaste(choices);
  const lovedFoods = summary.liked.length ? summary.liked.slice(0, 9).map(({ food }) => food.name) : ['Spinach', 'Kale', 'Avocado', 'Quinoa'];
  const hatedFoods = summary.disliked.length ? summary.disliked.slice(0, 9).map(({ food }) => food.name) : ['Spinach', 'Kale', 'Avocado', 'Quinoa'];
  const topCuisine = summary.topTags.includes('italian') ? 'Italian Food' : 'Italian Food';

  return (
    <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>Your Taste Profile</Text>
      <Text style={styles.subtitle}>Tailored to your unique needs. We'll use this for recommendations and meals plans</Text>

      <Text style={styles.sectionLabel}>Key Highlights:</Text>
      <GlassPanel style={styles.highlightCard} intensity={28}>
        <View style={styles.highlightRow}>
          <Highlight icon="🥩" label={summary.strongestCategory === 'vegetable' ? 'Plant-Forward' : 'Carnivore'} />
          <View style={styles.verticalDivider} />
          <Highlight icon="🇮🇹" label={topCuisine} />
          <View style={styles.verticalDivider} />
          <Highlight icon="🍇" label="Fruit-Lover" />
        </View>
        <PagerDots active={0} count={2} />
      </GlassPanel>

      <GlassPanel style={styles.listCard} intensity={28}>
        <Text style={styles.cardTitle}>💪 Lifestyle &amp; Goals</Text>
        <Text style={styles.cardSubtitle}>We'll use this to tailor our advice &amp; meal plan</Text>
        <View style={styles.itemList}>
          {goalItems.map((item) => (
            <ResultRow key={item} icon="✓" label={item} color="#4ADE80" />
          ))}
        </View>
      </GlassPanel>

      <GlassPanel style={styles.foodsCard} intensity={28}>
        <Text style={styles.cardTitle}>❤ Foods You Love</Text>
        <Text style={styles.cardSubtitle}>We'll Recommend These</Text>
        <View style={styles.itemList}>
          {lovedFoods.map((item, index) => (
            <ResultRow key={`${item}-${index}`} icon="♥" label={item} color="#1DA1FF" />
          ))}
        </View>
        <PagerDots active={0} count={4} />
      </GlassPanel>

      <GlassPanel style={styles.foodsCard} intensity={28}>
        <Text style={styles.cardTitle}>🧚‍♂️ Foods You Hate</Text>
        <Text style={styles.cardSubtitle}>These will never be on the menu</Text>
        <View style={styles.itemList}>
          {hatedFoods.map((item, index) => (
            <ResultRow key={`${item}-${index}`} icon="✓" label={item} color="#1DA1FF" />
          ))}
        </View>
        <PagerDots active={1} count={4} />
      </GlassPanel>

      <GlassPanel style={styles.cuisineCard} intensity={28}>
        <Text style={styles.cardTitle}>👨‍🍳 Your Favorite Cuisines</Text>
        <Text style={styles.cardSubtitle}>Flavors you love, all in one place</Text>
        <View style={styles.itemList}>
          {favoriteCuisines.map((item) => (
            <ResultRow key={item} icon="✓" label={item} color="#1DA1FF" />
          ))}
        </View>
        <PagerDots active={3} count={4} />
      </GlassPanel>

      <Pressable accessibilityRole="button" onPress={onRestart} style={styles.retake}>
        <Text style={styles.retakeText}>Retake Quizz</Text>
      </Pressable>
      <Pressable accessibilityRole="button" style={styles.share}>
        <Text style={styles.shareText}>Share</Text>
      </Pressable>
    </ScrollView>
  );
}

function Highlight({ icon, label }: { icon: string; label: string }) {
  return (
    <View style={styles.highlight}>
      <Text style={styles.highlightIcon}>{icon}</Text>
      <Text style={styles.highlightLabel}>{label}</Text>
    </View>
  );
}

function ResultRow({ color, icon, label }: { color: string; icon: string; label: string }) {
  return (
    <View style={styles.row}>
      <View style={[styles.rowIcon, { backgroundColor: color }]}>
        <Text style={styles.rowIconText}>{icon}</Text>
      </View>
      <Text style={styles.rowLabel}>{label}</Text>
    </View>
  );
}

function PagerDots({ active, count }: { active: number; count: number }) {
  return (
    <View style={styles.dots}>
      {Array.from({ length: count }).map((_, index) => (
        <View key={index} style={[styles.dot, index === active && styles.dotActive]} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingTop: 44,
    paddingBottom: 36
  },
  title: {
    color: '#ffffff',
    fontSize: 34,
    fontWeight: '900',
    letterSpacing: 0,
    lineHeight: 38,
    marginHorizontal: 13
  },
  subtitle: {
    color: '#a9a9a9',
    fontSize: 16,
    fontWeight: '600',
    lineHeight: 21,
    marginHorizontal: 13,
    marginTop: 4,
    maxWidth: 355
  },
  sectionLabel: {
    color: '#9a9a9a',
    fontSize: 17,
    fontWeight: '900',
    marginHorizontal: 13,
    marginBottom: 28,
    marginTop: 48
  },
  highlightCard: {
    height: 160,
    justifyContent: 'center',
    paddingHorizontal: 38
  },
  highlightRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  highlight: {
    alignItems: 'center',
    flex: 1
  },
  highlightIcon: {
    fontSize: 39,
    marginBottom: 16
  },
  highlightLabel: {
    color: '#c7c7c7',
    fontSize: 16,
    fontWeight: '900',
    textAlign: 'center'
  },
  verticalDivider: {
    backgroundColor: '#ffffff',
    height: 21,
    marginBottom: 42,
    opacity: 0.9,
    width: 1
  },
  listCard: {
    marginTop: 34,
    paddingHorizontal: 37,
    paddingTop: 18,
    paddingBottom: 22
  },
  foodsCard: {
    marginTop: 40,
    minHeight: 560,
    paddingHorizontal: 37,
    paddingTop: 18,
    paddingBottom: 22
  },
  cuisineCard: {
    marginTop: 40,
    minHeight: 360,
    paddingHorizontal: 37,
    paddingTop: 18,
    paddingBottom: 22
  },
  cardTitle: {
    color: '#9c9c9c',
    fontSize: 17,
    fontWeight: '900'
  },
  cardSubtitle: {
    borderBottomColor: 'rgba(255,255,255,0.12)',
    borderBottomWidth: 1,
    color: '#9a9a9a',
    fontSize: 14,
    fontWeight: '500',
    lineHeight: 20,
    paddingBottom: 10
  },
  itemList: {
    gap: 0
  },
  row: {
    alignItems: 'center',
    borderBottomColor: 'rgba(255,255,255,0.1)',
    borderBottomWidth: 1,
    flexDirection: 'row',
    minHeight: 52
  },
  rowIcon: {
    alignItems: 'center',
    borderRadius: 999,
    height: 22,
    justifyContent: 'center',
    marginRight: 18,
    width: 22
  },
  rowIconText: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: '900',
    lineHeight: 15
  },
  rowLabel: {
    color: '#f2f2f2',
    fontSize: 17,
    fontWeight: '500'
  },
  dots: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'center',
    marginTop: 14
  },
  dot: {
    backgroundColor: '#6f6f6f',
    borderRadius: 999,
    height: 8,
    width: 8
  },
  dotActive: {
    backgroundColor: '#ffffff'
  },
  retake: {
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: '#4ADE80',
    borderRadius: 999,
    height: 49,
    justifyContent: 'center',
    marginTop: 28,
    width: 174
  },
  retakeText: {
    color: '#031009',
    fontSize: 16,
    fontWeight: '900'
  },
  share: {
    alignItems: 'center',
    alignSelf: 'center',
    borderColor: '#4ADE80',
    borderRadius: 999,
    borderWidth: 3,
    height: 49,
    justifyContent: 'center',
    marginTop: 10,
    width: 174
  },
  shareText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '900'
  }
});
