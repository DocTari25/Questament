import {
  BADGE_DEFINITIONS,
  BIBLE_STORIES,
  INITIAL_PERSISTED_STATE,
  MEMORY_VERSES,
} from '../data/scriptureData';
import {
  ActivityLogEntry,
  AgeGroupId,
  AppPersistedState,
  BadgeDefinition,
  ChildProfile,
  GuidedTopic,
  MemoryVerse,
  QuestPathStep,
  TopicCategory,
  TranslationCode,
} from '../types/quest';

export const STORAGE_KEY = 'questament_state_v4';

export function getTodayDateString(now: Date = new Date()): string {
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

function parseDateDays(dateStr: string): number | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return null;
  const [y, m, d] = dateStr.split('-').map(Number);
  return Math.floor(Date.UTC(y, m - 1, d) / 86400000);
}

export function applyDailyStreak(
  profile: ChildProfile,
  todayStr: string = getTodayDateString()
): { streakDays: number; longestStreak: number; lastActiveDate: string; streakIncreased: boolean } {
  const prevDate = profile.lastActiveDate || '';
  const currentStreak = profile.streakDays ?? 0;
  const currentLongest = profile.longestStreak ?? 0;

  if (prevDate === todayStr) {
    const safeStreak = Math.max(1, currentStreak);
    return {
      streakDays: safeStreak,
      longestStreak: Math.max(currentLongest, safeStreak),
      lastActiveDate: todayStr,
      streakIncreased: false,
    };
  }

  const prevDays = parseDateDays(prevDate);
  const todayDays = parseDateDays(todayStr);

  let nextStreak = 1;
  if (prevDays !== null && todayDays !== null && todayDays - prevDays === 1) {
    nextStreak = currentStreak + 1;
  }

  return {
    streakDays: nextStreak,
    longestStreak: Math.max(currentLongest, nextStreak),
    lastActiveDate: todayStr,
    streakIncreased: true,
  };
}

export function getEffectiveStreak(
  profile: ChildProfile,
  todayStr: string = getTodayDateString()
): number {
  const streak = profile.streakDays ?? 0;
  if (streak <= 0 || !profile.lastActiveDate) return 0;
  const prevDays = parseDateDays(profile.lastActiveDate);
  const todayDays = parseDateDays(todayStr);
  if (prevDays === null || todayDays === null) return streak;
  const diff = todayDays - prevDays;
  return diff <= 1 ? streak : 0;
}

export function hasCompletedToday(
  profile: ChildProfile,
  todayStr: string = getTodayDateString()
): boolean {
  return profile.lastActiveDate === todayStr;
}

export function ageToAgeGroup(
  age: number,
  adultLevel: 'adult-beginner' | 'adult-intermediate' | 'adult-advanced' = 'adult-beginner'
): AgeGroupId {
  if (age <= 4) return 'littles';
  if (age <= 7) return 'explorers';
  if (age <= 10) return 'builders';
  if (age <= 12) return 'scholars';
  if (age <= 17) return 'teens';
  return adultLevel;
}

function getStorySubtitleLabel(ageGroup: AgeGroupId): string {
  switch (ageGroup) {
    case 'littles':
      return 'Picture Story';
    case 'explorers':
      return 'Story & Discovery';
    case 'builders':
      return 'Chapter Quest';
    case 'scholars':
      return 'Textual Study';
    case 'teens':
      return 'Discipleship Study';
    case 'adult-beginner':
      return 'Foundations Study';
    case 'adult-intermediate':
      return 'Covenant Study';
    case 'adult-advanced':
      return 'Exegetical Study';
  }
}

export function buildQuestPathSteps(ageGroup: AgeGroupId): QuestPathStep[] {
  const steps: QuestPathStep[] = [];
  let stepCounter = 1;

  const sortedStories = [...BIBLE_STORIES].sort((a, b) => a.order - b.order);

  for (const story of sortedStories) {
    const section = story.testament === 'Old Testament' ? 'Part 1' : 'Part 2';
    const storyStepId = `step-${stepCounter}`;
    steps.push({
      id: storyStepId,
      stepNumber: stepCounter,
      type: 'story',
      targetId: story.id,
      title: story.title,
      subtitle: `${story.bookReference} · ${getStorySubtitleLabel(ageGroup)}`,
      testament: story.testament,
      section,
      realm: story.realm,
      starsReward: ageGroup === 'littles' ? 15 : 20,
    });
    stepCounter += 1;

    const pairedVerse = MEMORY_VERSES.find((v) => v.storyId === story.id);
    if (pairedVerse) {
      const memStepId = `step-${stepCounter}`;
      steps.push({
        id: memStepId,
        stepNumber: stepCounter,
        type: 'memory',
        targetId: pairedVerse.id,
        title: `Memory: ${pairedVerse.reference}`,
        subtitle: `${pairedVerse.theme} · ${
          ageGroup === 'littles'
            ? 'Word Tap'
            : ageGroup === 'explorers' || ageGroup === 'builders'
              ? 'Scroll Builder'
              : 'Full Verse Mastery'
        }`,
        testament: pairedVerse.testament,
        section,
        realm: story.realm,
        starsReward: ageGroup === 'littles' ? 10 : 15,
      });
      stepCounter += 1;
    }
  }

  return steps;
}

