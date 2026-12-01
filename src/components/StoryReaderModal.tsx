import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  Flame,
  MessageSquare,
  Music,
  Pause,
  Play,
  Sparkles,
  Star,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  STORY_DEEP_STUDIES,
  isDeepStudyTier,
  usesRealisticMedia,
} from '../data/deepStudyData';
import { AGE_GROUPS, TRANSLATIONS } from '../data/scriptureData';
import {
  BadgeDefinition,
  BibleStory,
  ChildProfile,
  ReflectionTurn,
  TranslationCode,
} from '../types/quest';
import { soundEngine } from '../utils/soundEngine';
import { AdultReflectionStudio } from './AdultReflectionStudio';
import { DeepDivePanel, DeepDiveTab } from './DeepDivePanel';
import { ExternalStudyResources } from './ExternalStudyResources';
import { StoryArtwork } from './StorySvgArt';

interface StoryReaderModalProps {
  story: BibleStory;
  child: ChildProfile;
  musicEnabled: boolean;
  onToggleMusic: () => void;
  onClose: () => void;
  onTranslationUsed: (translation: TranslationCode) => void;
  onCompleteStory: (
    storyId: string,
    translation: TranslationCode
  ) => {
    newlyUnlocked: BadgeDefinition[];
    starsAdded: number;
    streakDays: number;
    streakIncreased: boolean;
  };
  onOpenMemoryForStory: (storyId: string) => void;
  onSaveReflectionTurns: (contextKey: string, turns: ReflectionTurn[]) => void;
}

