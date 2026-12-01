import { useEffect, useState } from 'react';
import { BadgeBookView } from './components/BadgeBookView';
import { GuidedTopicLessonModal } from './components/GuidedTopicLessonModal';
import { LearningPathView } from './components/LearningPathView';
import { MemoryArenaView } from './components/MemoryArenaView';
import { OfflineIndicator } from './components/OfflineIndicator';
import { ParentCornerView } from './components/ParentCornerView';
import { PWAUpdateBanner } from './components/PWAUpdateBanner';
import { StoriesLibraryView } from './components/StoriesLibraryView';
import { StoryReaderModal } from './components/StoryReaderModal';
import { TopNav } from './components/TopNav';
import { TopicExplorerSection } from './components/TopicExplorerSection';
import { TutorialModal } from './components/TutorialModal';
import { WelcomeScreen } from './components/WelcomeScreen';
import { BIBLE_STORIES, MEMORY_VERSES } from './data/scriptureData';
import {
  AgeGroupId,
  AppPersistedState,
  BibleStory,
  ChildProfile,
  GuidedTopic,
  MainTab,
  QuestPathStep,
  ReflectionTurn,
  TranslationCode,
} from './types/quest';
import {
  loadPersistedState,
  recordMemoryMastery,
  recordStoryCompletion,
  recordTopicCompletion,
  recordTranslationExplored,
  savePersistedState,
  saveReflectionThread,
  setPreferredStartStep,
} from './utils/questLogic';
import { soundEngine } from './utils/soundEngine';

const AVATAR_COLORS = ['#2563EB', '#059669', '#D97706', '#7C3AED', '#0D9488'];

