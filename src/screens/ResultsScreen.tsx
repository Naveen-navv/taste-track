import { useState } from 'react';
import {
  Dimensions,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View
} from 'react-native';
import { GlassPanel } from '../components/GlassPanel';
import type { TasteChoice } from '../types';
import { summarizeTaste } from '../utils/profile';

type Props = {
  choices: TasteChoice[];
  onRestart: () => void;
};

type Page = {
  title: string;
  subtitle: string;
  rows: Array<{ icon: string; label: string; color: string }>;
  minHeight: number;
};

const screenWidth = Dimensions.get('window').width;
const pageWidth = screenWidth;
const goalItems = ['Active', 'Gym-Goer', 'Walks a lot', 'PCOS & GI Diet'];
const favoriteCuisines = ['Italian', 'Indian', 'Mexican', 'Lebanese'];

export function ResultsScreen({ choices, onRestart }: Props) {
  const summary = summarizeTaste(choices);
  const lovedFoods = summary.liked.length ? summary.liked.slice(0, 9).map(({ food }) => food.name) : ['Spinach', 'Kale', 'Avocado', 'Quinoa'];
  const hatedFoods = summary.disliked.length ? summary.disliked.slice(0, 9).map(({ food }) => food.name) : ['Spinach', 'Kale', 'Avocado', 'Quinoa'];
  const topCuisine = summary.topTags.includes('italian') ? 'Italian Food' : 'Italian Food';

  const pages: Page[] = [
    {
      title: '💪 Lifestyle & Goals',
      subtitle: "We'll use this to tailor our advice & meal plan",
      rows: goalItems.map((label) => ({ icon: '✓', label, color: '#4ADE80' })),
      minHeight: 294
    },
    {
      title: '❤ Foods You Love',
      subtitle: "We'll Recommend These",
      rows: lovedFoods.map((label) => ({ icon: '♥', label, color: '#1DA1FF' })),
      minHeight: 560
    },
    {
      title: '🧚‍♂️ Foods You Hate',
      subtitle: 'These will never be on the menu',
      rows: hatedFoods.map((label) => ({ icon: '✓', label, color: '#1DA1FF' })),
      minHeight: 560
    },
    {
      title: '👨‍🍳 Your Favorite Cuisines',
      subtitle: 'Flavors you love, all in one place',
      rows: favoriteCuisines.map((label) => ({ icon: '✓', label, color: '#1DA1FF' })),
      minHeight: 360
    }
  ];

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>Your Taste Profile</Text>
      <Text style={styles.subtitle}>Tailored to your unique needs. We'll use this for recommendations and meals plans</Text>

      <Text style={styles.sectionLabel}>Key Highlights:</Text>
      <GlassPanel style={styles.highlightCard} intensity={32}>
        <View style={styles.highlightRow}>
          <Highlight icon="🥩" label={summary.strongestCategory === 'vegetable' ? 'Plant-Forward' : 'Carnivore'} />
          <View style={styles.verticalDivider} />
          <Highlight icon="🇮🇹" label={topCuisine} />
          <View style={styles.verticalDivider} />
          <Highlight icon="🍇" label="Fruit-Lover" />
        </View>
      </GlassPanel>

      <ResultPager pages={pages} />

      <Pressable accessibilityRole="button" onPress={onRestart} style={styles.retake}>
        <Text style={styles.retakeText}>Retake Quizz</Text>
      </Pressable>
      <Pressable accessibilityRole="button" style={styles.share}>
        <Text style={styles.shareText}>Share</Text>
      </Pressable>
    </ScrollView>
  );
}

function ResultPager({ pages }: { pages: Page[] }) {
  const [active, setActive] = useState(0);

  const onScrollEnd = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const nextPage = Math.round(event.nativeEvent.contentOffset.x / pageWidth);
    setActive(Math.max(0, Math.min(pages.length - 1, nextPage)));
  };

  return (
    <View style={styles.pagerWrap}>
      <ScrollView
        horizontal
        pagingEnabled
        decelerationRate="fast"
        onMomentumScrollEnd={onScrollEnd}
        showsHorizontalScrollIndicator={false}
        snapToInterval={pageWidth}
        snapToAlignment="start"
      >
        {pages.map((page) => (
          <View key={page.title} style={styles.pageSlot}>
            <GlassPanel style={[styles.detailCard, { minHeight: page.minHeight }]} intensity={32}>
              <Text style={styles.cardTitle}>{page.title}</Text>
              <Text style={styles.cardSubtitle}>{page.subtitle}</Text>
              <View style={styles.itemList}>
                {page.rows.map((row, index) => (
                  <ResultRow key={`${page.title}-${row.label}-${index}`} {...row} />
                ))}
              </View>
              <PagerDots active={active} count={pages.length} />
            </GlassPanel>
          </View>
        ))}
      </ScrollView>
    </View>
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
  scroll: {
    backgroundColor: '#000000'
  },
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
    backgroundColor: 'rgba(40,40,40,0.48)',
    borderColor: 'rgba(255,255,255,0.14)',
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
    opacity: 0.78,
    width: 1
  },
  pagerWrap: {
    marginLeft: -20,
    marginRight: -20,
    marginTop: 34
  },
  pageSlot: {
    paddingHorizontal: 20,
    width: pageWidth
  },
  detailCard: {
    backgroundColor: 'rgba(48,48,48,0.52)',
    borderColor: 'rgba(255,255,255,0.13)',
    paddingHorizontal: 37,
    paddingTop: 18,
    paddingBottom: 22
  },
  cardTitle: {
    color: '#ababab',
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
    marginTop: 18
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
