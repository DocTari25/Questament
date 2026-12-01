import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  Flame,
  GraduationCap,
  History,
  Languages,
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
import { isDeepStudyTier, resolveDeepStudyKey } from '../data/deepStudyData';
import { AGE_GROUPS, BIBLE_STORIES, TRANSLATIONS } from '../data/scriptureData';
import {
  BadgeDefinition,
  ChildProfile,
  GuidedTopic,
  ReflectionTurn,
  TranslationCode,
} from '../types/quest';
import { soundEngine } from '../utils/soundEngine';
import { AdultReflectionStudio } from './AdultReflectionStudio';
import { ExternalStudyResources } from './ExternalStudyResources';
import { RabbitTrailExplorer } from './RabbitTrailExplorer';
import { StudyDiagramVisual } from './StudyDiagramVisual';

interface GuidedTopicLessonModalProps {
  topic: GuidedTopic;
  child: ChildProfile;
  musicEnabled: boolean;
  onToggleMusic: () => void;
  onClose: () => void;
  onTranslationUsed: (translation: TranslationCode) => void;
  onCompleteTopic: (
    topicId: string,
    topicTitle: string
  ) => {
    newlyUnlocked: BadgeDefinition[];
    starsAdded: number;
    streakDays: number;
    streakIncreased: boolean;
  };
  onOpenRelatedStory: (storyId: string) => void;
  onSaveReflectionTurns: (contextKey: string, turns: ReflectionTurn[]) => void;
}