export default function App() {
  const [appState, setAppState] = useState<AppPersistedState>(() => loadPersistedState());
  const [showWelcome, setShowWelcome] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const params = new URLSearchParams(window.location.search);
    return params.get('autostart') !== '1';
  });
  const [activeTab, setActiveTab] = useState<MainTab>('path');
  const [activeStory, setActiveStory] = useState<BibleStory | null>(null);
  const [activeTopic, setActiveTopic] = useState<GuidedTopic | null>(null);
  const [memoryInitialVerseId, setMemoryInitialVerseId] = useState<string | undefined>(undefined);
  const [musicEnabled, setMusicEnabled] = useState(false);
  const [showTutorial, setShowTutorial] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') return false;
    return !loadPersistedState().hasSeenTutorial;
  });

  useEffect(() => {
    savePersistedState(appState);
  }, [appState]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [activeTab]);

  useEffect(() => {
    return () => {
      soundEngine.stopMusic();
    };
  }, []);

  const handleToggleMusic = () => {
    const next = !musicEnabled;
    soundEngine.setMusicPlaying(next);
    setMusicEnabled(next);
  };

  const activeChild =
    appState.children.find((c) => c.id === appState.activeChildId) ?? appState.children[0];

  const updateChildProfile = (updated: ChildProfile) => {
    setAppState((prev) => ({
      ...prev,
      children: prev.children.map((c) => (c.id === updated.id ? updated : c)),
    }));
  };

  const handleSelectChild = (childId: string) => {
    setAppState((prev) => ({
      ...prev,
      activeChildId: childId,
    }));
    setShowWelcome(false);
  };

  const handleAddLearner = (
    name: string,
    age: number,
    ageGroup: AgeGroupId,
    translation: TranslationCode,
    preferredStartStepId?: string
  ) => {
    const newId = `learner-${Date.now()}`;
    const color = AVATAR_COLORS[appState.children.length % AVATAR_COLORS.length];
    const newProfile: ChildProfile = {
      id: newId,
      name,
      age,
      ageGroup,
      preferredTranslation: translation,
      avatarColor: color,
      avatarInitial: name.charAt(0).toUpperCase(),
      preferredStartStepId: preferredStartStepId || 'step-1',
      completedStepIds: [],
      completedStoryIds: [],
      masteredVerseIds: [],
      completedTopicIds: [],
      translationsExplored: [translation],
      earnedBadgeIds: [],
      stars: 0,
      minutesLearned: 0,
      streakDays: 0,
      longestStreak: 0,
      lastActiveDate: '',
      activityLog: [],
      reflectionThreads: {},
    };
    setAppState((prev) => ({
      ...prev,
      activeChildId: newId,
      children: [...prev.children, newProfile],
    }));
    setShowWelcome(false);
  };

  const handleCloseTutorial = (dontShowAgain: boolean) => {
    setShowTutorial(false);
    setAppState((prev) => ({ ...prev, hasSeenTutorial: dontShowAgain }));
  };

  const handleUpdateChildSettings = (
    childId: string,
    updates: { age: number; ageGroup: AgeGroupId; preferredTranslation: TranslationCode }
  ) => {
    setAppState((prev) => ({
      ...prev,
      children: prev.children.map((c) =>
        c.id === childId
          ? {
              ...c,
              age: updates.age,
              ageGroup: updates.ageGroup,
              preferredTranslation: updates.preferredTranslation,
              translationsExplored: c.translationsExplored.includes(
                updates.preferredTranslation
              )
                ? c.translationsExplored
                : [...c.translationsExplored, updates.preferredTranslation],
            }
          : c
      ),
    }));
  };

  const handleLaunchStep = (step: QuestPathStep) => {
    if (step.type === 'story') {
      const story = BIBLE_STORIES.find((s) => s.id === step.targetId);
      if (story) setActiveStory(story);
    } else {
      setMemoryInitialVerseId(step.targetId);
      setActiveTab('memory');
    }
  };

  const handleTranslationUsed = (translation: TranslationCode) => {
    const updated = recordTranslationExplored(activeChild, translation);
    if (updated !== activeChild) {
      updateChildProfile(updated);
    }
  };

  const handleCompleteStory = (storyId: string, translation: TranslationCode) => {
    const result = recordStoryCompletion(activeChild, storyId, translation);
    updateChildProfile(result.updatedProfile);
    return {
      newlyUnlocked: result.newlyUnlocked,
      starsAdded: result.starsAdded,
      streakDays: result.updatedProfile.streakDays,
      streakIncreased: result.streakIncreased,
    };
  };

  const handleMasterVerse = (verseId: string, translation: TranslationCode) => {
    const result = recordMemoryMastery(activeChild, verseId, translation);
    updateChildProfile(result.updatedProfile);
    return {
      newlyUnlocked: result.newlyUnlocked,
      starsAdded: result.starsAdded,
      streakDays: result.updatedProfile.streakDays,
    };
  };

  const handleOpenMemoryForStory = (storyId: string) => {
    const pairedVerse = MEMORY_VERSES.find((v) => v.storyId === storyId);
    setActiveStory(null);
    if (pairedVerse) {
      setMemoryInitialVerseId(pairedVerse.id);
    }
    setActiveTab('memory');
  };

  const handleChangeStartStep = (stepId: string) => {
    updateChildProfile(setPreferredStartStep(activeChild, stepId));
  };

  const handleCompleteTopic = (topicId: string, topicTitle: string) => {
    const result = recordTopicCompletion(activeChild, topicId, topicTitle);
    updateChildProfile(result.updatedProfile);
    return {
      newlyUnlocked: result.newlyUnlocked,
      starsAdded: result.starsAdded,
      streakDays: result.updatedProfile.streakDays,
      streakIncreased: result.streakIncreased,
    };
  };

  const handleOpenRelatedStoryFromTopic = (storyId: string) => {
    const story = BIBLE_STORIES.find((s) => s.id === storyId);
    setActiveTopic(null);
    if (story) {
      setActiveStory(story);
    }
  };

  const handleSaveReflectionTurns = (contextKey: string, turns: ReflectionTurn[]) => {
    if (!activeChild) return;
    updateChildProfile(saveReflectionThread(activeChild, contextKey, turns));
  };

  if (showWelcome || !activeChild) {
    return (
      <>
        <WelcomeScreen
          childrenList={appState.children}
          activeChildId={appState.activeChildId}
          onSelectChild={handleSelectChild}
          onAddLearner={handleAddLearner}
          onOpenTutorial={() => setShowTutorial(true)}
        />
        {showTutorial && (
          <TutorialModal
            child={activeChild}
            initialDontShowAgain={appState.hasSeenTutorial}
            onClose={handleCloseTutorial}
          />
        )}
        <OfflineIndicator />
        <PWAUpdateBanner />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF7F0] text-[#1C1917] flex flex-col">
      <TopNav
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        activeChild={activeChild}
        onOpenProfileSwitcher={() => setShowWelcome(true)}
        onOpenTutorial={() => setShowTutorial(true)}
      />

      <main className="flex-1 pb-12">
        {activeTab === 'path' && (
          <LearningPathView
            child={activeChild}
            musicEnabled={musicEnabled}
            onToggleMusic={handleToggleMusic}
            onLaunchStep={handleLaunchStep}
            onChangeStartStep={handleChangeStartStep}
            onOpenTutorial={() => setShowTutorial(true)}
          />
        )}

        {activeTab === 'topics' && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
            <TopicExplorerSection
              child={activeChild}
              onSelectTopic={(topic) => setActiveTopic(topic)}
            />
          </div>
        )}

        {activeTab === 'studies' && (
          <StoriesLibraryView
            child={activeChild}
            onOpenStory={(story) => setActiveStory(story)}
          />
        )}

        {activeTab === 'memory' && (
          <MemoryArenaView
            child={activeChild}
            initialVerseId={memoryInitialVerseId}
            musicEnabled={musicEnabled}
            onToggleMusic={handleToggleMusic}
            onTranslationUsed={handleTranslationUsed}
            onMasterVerse={handleMasterVerse}
          />
        )}

        {activeTab === 'badges' && <BadgeBookView child={activeChild} />}

        {activeTab === 'parents' && (
          <ParentCornerView
            childrenList={appState.children}
            activeChild={activeChild}
            parentLockEnabled={appState.parentLockEnabled}
            onToggleParentLock={(enabled) =>
              setAppState((prev) => ({ ...prev, parentLockEnabled: enabled }))
            }
            onSelectChild={(childId) =>
              setAppState((prev) => ({ ...prev, activeChildId: childId }))
            }
            onUpdateChildSettings={handleUpdateChildSettings}
            onAddLearner={handleAddLearner}
          />
        )}
      </main>

      <footer className="border-t border-[#E6DFD3] bg-[#FAF7F0] py-6 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs text-stone-500">
          <p>
            Questament · Biblical Literacy for All Ages · Scripture from ESV, NIV, NRSVUe, NASB,
            and MSG
          </p>
          <button
            type="button"
            onClick={() => setShowWelcome(true)}
            className="font-semibold text-stone-700 hover:underline"
          >
            Switch Learner Profile
          </button>
        </div>
      </footer>

      {activeStory && (
        <StoryReaderModal
          story={activeStory}
          child={activeChild}
          musicEnabled={musicEnabled}
          onToggleMusic={handleToggleMusic}
          onClose={() => setActiveStory(null)}
          onTranslationUsed={handleTranslationUsed}
          onCompleteStory={handleCompleteStory}
          onOpenMemoryForStory={handleOpenMemoryForStory}
          onSaveReflectionTurns={handleSaveReflectionTurns}
        />
      )}

      {activeTopic && (
        <GuidedTopicLessonModal
          topic={activeTopic}
          child={activeChild}
          musicEnabled={musicEnabled}
          onToggleMusic={handleToggleMusic}
          onClose={() => setActiveTopic(null)}
          onTranslationUsed={handleTranslationUsed}
          onCompleteTopic={handleCompleteTopic}
          onOpenRelatedStory={handleOpenRelatedStoryFromTopic}
          onSaveReflectionTurns={handleSaveReflectionTurns}
        />
      )}

      {showTutorial && (
        <TutorialModal
          child={activeChild}
          initialDontShowAgain={appState.hasSeenTutorial}
          onClose={handleCloseTutorial}
        />
      )}
      <OfflineIndicator />
      <PWAUpdateBanner />
    </div>
  );
}
