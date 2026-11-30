export type AgeGroupId =
  | 'littles'
  | 'explorers'
  | 'builders'
  | 'scholars'
  | 'teens'
  | 'adult-beginner'
  | 'adult-intermediate'
  | 'adult-advanced';

export type TranslationCode = 'ESV' | 'NIV' | 'NRSVUe' | 'NASB' | 'MSG';

export type Testament = 'Old Testament' | 'New Testament';

export type MainTab = 'path' | 'stories' | 'memory' | 'badges' | 'parents';

export interface AgeGroupMeta {
  id: AgeGroupId;
  label: string;
  category: 'Ages 3–7' | 'Ages 8–12' | 'Teens' | 'Adults';
  ageRange: string;
  subtitle: string;
  readingLevel: string;
  memoryModeDescription: string;
  defaultTranslation: TranslationCode;
}

export interface TranslationRecord {
  ESV: string;
  NIV: string;
  NRSVUe: string;
  NASB: string;
  MSG: string;
}

export interface StoryDiscoveryHotspot {
  id: string;
  label: string;
  xPercent: number;
  yPercent: number;
  factByAge: Record<AgeGroupId, string>;
}

export interface StoryQuizQuestion {
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface StoryScene {
  title: string;
  textByAge: Record<AgeGroupId, string>;
}

export interface BibleStory {
  id: string;
  order: number;
  title: string;
  realm: string;
  testament: Testament;
  bookReference: string;
  estimatedMinutes: number;
  imageUrl?: string;
  svgTheme?: 'david' | 'daniel' | 'reformation';
  anchorVerseRef: string;
  anchorVerseText: TranslationRecord;
  faithTakeawayByAge: Record<AgeGroupId, string>;
  scenes: StoryScene[];
  discoveries: StoryDiscoveryHotspot[];
  quizByAge: Record<AgeGroupId, StoryQuizQuestion>;
}

export interface MemoryVerse {
  id: string;
  storyId: string;
  reference: string;
  testament: Testament;
  theme: string;
  translations: TranslationRecord;
  /** Short core phrase for Ages 3-4 so pre-readers can succeed meaningfully */
  littlesCoreByTranslation: TranslationRecord;
}

export interface QuestPathStep {
  id: string;
  stepNumber: number;
  type: 'story' | 'memory';
  targetId: string;
  title: string;
  subtitle: string;
  testament: Testament;
  section: 'Part 1' | 'Part 2';
  realm: string;
  starsReward: number;
}

export interface BadgeDefinition {
  id: string;
  title: string;
  description: string;
  category: 'Stories' | 'Scripture' | 'Milestones' | 'Translations';
  iconKey: 'sprout' | 'rainbow' | 'scroll' | 'shepherd' | 'compass' | 'shield' | 'crown' | 'book';
  requirementText: string;
}

export interface ActivityLogEntry {
  id: string;
  timestamp: string;
  type: 'story' | 'memory' | 'badge';
  title: string;
  detail: string;
  starsEarned: number;
}

export interface ChildProfile {
  id: string;
  name: string;
  age: number;
  ageGroup: AgeGroupId;
  preferredTranslation: TranslationCode;
  avatarColor: string;
  avatarInitial: string;
  completedStepIds: string[];
  completedStoryIds: string[];
  masteredVerseIds: string[];
  translationsExplored: TranslationCode[];
  earnedBadgeIds: string[];
  stars: number;
  minutesLearned: number;
  streakDays: number;
  longestStreak: number;
  lastActiveDate: string; // YYYY-MM-DD
  activityLog: ActivityLogEntry[];
}

export interface AppPersistedState {
  activeChildId: string;
  children: ChildProfile[];
  parentLockEnabled: boolean;
  hasSeenTutorial: boolean;
}