export const GuidedTopicLessonModal: React.FC<GuidedTopicLessonModalProps> = ({
  topic,
  child,
  musicEnabled,
  onToggleMusic,
  onClose,
  onTranslationUsed,
  onCompleteTopic,
  onOpenRelatedStory,
  onSaveReflectionTurns,
}) => {
  const [stageIndex, setStageIndex] = useState(0);
  const [viewMode, setViewMode] = useState<'stages' | 'check' | 'celebrate'>('stages');
  const [translation, setTranslation] = useState<TranslationCode>(child.preferredTranslation);
  const [showCompareAll, setShowCompareAll] = useState(false);
  const [selectedQuizIndex, setSelectedQuizIndex] = useState<number | null>(null);
  const [quizFeedback, setQuizFeedback] = useState<{ correct: boolean; message: string } | null>(
    null
  );
  const [reward, setReward] = useState<{
    newlyUnlocked: BadgeDefinition[];
    starsAdded: number;
    streakDays: number;
    streakIncreased: boolean;
  } | null>(null);

  const [isNarrating, setIsNarrating] = useState(false);
  const fallbackTimerRef = useRef<number | null>(null);
  const deeperRef = useRef<HTMLDivElement | null>(null);
  const reflectionRef = useRef<HTMLDivElement | null>(null);

  const ageMeta = AGE_GROUPS[child.ageGroup];
  const studyKey = resolveDeepStudyKey(child.ageGroup);
  const currentStage = topic.stages[stageIndex] ?? topic.stages[0];
  const stageParagraphs = currentStage.paragraphsByAge[studyKey] ?? currentStage.paragraphsByAge.teens;
  const relatedStories = BIBLE_STORIES.filter((s) => topic.relatedStoryIds.includes(s.id));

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
    return () => {
      if (fallbackTimerRef.current !== null && typeof window !== 'undefined') {
        window.clearTimeout(fallbackTimerRef.current);
      }
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  useEffect(() => {
    if (!isNarrating || viewMode !== 'stages') return;

    const spokenText = `${currentStage.title}. ${stageParagraphs.join(' ')} ${
      stageIndex === 0 ? `Anchor Scripture, ${topic.anchorVerseRef}: ${topic.anchorText[translation]}` : ''
    }`;

    const hasSpeech =
      typeof window !== 'undefined' &&
      'speechSynthesis' in window &&
      typeof SpeechSynthesisUtterance !== 'undefined';
    const voices = hasSpeech ? window.speechSynthesis.getVoices() : [];

    if (hasSpeech && voices.length > 0) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(spokenText);
      const preferredVoice =
        voices.find((v) => v.lang.startsWith('en') && /natural|samantha|daniel|google/i.test(v.name)) ||
        voices.find((v) => v.lang.startsWith('en'));
      if (preferredVoice) utterance.voice = preferredVoice;
      utterance.rate = 0.96;
      utterance.onend = () => setIsNarrating(false);
      utterance.onerror = () => setIsNarrating(false);
      window.speechSynthesis.speak(utterance);
    } else {
      const words = spokenText.split(/\s+/).length;
      const durationMs = Math.min(10000, Math.max(4000, words * 200));
      fallbackTimerRef.current = window.setTimeout(() => setIsNarrating(false), durationMs);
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
    viewMode,
    stageIndex,
    currentStage.title,
    stageParagraphs,
    topic.anchorVerseRef,
    topic.anchorText,
    translation,
  ]);

  const handleChangeTranslation = (code: TranslationCode) => {
    setTranslation(code);
    onTranslationUsed(code);
  };

  const handleSelectStage = (idx: number) => {
    stopNarration();
    setStageIndex(idx);
    setViewMode('stages');
  };

  const handleNext = () => {
    stopNarration();
    if (stageIndex < topic.stages.length - 1) {
      setStageIndex((prev) => prev + 1);
    } else {
      setViewMode('check');
    }
  };

  const handlePrev = () => {
    stopNarration();
    if (viewMode === 'check') {
      setViewMode('stages');
      return;
    }
    if (stageIndex > 0) {
      setStageIndex((prev) => prev - 1);
    }
  };

  const handlePickOption = (idx: number) => {
    setSelectedQuizIndex(idx);
    if (idx === topic.checkQuestion.correctIndex) {
      setQuizFeedback({ correct: true, message: topic.checkQuestion.explanation });
    } else {
      setQuizFeedback({
        correct: false,
        message: 'Revisit the lesson stages and try another answer.',
      });
    }
  };

  const handleFinishLesson = () => {
    stopNarration();
    const res = onCompleteTopic(topic.id, topic.title);
    soundEngine.playCelebrationChime();
    setReward(res);
    setViewMode('celebrate');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="topic-modal-title"
      className="fixed inset-0 z-50 bg-stone-900/65 flex items-center justify-center p-2 sm:p-6 overflow-y-auto"
    >
      <div className="w-full max-w-5xl rounded-3xl bg-[#FAF7F0] border border-[#DFD7C8] shadow-2xl overflow-hidden my-auto">
        {/* Modal Header */}
        <div className="bg-white border-b border-[#E6DFD3] px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs font-medium text-stone-500">
              {topic.category} · {topic.anchorVerseRef} · {ageMeta.label} ({ageMeta.ageRange})
            </p>
            <h2
              id="topic-modal-title"
              className="font-display text-xl sm:text-2xl font-bold text-stone-900 truncate"
            >
              {topic.title}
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
              aria-label="Close guided topic lesson"
              className="min-h-[44px] min-w-[44px] rounded-xl border border-[#DCD4C6] bg-white text-stone-700 hover:bg-stone-100 flex items-center justify-center"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Audio & Stage Stepper Toolbar */}
        {viewMode !== 'celebrate' && (
          <div className="bg-[#F4EFE4] border-b border-[#E6DFD3] px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {topic.stages.map((st, idx) => {
                const active = viewMode === 'stages' && stageIndex === idx;
                return (
                  <button
                    key={st.title}
                    type="button"
                    onClick={() => handleSelectStage(idx)}
                    className={`min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-blue-700 text-white'
                        : 'bg-white border border-[#DCD4C6] text-stone-700 hover:bg-stone-50'
                    }`}
                  >
                    Stage {idx + 1}: {st.focusLabel}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  stopNarration();
                  setViewMode('check');
                }}
                className={`min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap ${
                  viewMode === 'check'
                    ? 'bg-blue-700 text-white'
                    : 'bg-white border border-[#DCD4C6] text-stone-700 hover:bg-stone-50'
                }`}
              >
                Lesson Check
              </button>
            </div>

            {viewMode === 'stages' && (
              <div className="flex flex-wrap items-center gap-2.5">
                {isDeepStudyTier(child.ageGroup) && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        deeperRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                      }
                      className="min-h-[38px] px-3 py-1.5 rounded-xl border border-blue-300 bg-white text-blue-900 text-xs font-semibold hover:bg-blue-50 inline-flex items-center gap-1.5 whitespace-nowrap"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-blue-700" aria-hidden="true" />
                      <span>Let&apos;s Go Deeper</span>
                    </button>
                    {child.ageGroup.startsWith('adult-') && (
                      <button
                        type="button"
                        onClick={() =>
                          reflectionRef.current?.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start',
                          })
                        }
                        className="min-h-[38px] px-3 py-1.5 rounded-xl border border-[#DCD4C6] bg-white text-stone-800 text-xs font-semibold hover:bg-stone-50 inline-flex items-center gap-1.5 whitespace-nowrap"
                      >
                        <MessageSquare className="w-3.5 h-3.5 text-blue-700" aria-hidden="true" />
                        <span>{topic.openEndedPrompt.headingQuestion}</span>
                      </button>
                    )}
                  </>
                )}
                <button
                  type="button"
                  onClick={() => (isNarrating ? stopNarration() : setIsNarrating(true))}
                  aria-pressed={isNarrating}
                  className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap ${
                    isNarrating
                      ? 'bg-blue-700 text-white'
                      : 'bg-white border border-[#DCD4C6] text-stone-900 hover:bg-stone-50'
                  }`}
                >
                  {isNarrating ? (
                    <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                  )}
                  <span>{isNarrating ? 'Pause Narration' : 'Narrate Stage'}</span>
                </button>
                <span className="text-xs text-stone-600 inline-flex items-center gap-1">
                  <Volume2
                    className={`w-4 h-4 ${isNarrating ? 'text-blue-700' : 'text-stone-400'}`}
                    aria-hidden="true"
                  />
                  <span aria-live="polite" className="hidden sm:inline">
                    {isNarrating ? 'Narrating...' : `~${topic.estimatedMinutes} min study`}
                  </span>
                </span>
              </div>
            )}
          </div>
        )}

        {/* Stage Reading Body */}
        {viewMode === 'stages' && (
          <div className="p-4 sm:p-6 space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left 7 Columns: Expanded Lesson Prose + Dive Deeper + Visuals */}
              <div className="lg:col-span-7 space-y-5">
                <article
                  className={`rounded-2xl border bg-white p-5 sm:p-6 space-y-4 ${
                    isNarrating ? 'border-blue-500 ring-2 ring-blue-500/15' : 'border-[#E6DFD3]'
                  }`}
                >
                  <div className="space-y-1">
                    <p className="text-xs font-mono font-semibold text-blue-800 tabular-nums">
                      Stage {stageIndex + 1} of {topic.stages.length} · {currentStage.focusLabel}
                    </p>
                    <h3 className="font-display text-2xl font-bold text-stone-900">
                      {currentStage.title}
                    </h3>
                  </div>

                  <div className="space-y-3.5 text-base text-stone-700 leading-relaxed">
                    {stageParagraphs.map((paragraph) => (
                      <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                    ))}
                  </div>

                  <div className="rounded-xl border border-[#DFD7C8] bg-[#FAF7F0] p-4 space-y-2">
                    <p className="text-xs font-semibold text-blue-900 inline-flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>For More Information · Dive Deeper</span>
                    </p>
                    <p className="text-sm text-stone-700 leading-relaxed">
                      {currentStage.diveDeeperNote}
                    </p>
                    {isDeepStudyTier(child.ageGroup) && (
                      <button
                        type="button"
                        onClick={() =>
                          deeperRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                        }
                        className="text-xs font-semibold text-blue-700 hover:text-blue-800 inline-flex items-center gap-1 pt-0.5"
                      >
                        <span>Would you like to go deeper? Explore what comes next</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </article>

                {/* Interactive Map / Diagram */}
                <StudyDiagramVisual
                  kind={topic.visualKind}
                  title={topic.title}
                  caption={topic.visualCaption}
                  callouts={topic.mapCallouts}
                />
              </div>

              {/* Right 5 Columns: Anchor Translation Switcher + Context + Key Terms */}
              <div className="lg:col-span-5 space-y-5">
                {/* 5-Translation Anchor Verse Box */}
                <div className="rounded-2xl border border-[#E6DFD3] bg-white p-5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-bold text-stone-900">
                      Anchor Text · {topic.anchorVerseRef}
                    </p>
                    <button
                      type="button"
                      onClick={() => setShowCompareAll((prev) => !prev)}
                      className="text-xs font-semibold text-blue-700 hover:underline min-h-[32px] px-1"
                    >
                      {showCompareAll ? 'Single View' : 'Compare 5 Translations'}
                    </button>
                  </div>

                  <div
                    role="tablist"
                    aria-label="Select Bible translation for topic anchor"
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
                          className={`min-h-[36px] px-2.5 py-1 rounded-lg text-xs font-bold whitespace-nowrap ${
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
                      “{topic.anchorText[translation]}”
                      <footer className="mt-1.5 text-xs font-sans font-semibold text-stone-500">
                        {topic.anchorVerseRef} ({translation})
                      </footer>
                    </blockquote>
                  ) : (
                    <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1 pt-1">
                      {TRANSLATIONS.map((t) => (
                        <div key={t.code} className="pb-2 border-b border-[#F2ECE1] last:border-b-0">
                          <p className="text-xs font-bold text-blue-800">{t.code}</p>
                          <p className="text-sm text-stone-700 leading-snug">
                            “{topic.anchorText[t.code]}”
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  {isDeepStudyTier(child.ageGroup) && (
                    <ExternalStudyResources
                      reference={topic.anchorVerseRef}
                      translation={translation}
                      variant="compact"
                    />
                  )}
                </div>

                {/* Authorship & Historical Setting */}
                <div className="rounded-2xl border border-[#E6DFD3] bg-white p-5 space-y-2.5">
                  <p className="text-xs font-semibold text-stone-500 inline-flex items-center gap-1.5">
                    <History className="w-3.5 h-3.5 text-blue-700" aria-hidden="true" />
                    <span>Times, Setting &amp; Authorship</span>
                  </p>
                  <p className="text-sm text-stone-700 leading-relaxed">{topic.authorshipContext}</p>
                  <div className="pt-2 border-t border-[#F0EAE0] text-xs text-stone-600">
                    <span className="font-semibold text-stone-800">Key Passages: </span>
                    {topic.scriptureBooks.join(' · ')}
                  </div>
                </div>

                {/* Original Language Key Terms */}
                <div className="rounded-2xl border border-[#E6DFD3] bg-white p-5 space-y-3">
                  <p className="text-xs font-semibold text-stone-500 inline-flex items-center gap-1.5">
                    <Languages className="w-3.5 h-3.5 text-blue-700" aria-hidden="true" />
                    <span>Original Language Key Terms</span>
                  </p>
                  <div className="space-y-2.5">
                    {topic.keyTerms.map((kt) => (
                      <div
                        key={kt.transliteration}
                        className="pb-2.5 border-b border-[#F2ECE1] last:border-b-0 last:pb-0 space-y-0.5"
                      >
                        <div className="flex flex-wrap items-baseline gap-2">
                          <span className="text-sm font-bold text-stone-900">{kt.term}</span>
                          <span className="text-xs font-mono font-semibold text-blue-800">
                            {kt.transliteration} ({kt.language})
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                          {kt.meaning}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Scholarly Commentaries & Peer-Reviewed Sources */}
                <div className="rounded-2xl border border-[#E6DFD3] bg-white p-5 space-y-3">
                  <p className="text-xs font-semibold text-stone-500 inline-flex items-center gap-1.5">
                    <GraduationCap className="w-4 h-4 text-blue-700" aria-hidden="true" />
                    <span>Scholarly Commentaries &amp; Peer-Reviewed Research</span>
                  </p>
                  <div className="space-y-2.5">
                    {topic.scholarlySources.map((src) => (
                      <div
                        key={src.citation}
                        className="rounded-xl border border-[#EFEAE0] bg-[#FAF7F0] p-3 space-y-1"
                      >
                        <p className="text-[11px] font-mono font-semibold text-blue-800">
                          {src.sourceType}
                        </p>
                        <p className="text-xs font-bold text-stone-900">{src.citation}</p>
                        <p className="text-xs text-stone-700 leading-relaxed">{src.keyInsight}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Stage Controls */}
                <div className="flex items-center justify-between gap-3 pt-1">
                  <button
                    type="button"
                    onClick={handlePrev}
                    disabled={stageIndex === 0}
                    className="min-h-[44px] px-4 py-2 rounded-xl border border-[#DCD4C6] bg-white text-stone-700 text-sm font-semibold hover:bg-stone-50 disabled:opacity-40 inline-flex items-center gap-1.5"
                  >
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                    <span>Previous</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="min-h-[48px] px-5 py-2.5 rounded-xl bg-blue-700 text-white text-sm font-semibold hover:bg-blue-800 inline-flex items-center gap-2"
                  >
                    <span>
                      {stageIndex < topic.stages.length - 1
                        ? 'Next Stage'
                        : 'Take Lesson Check'}
                    </span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            {isDeepStudyTier(child.ageGroup) && (
              <div ref={deeperRef} className="scroll-mt-4 space-y-5">
                <RabbitTrailExplorer
                  contextKey={`topic:${topic.id}`}
                  originTitle={topic.title}
                  bookReference={topic.anchorVerseRef}
                  studyLevelLabel={`${ageMeta.label} (${ageMeta.ageRange})`}
                  translation={translation}
                  scholarlySources={topic.scholarlySources}
                  starterBranches={topic.rabbitTrailStarters}
                />
                <ExternalStudyResources
                  reference={topic.anchorVerseRef}
                  translation={translation}
                  variant="full"
                  heading="Deepen Your Word Study & Commentary Research"
                />
              </div>
            )}

            {child.ageGroup.startsWith('adult-') && (
              <div ref={reflectionRef} className="scroll-mt-4">
                <AdultReflectionStudio
                  contextKey={`topic:${topic.id}`}
                  contextTitle={topic.title}
                  bookReference={topic.anchorVerseRef}
                  learnerName={child.name}
                  studyLevelLabel={`${ageMeta.label} (${ageMeta.ageRange})`}
                  prompt={topic.openEndedPrompt}
                  scholarlySources={topic.scholarlySources}
                  savedTurns={child.reflectionThreads?.[`topic:${topic.id}`]}
                  onSaveTurns={onSaveReflectionTurns}
                />
              </div>
            )}
          </div>
        )}

        {/* Lesson Check Stage */}
        {viewMode === 'check' && (
          <div className="p-6 sm:p-8 max-w-3xl mx-auto space-y-6">
            <div className="rounded-2xl border border-[#E6DFD3] bg-white p-6 space-y-4">
              <p className="text-xs font-semibold text-blue-800 inline-flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Guided Synthesis Check · {topic.title}</span>
              </p>
              <h3 className="font-display text-2xl font-bold text-stone-900">
                {topic.checkQuestion.prompt}
              </h3>

              <div className="space-y-3 pt-2">
                {topic.checkQuestion.options.map((option, idx) => {
                  const isPicked = selectedQuizIndex === idx;
                  const isCorrectOption = idx === topic.checkQuestion.correctIndex;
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
                      onClick={() => handlePickOption(idx)}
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

            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={handlePrev}
                className="min-h-[44px] px-4 py-2 rounded-xl border border-[#DCD4C6] bg-white text-stone-700 text-sm font-semibold hover:bg-stone-50 inline-flex items-center gap-1.5"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Back to Lesson</span>
              </button>
              <button
                type="button"
                onClick={handleFinishLesson}
                disabled={!quizFeedback?.correct}
                className="min-h-[48px] px-6 py-2.5 rounded-xl bg-emerald-700 text-white text-base font-semibold hover:bg-emerald-800 disabled:opacity-45 inline-flex items-center gap-2"
              >
                <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                <span>Complete Lesson &amp; Earn Stars</span>
              </button>
            </div>
          </div>
        )}

        {/* Celebration Stage */}
        {viewMode === 'celebrate' && reward && (
          <div className="p-6 sm:p-10 max-w-2xl mx-auto text-center space-y-6">
            <div className="w-16 h-16 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mx-auto">
              <Star className="w-9 h-9 fill-amber-400 text-amber-600" aria-hidden="true" />
            </div>
            <div className="space-y-2">
              <p className="text-sm font-semibold text-emerald-700 inline-flex flex-wrap items-center justify-center gap-2">
                <span>Topic Study Completed · +{reward.starsAdded} Stars Earned</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 text-orange-700">
                  <Flame className="w-4 h-4 text-orange-600" aria-hidden="true" />
                  {reward.streakDays}-Day Streak!
                </span>
              </p>
              <h3 className="font-display text-3xl font-bold text-stone-900">
                Great study, {child.name}!
              </h3>
              <p className="text-base text-stone-600">{topic.subtitle}</p>
            </div>

            {relatedStories.length > 0 && (
              <div className="rounded-2xl border border-[#E6DFD3] bg-white p-5 space-y-3 text-left">
                <p className="text-xs font-semibold text-stone-500 inline-flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-blue-700" aria-hidden="true" />
                  <span>Continue Exploring Related Scripture Passages</span>
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {relatedStories.map((story) => (
                    <button
                      key={story.id}
                      type="button"
                      onClick={() => onOpenRelatedStory(story.id)}
                      className="min-h-[42px] px-4 py-2 rounded-xl border border-[#DCD4C6] bg-[#FAF7F0] text-sm font-semibold text-stone-900 hover:bg-[#EFEAE0] inline-flex items-center gap-1.5"
                    >
                      <span>{story.title}</span>
                      <span className="text-xs text-stone-500">({story.bookReference})</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="min-h-[48px] px-6 py-2.5 rounded-xl bg-blue-700 text-white text-sm font-semibold hover:bg-blue-800"
              >
                Back to Quest Path
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