export function getNextRecommendedStep(
  steps: QuestPathStep[],
  completedStepIds: string[],
  preferredStartStepId?: string
): QuestPathStep | null {
  if (steps.length === 0) return null;

  const startIdx = preferredStartStepId
    ? Math.max(
        0,
        steps.findIndex((s) => s.id === preferredStartStepId)
      )
    : 0;

  for (let offset = 0; offset < steps.length; offset++) {
    const step = steps[(startIdx + offset) % steps.length];
    if (!completedStepIds.includes(step.id)) {
      return step;
    }
  }

  return steps[startIdx] ?? steps[0] ?? null;
}

export function setPreferredStartStep(
  profile: ChildProfile,
  stepId: string
): ChildProfile {
  return {
    ...profile,
    preferredStartStepId: stepId || undefined,
  };
}

export function filterGuidedTopics(
  topics: GuidedTopic[],
  query: string,
  category: 'All' | TopicCategory = 'All'
): GuidedTopic[] {
  const normalizedQuery = query.trim().toLowerCase();
  const tokens = normalizedQuery ? normalizedQuery.split(/\s+/).filter(Boolean) : [];

  return topics.filter((topic) => {
    if (category !== 'All' && topic.category !== category) {
      return false;
    }
    if (tokens.length === 0) return true;

    const haystack = [
      topic.title,
      topic.subtitle,
      topic.category,
      topic.anchorVerseRef,
      topic.authorshipContext,
      ...topic.keywords,
      ...topic.scriptureBooks,
    ]
      .join(' ')
      .toLowerCase();

    return tokens.every((token) => haystack.includes(token));
  });
}

export interface MemoryChallenge {
  verseId: string;
  reference: string;
  translation: TranslationCode;
  ageGroup: AgeGroupId;
  mode: 'missing-word' | 'phrase-order';
  fullText: string;
  promptParts?: { before: string; blankWord: string; after: string };
  options?: string[];
  correctChunks?: string[];
  shuffledChunks?: string[];
}

