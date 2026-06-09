import { Ionicons } from '@expo/vector-icons';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { GlassPanel } from '../components/GlassPanel';
import type { TasteChoice } from '../types';
import { summarizeTaste } from '../utils/profile';

type Props = {
  choices: TasteChoice[];
  onRestart: () => void;
};

export function ResultsScreen({ choices, onRestart }: Props) {
  const summary = summarizeTaste(choices);
  const completed = choices.length > 0;

  return (
    <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.kicker}>Taste Profile</Text>
      <Text style={styles.title}>{completed ? summary.headline : 'No swipes yet'}</Text>
      <Text style={styles.subtitle}>
        {completed
          ? `You liked ${summary.liked.length} and skipped ${summary.disliked.length}.`
          : 'Start swiping foods to generate your profile.'}
      </Text>

      <GlassPanel style={styles.scorePanel}>
        <View style={styles.scoreItem}>
          <Ionicons name="heart" size={24} color="#76F2A5" />
          <Text style={styles.scoreValue}>{summary.liked.length}</Text>
          <Text style={styles.scoreLabel}>Liked</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.scoreItem}>
          <Ionicons name="close-circle" size={25} color="#ff8b8b" />
          <Text style={styles.scoreValue}>{summary.disliked.length}</Text>
          <Text style={styles.scoreLabel}>Disliked</Text>
        </View>
      </GlassPanel>

      <GlassPanel style={styles.insightPanel}>
        <Text style={styles.panelTitle}>Flavor signals</Text>
        <Text style={styles.insightText}>
          {summary.topTags.length
            ? `Your strongest signals are ${summary.topTags.join(', ')} with a ${summary.strongestCategory} lean.`
            : 'Swipe through the deck to unlock food signals.'}
        </Text>
        <View style={styles.tags}>
          {(summary.topTags.length ? summary.topTags : ['protein', 'healthy', 'comfort']).map((tag) => (
            <Text key={tag} style={styles.tag}>#{tag}</Text>
          ))}
        </View>
      </GlassPanel>

      <Text style={styles.sectionTitle}>Liked foods</Text>
      <ChoiceStrip choices={summary.liked} emptyLabel="No liked foods yet" />

      <Text style={styles.sectionTitle}>Disliked foods</Text>
      <ChoiceStrip choices={summary.disliked} emptyLabel="No disliked foods yet" />

      <Pressable accessibilityRole="button" onPress={onRestart} style={styles.restart}>
        <Ionicons name="refresh" size={20} color="#06130f" />
        <Text style={styles.restartText}>Restart Profile</Text>
      </Pressable>
    </ScrollView>
  );
}

function ChoiceStrip({ choices, emptyLabel }: { choices: TasteChoice[]; emptyLabel: string }) {
  if (!choices.length) {
    return (
      <GlassPanel style={styles.empty}>
        <Text style={styles.emptyText}>{emptyLabel}</Text>
      </GlassPanel>
    );
  }

  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.choiceRow}>
      {choices.map(({ food }) => (
        <GlassPanel key={food.id} style={styles.choiceCard}>
          <Image source={{ uri: food.image }} style={styles.choiceImage} />
          <Text style={styles.choiceName} numberOfLines={2}>{food.name}</Text>
        </GlassPanel>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 124
  },
  kicker: {
    color: '#76F2A5',
    fontSize: 13,
    fontWeight: '900'
  },
  title: {
    color: '#ffffff',
    fontSize: 34,
    fontWeight: '900',
    letterSpacing: 0,
    marginTop: 8
  },
  subtitle: {
    color: '#c8d7d0',
    fontSize: 16,
    fontWeight: '600',
    lineHeight: 23,
    marginTop: 8
  },
  scorePanel: {
    flexDirection: 'row',
    marginTop: 22,
    padding: 20
  },
  scoreItem: {
    alignItems: 'center',
    flex: 1,
    gap: 6
  },
  scoreValue: {
    color: '#ffffff',
    fontSize: 30,
    fontWeight: '900'
  },
  scoreLabel: {
    color: '#a8bab1',
    fontSize: 12,
    fontWeight: '800'
  },
  divider: {
    backgroundColor: 'rgba(255,255,255,0.14)',
    width: 1
  },
  insightPanel: {
    marginTop: 16,
    padding: 20
  },
  panelTitle: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '900'
  },
  insightText: {
    color: '#cfddd6',
    fontSize: 15,
    lineHeight: 22,
    marginTop: 8
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 14
  },
  tag: {
    backgroundColor: 'rgba(118,242,165,0.14)',
    borderRadius: 999,
    color: '#dfffe9',
    fontSize: 12,
    fontWeight: '800',
    paddingHorizontal: 10,
    paddingVertical: 6
  },
  sectionTitle: {
    color: '#ffffff',
    fontSize: 19,
    fontWeight: '900',
    marginBottom: 10,
    marginTop: 22
  },
  choiceRow: {
    gap: 12,
    paddingRight: 20
  },
  choiceCard: {
    padding: 10,
    width: 122
  },
  choiceImage: {
    borderRadius: 12,
    height: 82,
    width: '100%'
  },
  choiceName: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: '800',
    lineHeight: 17,
    marginTop: 8
  },
  empty: {
    padding: 18
  },
  emptyText: {
    color: '#adbbb4',
    fontSize: 14,
    fontWeight: '700'
  },
  restart: {
    alignItems: 'center',
    backgroundColor: '#76F2A5',
    borderRadius: 16,
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'center',
    marginTop: 24,
    minHeight: 54
  },
  restartText: {
    color: '#06130f',
    fontSize: 15,
    fontWeight: '900'
  }
});