export const StoryReaderModal: React.FC<StoryReaderModalProps> = ({
  story,
  child,
  musicEnabled,
  onToggleMusic,
  onClose,
  onTranslationUsed,
  onCompleteStory,
  onOpenMemoryForStory,
  onSaveReflectionTurns,
}) => {
  const [sceneIndex, setSceneIndex] = useState(0);
  const [stage, setStage] = useState<'reading' | 'quiz' | 'celebrate'>('reading');
  const [translation, setTranslation] = useState<TranslationCode>(child.preferredTranslation);
  const [showCompareAll, setShowCompareAll] = useState(false);
  const [activeDiscoveryId, setActiveDiscoveryId] = useState<string | null>(
    story.discoveries[0]?.id ?? null
  );
  const [selectedQuizIndex, setSelectedQuizIndex] = useState<number | null>(null);
  const [quizFeedback, setQuizFeedback] = useState<{ correct: boolean; message: string } | null>(
    null
  );
  const [completionReward, setCompletionReward] = useState<{
    newlyUnlocked: BadgeDefinition[];
    starsAdded: number;
    streakDays: number;
    streakIncreased: boolean;
  } | null>(null);

  // Audio Narration controls
  const [isNarrating, setIsNarrating] = useState(false);
  const [autoAdvanceScenes, setAutoAdvanceScenes] = useState(true);
  const [deepDiveSignal, setDeepDiveSignal] = useState<{ tab: DeepDiveTab; seq: number } | null>(
    null
  );
  const fallbackTimerRef = useRef<number | null>(null);
  const deepDiveRef = useRef<HTMLDivElement | null>(null);
  const reflectionRef = useRef<HTMLDivElement | null>(null);

  const ageMeta = AGE_GROUPS[child.ageGroup];
  const safeSceneIndex = Math.min(sceneIndex, Math.max(0, story.scenes.length - 1));
  const currentScene = story.scenes[safeSceneIndex] ?? story.scenes[0];
  const quiz = story.quizByAge[child.ageGroup];
  const activeDiscovery = story.discoveries.find((d) => d.id === activeDiscoveryId);
  const deepStudy = STORY_DEEP_STUDIES[story.id];
  const isDeepTier = isDeepStudyTier(child.ageGroup);
  const expandedParagraphs: string[] =
    deepStudy && isDeepStudyTier(child.ageGroup)
      ? deepStudy.expandedReadingByAge[child.ageGroup]
      : [];
  const sceneContextNote =
    safeSceneIndex < expandedParagraphs.length ? expandedParagraphs[safeSceneIndex] : undefined;

  const stopNarration = () => {
    if (fallbackTimerRef.current !== null && typeof window !== 'undefined') {
      window.clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsNarrating(false);
  };

  useEffect(() => {
    setSceneIndex(0);
    setStage('reading');
    setSelectedQuizIndex(null);
    setQuizFeedback(null);
    setCompletionReward(null);
    setDeepDiveSignal(null);
    setActiveDiscoveryId(story.discoveries[0]?.id ?? null);
    stopNarration();
  }, [story.id, story.discoveries]);

  useEffect(() => {
    return () => {
      if (fallbackTimerRef.current !== null && typeof window !== 'undefined') {
        window.clearTimeout(fallbackTimerRef.current);
      }
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Speak current scene whenever narration is active and scene/stage changes
  useEffect(() => {
    if (!isNarrating || stage !== 'reading' || !currentScene) {
      return;
    }

    const endingAnchor =
      safeSceneIndex === story.scenes.length - 1
        ? ` Anchor Scripture from ${story.anchorVerseRef}: ${story.anchorVerseText[translation]}`
        : '';
    const sceneText = `${currentScene.title}. ${currentScene.textByAge[child.ageGroup]}${endingAnchor}`;

    const advanceAfterScene = () => {
      if (autoAdvanceScenes && safeSceneIndex < story.scenes.length - 1) {
        setSceneIndex((prev) => prev + 1);
      } else {
        setIsNarrating(false);
      }
    };

    const hasSpeech =
      typeof window !== 'undefined' &&
      'speechSynthesis' in window &&
      typeof SpeechSynthesisUtterance !== 'undefined';

    const voices = hasSpeech ? window.speechSynthesis.getVoices() : [];

    if (hasSpeech && voices.length > 0) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(sceneText);
      const preferredVoice =
        voices.find((v) => v.lang.startsWith('en') && /natural|samantha|daniel|google/i.test(v.name)) ||
        voices.find((v) => v.lang.startsWith('en'));
      if (preferredVoice) utterance.voice = preferredVoice;
      utterance.rate = child.ageGroup === 'littles' ? 0.88 : 0.96;
      utterance.onend = () => {
        advanceAfterScene();
      };
      utterance.onerror = () => {
        setIsNarrating(false);
      };
      window.speechSynthesis.speak(utterance);
    } else {
      // Graceful timed narration progression if system TTS voices are unavailable
      const wordCount = sceneText.split(/\s+/).length;
      const durationMs = Math.min(18000, Math.max(4500, wordCount * 240));
      fallbackTimerRef.current = window.setTimeout(() => {
        advanceAfterScene();
      }, durationMs);
    }

    return () => {
      if (fallbackTimerRef.current !== null && typeof window !== 'undefined') {
        window.clearTimeout(fallbackTimerRef.current);
        fallbackTimerRef.current = null;
      }
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [
    isNarrating,
    safeSceneIndex,
    stage,
    autoAdvanceScenes,
    child.ageGroup,
    currentScene,
    story.scenes.length,
    story.anchorVerseRef,
    story.anchorVerseText,
    translation,
  ]);

  const handleChangeTranslation = (code: TranslationCode) => {
    setTranslation(code);
    onTranslationUsed(code);
  };

  const handleToggleNarration = () => {
    if (isNarrating) {
      stopNarration();
    } else {
      setIsNarrating(true);
    }
  };

  const handleJumpToDeepDive = (tab: DeepDiveTab = 'rabbit-trail') => {
    setDeepDiveSignal({ tab, seq: Date.now() });
    if (typeof window !== 'undefined') {
      window.requestAnimationFrame(() => {
        deepDiveRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  };

  const handleJumpToReflection = () => {
    reflectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleNextScene = () => {
    if (safeSceneIndex < story.scenes.length - 1) {
      setSceneIndex((prev) => prev + 1);
    } else {
      stopNarration();
      setStage('quiz');
    }
  };

  const handlePrevScene = () => {
    if (stage === 'quiz') {
      setStage('reading');
      return;
    }
    if (safeSceneIndex > 0) {
      setSceneIndex((prev) => prev - 1);
    }
  };

  const handleSelectQuizOption = (idx: number) => {
    setSelectedQuizIndex(idx);
    if (idx === quiz.correctIndex) {
      setQuizFeedback({ correct: true, message: quiz.explanation });
    } else {
      setQuizFeedback({
        correct: false,
        message: 'Not quite that one—think back to the story and try another answer!',
      });
    }
  };

  const handleClaimCompletion = () => {
    stopNarration();
    const reward = onCompleteStory(story.id, translation);
    soundEngine.playCelebrationChime();
    setCompletionReward(reward);
    setStage('celebrate');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="story-modal-title"
      className="fixed inset-0 z-50 bg-stone-900/65 flex items-center justify-center p-2 sm:p-6 overflow-y-auto"
    >
      <div className="w-full max-w-5xl rounded-3xl bg-[#FAF7F0] border border-[#DFD7C8] shadow-2xl overflow-hidden my-auto">
        {/* Top Modal Header */}
        <div className="bg-white border-b border-[#E6DFD3] px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs font-medium text-stone-500">
              {story.realm} · {story.bookReference} · {ageMeta.label} ({ageMeta.ageRange})
            </p>
            <h2
              id="story-modal-title"
              className="font-display text-xl sm:text-2xl font-bold text-stone-900 truncate"
            >
              {story.title}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleMusic}
              aria-pressed={musicEnabled}
              aria-label={musicEnabled ? 'Mute background music' : 'Play background music'}
              className={`min-h-[44px] px-3 py-2 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap ${
                musicEnabled
                  ? 'bg-amber-50 border-amber-400 text-amber-900'
                  : 'bg-white border-[#DCD4C6] text-stone-700 hover:bg-stone-50'
              }`}
            >
              {musicEnabled ? (
                <Music className="w-4 h-4 text-amber-700" aria-hidden="true" />
              ) : (
                <VolumeX className="w-4 h-4 text-stone-500" aria-hidden="true" />
              )}
              <span>{musicEnabled ? 'Music On' : 'Music'}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close story reader"
              className="min-h-[44px] min-w-[44px] rounded-xl border border-[#DCD4C6] bg-white text-stone-700 hover:bg-stone-100 flex items-center justify-center"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Dedicated Story Audio Narration Toolbar */}
        {stage === 'reading' && (
          <div className="bg-[#F4EFE4] border-b border-[#E6DFD3] px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleToggleNarration}
                aria-pressed={isNarrating}
                className={`min-h-[40px] px-4 py-1.5 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap ${
                  isNarrating
                    ? 'bg-blue-700 text-white'
                    : 'bg-white border border-[#DCD4C6] text-stone-900 hover:bg-stone-50'
                }`}
              >
                {isNarrating ? (
                  <Pause className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                )}
                <span>{isNarrating ? 'Pause Narration' : 'Narrate Story'}</span>
              </button>

              <button
                type="button"
                onClick={() => setAutoAdvanceScenes((prev) => !prev)}
                aria-pressed={autoAdvanceScenes}
                className={`min-h-[40px] px-3 py-1.5 rounded-xl border text-xs font-semibold whitespace-nowrap ${
                  autoAdvanceScenes
                    ? 'bg-white border-blue-300 text-blue-800'
                    : 'bg-transparent border-[#DCD4C6] text-stone-600'
                }`}
              >
                Auto-Advance Scenes: {autoAdvanceScenes ? 'On' : 'Off'}
              </button>

              {deepStudy && isDeepTier && (
                <>
                  <button
                    type="button"
                    onClick={() => handleJumpToDeepDive('rabbit-trail')}
                    className="min-h-[40px] px-3.5 py-1.5 rounded-xl border border-blue-300 bg-white text-blue-900 text-xs font-semibold hover:bg-blue-50 inline-flex items-center gap-1.5 whitespace-nowrap"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-blue-700" aria-hidden="true" />
                    <span>Let&apos;s Go Deeper</span>
                  </button>
                  {child.ageGroup.startsWith('adult-') && (
                    <button
                      type="button"
                      onClick={handleJumpToReflection}
                      className="min-h-[40px] px-3.5 py-1.5 rounded-xl border border-[#DCD4C6] bg-white text-stone-800 text-xs font-semibold hover:bg-stone-50 inline-flex items-center gap-1.5 whitespace-nowrap"
                    >
                      <MessageSquare className="w-3.5 h-3.5 text-blue-700" aria-hidden="true" />
                      <span>{deepStudy.openEndedPrompt.headingQuestion}</span>
                    </button>
                  )}
                </>
              )}
            </div>

            <div className="flex items-center gap-2 text-xs font-medium text-stone-600">
              <Volume2
                className={`w-4 h-4 ${isNarrating ? 'text-blue-700' : 'text-stone-400'}`}
                aria-hidden="true"
              />
              <span aria-live="polite">
                {isNarrating
                  ? `Narrating Part ${safeSceneIndex + 1} of ${story.scenes.length}...`
                  : `Audio Story Overview · ${story.scenes.length} Scenes`}
              </span>
            </div>
          </div>
        )}

        {/* Body */}
        {stage === 'reading' && (
          <div className="p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Stage: Interactive Illustration / Realistic Photo with Tap Hotspots */}
            <div className="lg:col-span-6 space-y-3">
              {(() => {
                const useCleanNoteTray = usesRealisticMedia(child.ageGroup);
                return (
                  <>
                    <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#E6DFD3] bg-white">
                      <StoryArtwork
                        imageUrl={story.imageUrl}
                        svgTheme={story.svgTheme}
                        storyId={story.id}
                        ageGroup={child.ageGroup}
                        alt={story.title}
                        className="w-full h-full object-cover"
                      />

                      {!useCleanNoteTray &&
                        story.discoveries.map((spot) => {
                          const isActive = activeDiscoveryId === spot.id;
                          return (
                            <button
                              key={spot.id}
                              type="button"
                              onClick={() => setActiveDiscoveryId(spot.id)}
                              style={{ left: `${spot.xPercent}%`, top: `${spot.yPercent}%` }}
                              aria-label={spot.label}
                              className={`-translate-x-1/2 -translate-y-1/2 absolute min-h-[40px] px-3 py-1.5 rounded-full text-xs font-bold shadow-md transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white whitespace-nowrap inline-flex items-center gap-1.5 ${
                                isActive
                                  ? 'bg-amber-500 text-stone-950 ring-2 ring-white'
                                  : 'bg-white/95 text-stone-900 border border-stone-300'
                              }`}
                            >
                              <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>{spot.label}</span>
                            </button>
                          );
                        })}
                    </div>

                    {useCleanNoteTray && (
                      <div className="flex flex-wrap gap-2">
                        {story.discoveries.map((spot) => {
                          const isActive = activeDiscoveryId === spot.id;
                          return (
                            <button
                              key={spot.id}
                              type="button"
                              onClick={() => setActiveDiscoveryId(spot.id)}
                              aria-pressed={isActive}
                              className={`min-h-[38px] px-3 py-1.5 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 transition-colors ${
                                isActive
                                  ? 'border-blue-700 bg-blue-50 text-blue-900'
                                  : 'border-[#DCD4C6] bg-white text-stone-800 hover:bg-stone-50'
                              }`}
                            >
                              <Eye className="w-3.5 h-3.5 text-blue-700" aria-hidden="true" />
                              <span>{spot.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </>
                );
              })()}

              {activeDiscovery && (
                <div className="rounded-2xl border border-amber-200 bg-amber-50/80 p-4 space-y-1">
                  <p className="text-xs font-semibold text-amber-900 inline-flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                    Discovery Note · {activeDiscovery.label}
                  </p>
                  <p className="text-sm text-stone-800 leading-relaxed">
                    {activeDiscovery.factByAge[child.ageGroup]}
                  </p>
                </div>
              )}
            </div>

            {/* Right Column: Scene Prose + 5-Translation Scripture Box */}
            <div className="lg:col-span-6 flex flex-col justify-between space-y-5">
              <div
                className={`rounded-2xl border bg-white p-5 sm:p-6 space-y-3 transition-colors ${
                  isNarrating ? 'border-blue-500 ring-2 ring-blue-500/15' : 'border-[#E6DFD3]'
                }`}
              >
                <p className="text-xs font-mono font-semibold text-stone-500 tabular-nums">
                  Scene {safeSceneIndex + 1} of {story.scenes.length}
                </p>
                <h3 className="font-display text-2xl font-bold text-stone-900">
                  {currentScene.title}
                </h3>
                <p className="text-base sm:text-lg text-stone-800 leading-relaxed">
                  {currentScene.textByAge[child.ageGroup]}
                </p>

                {sceneContextNote && (
                  <div className="pt-3 mt-3 border-t border-[#F0EAE0] space-y-1.5">
                    <p className="text-xs font-semibold text-blue-800">
                      Passage Context &amp; Background · {ageMeta.label}
                    </p>
                    <p className="text-sm text-stone-600 leading-relaxed">
                      {sceneContextNote}
                    </p>
                  </div>
                )}
              </div>

              {/* Anchor Scripture with 5-Translation Selector */}
              <div className="rounded-2xl border border-[#E6DFD3] bg-white p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-bold text-stone-900">
                    Scripture Anchor · {story.anchorVerseRef}
                  </p>
                  <button
                    type="button"
                    onClick={() => setShowCompareAll((prev) => !prev)}
                    className="text-xs font-semibold text-blue-700 hover:underline min-h-[32px] px-1"
                  >
                    {showCompareAll ? 'Single Translation View' : 'Compare All 5 Translations'}
                  </button>
                </div>

                <div
                  role="tablist"
                  aria-label="Choose Bible translation"
                  className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#F3EFE6]"
                >
                  {TRANSLATIONS.map((t) => {
                    const active = translation === t.code;
                    return (
                      <button
                        key={t.code}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => handleChangeTranslation(t.code)}
                        className={`min-h-[38px] px-3 py-1 rounded-lg text-xs font-bold whitespace-nowrap ${
                          active
                            ? 'bg-white text-blue-800 shadow-xs'
                            : 'text-stone-600 hover:text-stone-900'
                        }`}
                      >
                        {t.code}
                      </button>
                    );
                  })}
                </div>

                {!showCompareAll ? (
                  <blockquote className="text-base font-display text-stone-800 leading-relaxed pt-1">
                    “{story.anchorVerseText[translation]}”
                    <footer className="mt-1.5 text-xs font-sans font-semibold text-stone-500">
                      {story.anchorVerseRef} ({translation})
                    </footer>
                  </blockquote>
                ) : (
                  <div className="space-y-2.5 max-h-52 overflow-y-auto pr-1 pt-1">
                    {TRANSLATIONS.map((t) => (
                      <div key={t.code} className="pb-2 border-b border-[#F2ECE1] last:border-b-0">
                        <p className="text-xs font-bold text-blue-800">{t.code}</p>
                        <p className="text-sm text-stone-700 leading-snug">
                          “{story.anchorVerseText[t.code]}”
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {isDeepTier && (
                  <ExternalStudyResources
                    reference={story.bookReference}
                    translation={translation}
                    variant="compact"
                  />
                )}
              </div>

              {/* Navigation Buttons */}
              <div className="flex items-center justify-between gap-3 pt-1">
                <button
                  type="button"
                  onClick={handlePrevScene}
                  disabled={safeSceneIndex === 0}
                  className="min-h-[44px] px-4 py-2 rounded-xl border border-[#DCD4C6] bg-white text-stone-700 text-sm font-semibold hover:bg-stone-50 disabled:opacity-40 inline-flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={handleNextScene}
                  className="min-h-[48px] px-6 py-2.5 rounded-xl bg-blue-700 text-white text-sm sm:text-base font-semibold hover:bg-blue-800 inline-flex items-center gap-2"
                >
                  <span>
                    {safeSceneIndex < story.scenes.length - 1
                      ? 'Next Scene'
                      : 'Take Story Check'}
                  </span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {deepStudy && isDeepTier && (
              <div className="lg:col-span-12 space-y-6">
                <div ref={deepDiveRef} className="scroll-mt-4">
                  <DeepDivePanel
                    context={deepStudy}
                    originTitle={story.title}
                    bookReference={story.bookReference}
                    studyLevelLabel={`${ageMeta.label} (${ageMeta.ageRange})`}
                    translation={translation}
                    defaultOpen={child.ageGroup.startsWith('adult-')}
                    openSignal={deepDiveSignal}
                  />
                </div>
                {child.ageGroup.startsWith('adult-') && (
                  <div ref={reflectionRef} className="scroll-mt-4">
                    <AdultReflectionStudio
                      contextKey={`story:${story.id}`}
                      contextTitle={story.title}
                      bookReference={story.bookReference}
                      learnerName={child.name}
                      studyLevelLabel={`${ageMeta.label} (${ageMeta.ageRange})`}
                      prompt={deepStudy.openEndedPrompt}
                      scholarlySources={deepStudy.scholarlySources}
                      savedTurns={child.reflectionThreads?.[`story:${story.id}`]}
                      onSaveTurns={onSaveReflectionTurns}
                    />
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {stage === 'quiz' && (
          <div className="p-6 sm:p-8 max-w-3xl mx-auto space-y-6">
            <div className="rounded-2xl border border-[#E6DFD3] bg-white p-6 space-y-4">
              <p className="text-xs font-semibold text-blue-800">
                Quick Story Check · {ageMeta.label} ({ageMeta.ageRange})
              </p>
              <h3 className="font-display text-2xl font-bold text-stone-900">{quiz.prompt}</h3>

              <div className="space-y-3 pt-2">
                {quiz.options.map((option, idx) => {
                  const isPicked = selectedQuizIndex === idx;
                  const isCorrectOption = idx === quiz.correctIndex;
                  let styleClass =
                    'border-[#DFD7C8] bg-[#FAF7F0] text-stone-900 hover:bg-[#F1ECE0]';
                  if (isPicked && quizFeedback) {
                    styleClass =
                      quizFeedback.correct && isCorrectOption
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-950'
                        : 'border-amber-600 bg-amber-50 text-amber-950';
                  }
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => handleSelectQuizOption(idx)}
                      className={`w-full min-h-[52px] px-5 py-3 rounded-xl border text-left text-base font-medium transition-colors ${styleClass}`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>

              {quizFeedback && (
                <div
                  role="status"
                  className={`rounded-xl p-4 text-sm font-medium ${
                    quizFeedback.correct
                      ? 'bg-emerald-50 text-emerald-900 border border-emerald-200'
                      : 'bg-amber-50 text-amber-900 border border-amber-200'
                  }`}
                >
                  {quizFeedback.message}
                </div>
              )}
            </div>

            <div className="rounded-2xl border border-[#E6DFD3] bg-white p-5 space-y-1.5">
              <p className="text-xs font-semibold text-stone-500">Gospel &amp; Faith Takeaway</p>
              <p className="text-base text-stone-800 leading-relaxed">
                {story.faithTakeawayByAge[child.ageGroup]}
              </p>
            </div>

            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={handlePrevScene}
                className="min-h-[44px] px-4 py-2 rounded-xl border border-[#DCD4C6] bg-white text-stone-700 text-sm font-semibold hover:bg-stone-50 inline-flex items-center gap-1.5"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Back to Story</span>
              </button>
              <button
                type="button"
                onClick={handleClaimCompletion}
                disabled={!quizFeedback?.correct}
                className="min-h-[48px] px-6 py-2.5 rounded-xl bg-emerald-700 text-white text-base font-semibold hover:bg-emerald-800 disabled:opacity-45 inline-flex items-center gap-2"
              >
                <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                <span>Finish Story &amp; Earn Stars</span>
              </button>
            </div>
          </div>
        )}

        {stage === 'celebrate' && completionReward && (
          <div className="p-6 sm:p-10 max-w-2xl mx-auto text-center space-y-6">
            <div className="w-16 h-16 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mx-auto">
              <Star className="w-9 h-9 fill-amber-400 text-amber-600" aria-hidden="true" />
            </div>
            <div className="space-y-2">
              <p className="text-sm font-semibold text-emerald-700 inline-flex flex-wrap items-center justify-center gap-2">
                <span>Story Completed · +{completionReward.starsAdded} Stars Earned</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 text-orange-700">
                  <Flame className="w-4 h-4 text-orange-600" aria-hidden="true" />
                  {completionReward.streakDays}-Day Streak!
                </span>
              </p>
              <h3 className="font-display text-3xl font-bold text-stone-900">
                Well done, {child.name}!
              </h3>
              <p className="text-base text-stone-600">
                {story.faithTakeawayByAge[child.ageGroup]}
              </p>
            </div>

            {completionReward.newlyUnlocked.length > 0 && (
              <div className="rounded-2xl border border-amber-300 bg-amber-50 p-5 space-y-2">
                <p className="text-sm font-bold text-amber-900">New Badge Unlocked!</p>
                {completionReward.newlyUnlocked.map((b) => (
                  <p key={b.id} className="text-base font-semibold text-stone-900">
                    {b.title} — <span className="font-normal text-stone-700">{b.description}</span>
                  </p>
                ))}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="min-h-[48px] px-5 py-2.5 rounded-xl border border-[#DCD4C6] bg-white text-stone-800 text-sm font-semibold hover:bg-stone-50"
              >
                Back to Quest Path
              </button>
              <button
                type="button"
                onClick={() => onOpenMemoryForStory(story.id)}
                className="min-h-[48px] px-6 py-2.5 rounded-xl bg-blue-700 text-white text-sm font-semibold hover:bg-blue-800"
              >
                Practice Paired Memory Verse
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