function deterministicShuffle<T>(items: T[], seedStr: string): T[] {
  const arr = [...items];
  let hash = 2166136261;
  for (let i = 0; i < seedStr.length; i++) {
    hash ^= seedStr.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  for (let i = arr.length - 1; i > 0; i--) {
    hash ^= i + 1;
    hash = Math.imul(hash, 16777619);
    const j = Math.abs(hash) % (i + 1);
    const temp = arr[i];
    arr[i] = arr[j];
    arr[j] = temp;
  }
  if (arr.length > 1 && arr.every((val, idx) => val === items[idx])) {
    const first = arr.shift() as T;
    arr.push(first);
  }
  return arr;
}

const FRIENDLY_WORD_DISTRACTORS = [
  'mountain',
  'lantern',
  'river',
  'singing',
  'garden',
  'meadow',
  'harbor',
  'kindness',
  'morning',
  'olive',
];

function splitIntoChunks(text: string, targetChunkCount: number): string[] {
  const words = text.trim().split(/\s+/);
  if (words.length <= targetChunkCount) {
    return words;
  }
  const chunks: string[] = [];
  const baseSize = Math.floor(words.length / targetChunkCount);
  let remainder = words.length % targetChunkCount;
  let index = 0;

  for (let i = 0; i < targetChunkCount; i++) {
    const size = baseSize + (remainder > 0 ? 1 : 0);
    if (remainder > 0) remainder -= 1;
    chunks.push(words.slice(index, index + size).join(' '));
    index += size;
  }
  return chunks.filter(Boolean);
}

export function generateMemoryChallenge(
  verse: MemoryVerse,
  translation: TranslationCode,
  ageGroup: AgeGroupId
): MemoryChallenge {
  const fullText =
    ageGroup === 'littles'
      ? verse.littlesCoreByTranslation[translation]
      : verse.translations[translation];

  if (ageGroup === 'littles') {
    const rawWords = fullText.trim().split(/\s+/);
    let bestIndex = rawWords.length - 1;
    let bestLen = 0;
    rawWords.forEach((w, idx) => {
      const cleaned = w.replace(/[^a-zA-Z’']/g, '');
      if (cleaned.length > bestLen) {
        bestLen = cleaned.length;
        bestIndex = idx;
      }
    });

    const targetRaw = rawWords[bestIndex];
    const cleanTarget = targetRaw.replace(/[.,!?;:—]+$/g, '');
    const trailingPunct = targetRaw.slice(cleanTarget.length);
    const before = rawWords.slice(0, bestIndex).join(' ');
    const after = (trailingPunct + ' ' + rawWords.slice(bestIndex + 1).join(' ')).trim();

    const distractors = FRIENDLY_WORD_DISTRACTORS.filter(
      (d) => d.toLowerCase() !== cleanTarget.toLowerCase()
    ).slice(0, 2);

    const options = deterministicShuffle(
      [cleanTarget, ...distractors],
      `${verse.id}-${translation}-${ageGroup}`
    );

    return {
      verseId: verse.id,
      reference: verse.reference,
      translation,
      ageGroup,
      mode: 'missing-word',
      fullText,
      promptParts: {
        before,
        blankWord: cleanTarget,
        after,
      },
      options,
    };
  }

  const chunkCount =
    ageGroup === 'explorers' || ageGroup === 'adult-beginner'
      ? 4
      : ageGroup === 'builders' || ageGroup === 'adult-intermediate'
        ? 5
        : 7;

  const correctChunks = splitIntoChunks(fullText, chunkCount);
  const shuffledChunks = deterministicShuffle(
    correctChunks,
    `${verse.id}-${translation}-${ageGroup}`
  );

  return {
    verseId: verse.id,
    reference: verse.reference,
    translation,
    ageGroup,
    mode: 'phrase-order',
    fullText,
    correctChunks,
    shuffledChunks,
  };
}

export function gradeMemoryChallenge(
  challenge: MemoryChallenge,
  userAnswer: string | string[]
): { correct: boolean; message: string } {
  if (challenge.mode === 'missing-word' && challenge.promptParts) {
    const chosen = typeof userAnswer === 'string' ? userAnswer : userAnswer[0] ?? '';
    const isCorrect =
      chosen.trim().toLowerCase() === challenge.promptParts.blankWord.trim().toLowerCase();
    return isCorrect
      ? {
          correct: true,
          message: `Wonderful! "${challenge.promptParts.blankWord}" completes ${challenge.reference} (${challenge.translation}).`,
        }
      : {
          correct: false,
          message: `Almost! Try listening to the verse again and pick the word that fits ${challenge.reference}.`,
        };
  }

  const submitted = Array.isArray(userAnswer) ? userAnswer : [userAnswer];
  const expected = challenge.correctChunks ?? [];
  const isCorrect =
    submitted.length === expected.length &&
    submitted.every((chunk, idx) => chunk === expected[idx]);

  return isCorrect
    ? {
        correct: true,
        message: `Well done! You assembled ${challenge.reference} (${challenge.translation}) accurately!`,
      }
    : {
        correct: false,
        message: `Not quite in order yet—check the beginning phrase and try arranging the scroll pieces again.`,
      };
}

export function evaluateEarnedBadges(profile: ChildProfile): {
  earnedBadgeIds: string[];
  newlyUnlocked: BadgeDefinition[];
} {
  const earnedSet = new Set(profile.earnedBadgeIds);
  const newlyUnlocked: BadgeDefinition[] = [];

  const checkAndAdd = (badgeId: string, condition: boolean) => {
    if (condition && !earnedSet.has(badgeId)) {
      earnedSet.add(badgeId);
      const def = BADGE_DEFINITIONS.find((b) => b.id === badgeId);
      if (def) newlyUnlocked.push(def);
    }
  };

  checkAndAdd('badge-first-step', profile.completedStoryIds.length >= 1);
  checkAndAdd(
    'badge-promise-keeper',
    profile.completedStoryIds.includes('creation-garden') &&
      profile.completedStoryIds.includes('noahs-ark')
  );
  checkAndAdd('badge-scripture-seed', profile.masteredVerseIds.length >= 1);
  checkAndAdd(
    'badge-shepherd-friend',
    profile.completedStoryIds.includes('david-shepherd') &&
      profile.completedStoryIds.includes('good-shepherd')
  );
  checkAndAdd('badge-memory-star', profile.masteredVerseIds.length >= 3);
  checkAndAdd('badge-word-explorer', profile.translationsExplored.length >= 3);
  checkAndAdd(
    'badge-grace-shield',
    profile.completedStoryIds.includes('good-samaritan') &&
      profile.completedStoryIds.includes('saved-by-grace')
  );
  checkAndAdd('badge-streak-flame', (profile.streakDays ?? 0) >= 3);
  checkAndAdd(
    'badge-quest-crown',
    profile.completedStoryIds.length >= BIBLE_STORIES.length
  );

  return {
    earnedBadgeIds: Array.from(earnedSet),
    newlyUnlocked,
  };
}

export function recordTranslationExplored(
  profile: ChildProfile,
  translation: TranslationCode
): ChildProfile {
  if (profile.translationsExplored.includes(translation)) {
    return profile;
  }
  const updated: ChildProfile = {
    ...profile,
    translationsExplored: [...profile.translationsExplored, translation],
  };
  const { earnedBadgeIds } = evaluateEarnedBadges(updated);
  return { ...updated, earnedBadgeIds };
}

export function recordStoryCompletion(
  profile: ChildProfile,
  storyId: string,
  translation: TranslationCode,
  todayStr: string = getTodayDateString()
): {
  updatedProfile: ChildProfile;
  newlyUnlocked: BadgeDefinition[];
  starsAdded: number;
  streakIncreased: boolean;
} {
  const steps = buildQuestPathSteps(profile.ageGroup);
  const matchingStep = steps.find((s) => s.type === 'story' && s.targetId === storyId);
  const story = BIBLE_STORIES.find((s) => s.id === storyId);

  const alreadyCompleted = profile.completedStoryIds.includes(storyId);
  const starsAdded = alreadyCompleted ? 5 : matchingStep?.starsReward ?? 15;

  const completedStoryIds = alreadyCompleted
    ? profile.completedStoryIds
    : [...profile.completedStoryIds, storyId];

  const completedStepIds =
    matchingStep && !profile.completedStepIds.includes(matchingStep.id)
      ? [...profile.completedStepIds, matchingStep.id]
      : profile.completedStepIds;

  const translationsExplored = profile.translationsExplored.includes(translation)
    ? profile.translationsExplored
    : [...profile.translationsExplored, translation];

  const streakUpdate = applyDailyStreak(profile, todayStr);

  const newEntry: ActivityLogEntry = {
    id: `log-${Date.now()}-${storyId}`,
    timestamp: 'Just now',
    type: 'story',
    title: story?.title ?? storyId,
    detail: `Completed story in ${translation}`,
    starsEarned: starsAdded,
  };

  const draft: ChildProfile = {
    ...profile,
    completedStoryIds,
    completedStepIds,
    translationsExplored,
    stars: profile.stars + starsAdded,
    minutesLearned: profile.minutesLearned + (story?.estimatedMinutes ?? 4),
    streakDays: streakUpdate.streakDays,
    longestStreak: streakUpdate.longestStreak,
    lastActiveDate: streakUpdate.lastActiveDate,
    activityLog: [newEntry, ...profile.activityLog].slice(0, 20),
  };

  const { earnedBadgeIds, newlyUnlocked } = evaluateEarnedBadges(draft);
  const badgeEntries: ActivityLogEntry[] = newlyUnlocked.map((b, i) => ({
    id: `log-badge-${Date.now()}-${i}`,
    timestamp: 'Just now',
    type: 'badge',
    title: `${b.title} Badge`,
    detail: b.requirementText,
    starsEarned: 5,
  }));

  return {
    updatedProfile: {
      ...draft,
      earnedBadgeIds,
      stars: draft.stars + newlyUnlocked.length * 5,
      activityLog: [...badgeEntries, ...draft.activityLog].slice(0, 20),
    },
    newlyUnlocked,
    starsAdded: starsAdded + newlyUnlocked.length * 5,
    streakIncreased: streakUpdate.streakIncreased,
  };
}

export function recordMemoryMastery(
  profile: ChildProfile,
  verseId: string,
  translation: TranslationCode,
  todayStr: string = getTodayDateString()
): {
  updatedProfile: ChildProfile;
  newlyUnlocked: BadgeDefinition[];
  starsAdded: number;
  streakIncreased: boolean;
} {
  const steps = buildQuestPathSteps(profile.ageGroup);
  const matchingStep = steps.find((s) => s.type === 'memory' && s.targetId === verseId);
  const verse = MEMORY_VERSES.find((v) => v.id === verseId);

  const alreadyMastered = profile.masteredVerseIds.includes(verseId);
  const starsAdded = alreadyMastered ? 5 : matchingStep?.starsReward ?? 15;

  const masteredVerseIds = alreadyMastered
    ? profile.masteredVerseIds
    : [...profile.masteredVerseIds, verseId];

  const completedStepIds =
    matchingStep && !profile.completedStepIds.includes(matchingStep.id)
      ? [...profile.completedStepIds, matchingStep.id]
      : profile.completedStepIds;

  const translationsExplored = profile.translationsExplored.includes(translation)
    ? profile.translationsExplored
    : [...profile.translationsExplored, translation];

  const streakUpdate = applyDailyStreak(profile, todayStr);

  const newEntry: ActivityLogEntry = {
    id: `log-${Date.now()}-${verseId}`,
    timestamp: 'Just now',
    type: 'memory',
    title: `${verse?.reference ?? verseId} (${translation})`,
    detail: 'Completed scripture memory challenge',
    starsEarned: starsAdded,
  };

  const draft: ChildProfile = {
    ...profile,
    masteredVerseIds,
    completedStepIds,
    translationsExplored,
    stars: profile.stars + starsAdded,
    minutesLearned: profile.minutesLearned + 3,
    streakDays: streakUpdate.streakDays,
    longestStreak: streakUpdate.longestStreak,
    lastActiveDate: streakUpdate.lastActiveDate,
    activityLog: [newEntry, ...profile.activityLog].slice(0, 20),
  };

  const { earnedBadgeIds, newlyUnlocked } = evaluateEarnedBadges(draft);
  const badgeEntries: ActivityLogEntry[] = newlyUnlocked.map((b, i) => ({
    id: `log-badge-${Date.now()}-${i}`,
    timestamp: 'Just now',
    type: 'badge',
    title: `${b.title} Badge`,
    detail: b.requirementText,
    starsEarned: 5,
  }));

  return {
    updatedProfile: {
      ...draft,
      earnedBadgeIds,
      stars: draft.stars + newlyUnlocked.length * 5,
      activityLog: [...badgeEntries, ...draft.activityLog].slice(0, 20),
    },
    newlyUnlocked,
    starsAdded: starsAdded + newlyUnlocked.length * 5,
    streakIncreased: streakUpdate.streakIncreased,
  };
}

export interface ParentSummary {
  totalStories: number;
  completedStories: number;
  totalVerses: number;
  masteredVerses: number;
  oldTestamentStoriesDone: number;
  oldTestamentStoriesTotal: number;
  newTestamentStoriesDone: number;
  newTestamentStoriesTotal: number;
  overallCompletionPct: number;
  badgesEarned: number;
  badgesTotal: number;
  effectiveStreak: number;
  longestStreak: number;
  completedToday: boolean;
}

export function computeParentSummary(
  profile: ChildProfile,
  todayStr: string = getTodayDateString()
): ParentSummary {
  const otStories = BIBLE_STORIES.filter((s) => s.testament === 'Old Testament');
  const ntStories = BIBLE_STORIES.filter((s) => s.testament === 'New Testament');

  const otDone = otStories.filter((s) => profile.completedStoryIds.includes(s.id)).length;
  const ntDone = ntStories.filter((s) => profile.completedStoryIds.includes(s.id)).length;

  const totalUnits = BIBLE_STORIES.length + MEMORY_VERSES.length;
  const doneUnits = profile.completedStoryIds.length + profile.masteredVerseIds.length;
  const overallCompletionPct = Math.round((doneUnits / totalUnits) * 100);

  return {
    totalStories: BIBLE_STORIES.length,
    completedStories: profile.completedStoryIds.length,
    totalVerses: MEMORY_VERSES.length,
    masteredVerses: profile.masteredVerseIds.length,
    oldTestamentStoriesDone: otDone,
    oldTestamentStoriesTotal: otStories.length,
    newTestamentStoriesDone: ntDone,
    newTestamentStoriesTotal: ntStories.length,
    overallCompletionPct,
    badgesEarned: profile.earnedBadgeIds.length,
    badgesTotal: BADGE_DEFINITIONS.length,
    effectiveStreak: getEffectiveStreak(profile, todayStr),
    longestStreak: Math.max(profile.longestStreak ?? 0, profile.streakDays ?? 0),
    completedToday: hasCompletedToday(profile, todayStr),
  };
}

export function recordTopicCompletion(
  profile: ChildProfile,
  topicId: string,
  topicTitle: string,
  todayStr: string = getTodayDateString()
): {
  updatedProfile: ChildProfile;
  newlyUnlocked: BadgeDefinition[];
  starsAdded: number;
  streakIncreased: boolean;
} {
  const existingTopics = profile.completedTopicIds ?? [];
  const alreadyCompleted = existingTopics.includes(topicId);
  const starsAdded = alreadyCompleted ? 5 : 20;
  const completedTopicIds = alreadyCompleted ? existingTopics : [...existingTopics, topicId];

  const streakUpdate = applyDailyStreak(profile, todayStr);

  const newEntry: ActivityLogEntry = {
    id: `log-topic-${Date.now()}-${topicId}`,
    timestamp: 'Just now',
    type: 'topic',
    title: topicTitle,
    detail: 'Completed guided topic lesson',
    starsEarned: starsAdded,
  };

  const draft: ChildProfile = {
    ...profile,
    completedTopicIds,
    stars: profile.stars + starsAdded,
    minutesLearned: profile.minutesLearned + 7,
    streakDays: streakUpdate.streakDays,
    longestStreak: streakUpdate.longestStreak,
    lastActiveDate: streakUpdate.lastActiveDate,
    activityLog: [newEntry, ...profile.activityLog].slice(0, 20),
  };

  const { earnedBadgeIds, newlyUnlocked } = evaluateEarnedBadges(draft);
  const badgeEntries: ActivityLogEntry[] = newlyUnlocked.map((b, i) => ({
    id: `log-badge-${Date.now()}-${i}`,
    timestamp: 'Just now',
    type: 'badge',
    title: `${b.title} Badge`,
    detail: b.requirementText,
    starsEarned: 5,
  }));

  return {
    updatedProfile: {
      ...draft,
      earnedBadgeIds,
      stars: draft.stars + newlyUnlocked.length * 5,
      activityLog: [...badgeEntries, ...draft.activityLog].slice(0, 20),
    },
    newlyUnlocked,
    starsAdded: starsAdded + newlyUnlocked.length * 5,
    streakIncreased: streakUpdate.streakIncreased,
  };
}

export function saveReflectionThread(
  profile: ChildProfile,
  contextKey: string,
  turns: import('../types/quest').ReflectionTurn[]
): ChildProfile {
  return {
    ...profile,
    reflectionThreads: {
      ...(profile.reflectionThreads ?? {}),
      [contextKey]: turns.slice(-20),
    },
  };
}

function hydrateProfile(raw: ChildProfile): ChildProfile {
  return {
    ...raw,
    streakDays: raw.streakDays ?? 0,
    longestStreak: raw.longestStreak ?? 0,
    lastActiveDate: raw.lastActiveDate ?? '',
    completedTopicIds: raw.completedTopicIds ?? [],
    preferredStartStepId: raw.preferredStartStepId,
    reflectionThreads: raw.reflectionThreads ?? {},
  };
}

export function loadPersistedState(): AppPersistedState {
  if (typeof window === 'undefined' || !window.localStorage) {
    return INITIAL_PERSISTED_STATE;
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_PERSISTED_STATE;
    const parsed = JSON.parse(raw) as Partial<AppPersistedState>;
    if (!parsed || !Array.isArray(parsed.children)) {
      return INITIAL_PERSISTED_STATE;
    }
    const hydratedChildren = parsed.children.map(hydrateProfile);
    const activeChildId =
      parsed.activeChildId && hydratedChildren.some((c) => c.id === parsed.activeChildId)
        ? parsed.activeChildId
        : hydratedChildren[0]?.id ?? '';

    return {
      activeChildId,
      parentLockEnabled: Boolean(parsed.parentLockEnabled),
      hasSeenTutorial: Boolean(parsed.hasSeenTutorial),
      children: hydratedChildren,
    };
  } catch {
    return INITIAL_PERSISTED_STATE;
  }
}

export function savePersistedState(state: AppPersistedState): void {
  if (typeof window === 'undefined' || !window.localStorage) {
    return;
  }
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors gracefully
  }
}
