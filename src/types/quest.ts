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

export type MainTab = 'path' | 'topics' | 'studies' | 'memory' | 'badges' | 'parents';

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
  type: 'story' | 'memory' | 'badge' | 'topic';
  title: string;
  detail: string;
  starsEarned: number;
}

export type DeepStudyAgeKey = 'teens' | 'adult-beginner' | 'adult-intermediate' | 'adult-advanced';

export type StudyVisualKind =
  | 'map-ane'
  | 'map-galilee'
  | 'diagram-sanctuary'
  | 'diagram-covenant-timeline'
  | 'diagram-literary-structure';

export interface MapCallout {
  label: string;
  detail: string;
  xPercent: number;
  yPercent: number;
}

export interface KeyTermNote {
  term: string;
  language: 'Hebrew' | 'Greek' | 'Aramaic';
  transliteration: string;
  meaning: string;
}

export interface ScholarlySource {
  citation: string;
  sourceType: 'Academic Commentary' | 'Peer-Reviewed Journal' | 'Contemporary Scholarship';
  keyInsight: string;
}

export type ReflectionHeadingQuestion =
  | 'What do you Think?'
  | 'What do you Believe?'
  | 'How would you Feel?';

export interface OpenEndedPrompt {
  headingQuestion: ReflectionHeadingQuestion;
  promptText: string;
  scholarlyFocus: string;
  shortPrompt?: string;
  longPrompt?: string;
}

export interface ReflectionTurn {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  format?: 'standard' | 'short' | 'long';
  inputMethod?: 'keyboard' | 'voice';
  timestamp: string;
}

export interface RabbitTrailStop {
  id: string;
  chosenPrompt: string;
  title: string;
  paragraphs: string[];
  scriptureLinks: string[];
  invitationQuestion: string;
  nextBranches: string[];
}

export interface DeepDiveContext {
  storyId: string;
  /** Expanded multi-paragraph readings appended per age tier for Teens & Adults */
  expandedReadingByAge: Record<DeepStudyAgeKey, string[]>;
  historicalTimes: {
    era: string;
    paragraphs: string[];
  };
  authorshipAndGenre: {
    attribution: string;
    genre: string;
    audience: string;
    paragraphs: string[];
  };
  geographicalSetting: {
    region: string;
    summary: string;
    visualKind: StudyVisualKind;
    mapCallouts?: MapCallout[];
  };
  keyTerms: KeyTermNote[];
  crossReferences: { reference: string; connection: string }[];
  secondaryDiagramKind: 'diagram-covenant-timeline' | 'diagram-literary-structure';
  secondaryDiagramNote: string;
  scholarlySources: ScholarlySource[];
  openEndedPrompt: OpenEndedPrompt;
  rabbitTrailStarters: string[];
}

export type TopicCategory =
  | 'Theology & Doctrine'
  | 'Life & Discipleship'
  | 'Biblical History & Context'
  | 'Scripture & Hermeneutics';

export interface TopicLessonStage {
  title: string;
  focusLabel: string;
  paragraphsByAge: Record<DeepStudyAgeKey, string[]>;
  diveDeeperNote: string;
}

export interface GuidedTopic {
  id: string;
  title: string;
  category: TopicCategory;
  subtitle: string;
  estimatedMinutes: number;
  keywords: string[];
  scriptureBooks: string[];
  anchorVerseRef: string;
  anchorText: TranslationRecord;
  visualKind: StudyVisualKind;
  visualCaption: string;
  mapCallouts?: MapCallout[];
  authorshipContext: string;
  stages: TopicLessonStage[];
  keyTerms: KeyTermNote[];
  checkQuestion: StoryQuizQuestion;
  relatedStoryIds: string[];
  scholarlySources: ScholarlySource[];
  openEndedPrompt: OpenEndedPrompt;
  rabbitTrailStarters: string[];
}

export interface ChildProfile {
  id: string;
  name: string;
  age: number;
  ageGroup: AgeGroupId;
  preferredTranslation: TranslationCode;
  avatarColor: string;
  avatarInitial: string;
  preferredStartStepId?: string;
  completedStepIds: string[];
  completedStoryIds: string[];
  masteredVerseIds: string[];
  completedTopicIds?: string[];
  translationsExplored: TranslationCode[];
  earnedBadgeIds: string[];
  stars: number;
  minutesLearned: number;
  streakDays: number;
  longestStreak: number;
  lastActiveDate: string; // YYYY-MM-DD
  activityLog: ActivityLogEntry[];
  reflectionThreads?: Record<string, ReflectionTurn[]>;
}

export interface AppPersistedState {
  activeChildId: string;
  children: ChildProfile[];
  parentLockEnabled: boolean;
  hasSeenTutorial: boolean;
}
