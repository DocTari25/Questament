import React from 'react';
import {
  BookOpen,
  CheckCircle2,
  Compass,
  Flame,
  HelpCircle,
  Music,
  Play,
  ScrollText,
  Star,
  VolumeX,
} from 'lucide-react';
import { HERO_ADULT_STUDY_PATH, isDeepStudyTier, usesRealisticMedia } from '../data/deepStudyData';
import { AGE_GROUPS, BADGE_DEFINITIONS, BIBLE_STORIES } from '../data/scriptureData';
import { ChildProfile, GuidedTopic, QuestPathStep } from '../types/quest';
import {
  buildQuestPathSteps,
  getEffectiveStreak,
  getNextRecommendedStep,
  hasCompletedToday,
} from '../utils/questLogic';
import { PWAInstallButton } from './PWAInstallButton';
import { StoryArtwork } from './StorySvgArt';
import { TopicExplorerSection } from './TopicExplorerSection';

interface LearningPathViewProps {
  child: ChildProfile;
  musicEnabled: boolean;
  onToggleMusic: () => void;
  onLaunchStep: (step: QuestPathStep) => void;
  onChangeStartStep: (stepId: string) => void;
  onSelectTopic: (topic: GuidedTopic) => void;
  onOpenTutorial: () => void;
}

export const LearningPathView: React.FC<LearningPathViewProps> = ({
  child,
  musicEnabled,
  onToggleMusic,
  onLaunchStep,
  onChangeStartStep,
  onSelectTopic,
  onOpenTutorial,
}) => {
  const ageMeta = AGE_GROUPS[child.ageGroup];
  const steps = buildQuestPathSteps(child.ageGroup);
  const nextStep =
    getNextRecommendedStep(steps, child.completedStepIds, child.preferredStartStepId) ?? steps[0];
  const effectiveStreak = getEffectiveStreak(child);
  const doneToday = hasCompletedToday(child);
  const isDeepTier = isDeepStudyTier(child.ageGroup);
  const storySteps = steps.filter((s) => s.type === 'story');

  const oldTestamentSteps = steps.filter((s) => s.section === 'Part 1');
  const newTestamentSteps = steps.filter((s) => s.section === 'Part 2');

  const renderStepNode = (step: QuestPathStep, indexInSection: number) => {
    const isCompleted = child.completedStepIds.includes(step.id);
    const isRecommended = nextStep?.id === step.id;
    const isStartingPoint = child.preferredStartStepId === step.id;
    const isStory = step.type === 'story';
    const storyData = isStory ? BIBLE_STORIES.find((s) => s.id === step.targetId) : undefined;
    const isEven = indexInSection % 2 === 1;

    return (
      <div
        key={step.id}
        className={`flex flex-col ${isEven ? 'md:items-end' : 'md:items-start'}`}
      >
        <div
          className={`w-full md:w-[86%] rounded-2xl border p-4 sm:p-5 transition-all hover:shadow-md flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5 ${
            isRecommended
              ? 'bg-white border-blue-600 ring-2 ring-blue-600/20 shadow-sm'
              : isCompleted
                ? 'bg-white border-emerald-200'
                : 'bg-white border-[#E6DFD3]'
          }`}
        >
          {/* Step Number / Thumbnail */}
          <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden shrink-0 border border-[#E6DFD3] bg-[#FAF7F0] flex items-center justify-center">
            {isStory && storyData ? (
              <StoryArtwork
                imageUrl={storyData.imageUrl}
                svgTheme={storyData.svgTheme}
                storyId={storyData.id}
                ageGroup={child.ageGroup}
                compact
                alt={storyData.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-amber-50 flex flex-col items-center justify-center text-amber-800">
                <ScrollText className="w-7 h-7" aria-hidden="true" />
              </div>
            )}
          </div>

          {/* Step Details */}
          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500 tabular-nums">
              <span className="font-mono font-semibold text-stone-700">
                Step {step.stepNumber}
              </span>
              <span aria-hidden="true">·</span>
              <span>{step.realm}</span>
              <span aria-hidden="true">·</span>
              <span>{isStory ? 'Audio & Story' : 'Scripture Memory'}</span>
              {isCompleted ? (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Completed</span>
                  </span>
                </>
              ) : isRecommended ? (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-blue-700">
                    <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Up Next</span>
                  </span>
                </>
              ) : null}
            </div>
            <h3 className="font-display text-lg sm:text-xl font-semibold text-stone-900 truncate">
              {step.title}
            </h3>
            <p className="text-sm text-stone-600 truncate">
              {step.subtitle} ·{' '}
              <span className="font-mono font-semibold text-amber-700 tabular-nums">
                +{step.starsReward} stars
              </span>
            </p>
          </div>

          {/* Explicit Actions (non-nested buttons) */}
          <div className="shrink-0 flex flex-wrap sm:flex-col items-center sm:items-end gap-2">
            <button
              type="button"
              onClick={() => onLaunchStep(step)}
              className="min-h-[42px] px-4 py-2 rounded-xl bg-blue-700 text-white text-xs sm:text-sm font-semibold hover:bg-blue-800 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
              <span>{isCompleted ? 'Review' : 'Open Lesson'}</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeStartStep(step.id)}
              aria-pressed={isStartingPoint}
              className={`min-h-[34px] px-3 py-1 rounded-lg border text-xs font-semibold transition-colors whitespace-nowrap ${
                isStartingPoint
                  ? 'border-blue-600 bg-blue-50 text-blue-800'
                  : 'border-[#DCD4C6] bg-[#FAF7F0] text-stone-700 hover:bg-[#EFEAE0]'
              }`}
            >
              {isStartingPoint ? 'Starting Point ✓' : 'Start Here'}
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Hero Split Banner */}
      <section className="rounded-3xl border border-[#E6DFD3] bg-white overflow-hidden shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <p className="text-sm font-medium text-stone-600">
                {ageMeta.label} ({ageMeta.ageRange}) · {ageMeta.readingLevel} ·{' '}
                {child.preferredTranslation} Bible
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-stone-900 leading-tight">
                Welcome back to the Quest Path, {child.name}
              </h1>
              <p className="text-base text-stone-600 max-w-xl leading-relaxed">
                Follow the winding trail through Scripture. Listen to narrated Bible stories,
                tap hidden discoveries, build memory verses, and keep your daily streak alive.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                {nextStep && (
                  <button
                    type="button"
                    onClick={() => onLaunchStep(nextStep)}
                    className="min-h-[48px] px-6 py-3 rounded-xl bg-blue-700 text-white text-sm sm:text-base font-semibold hover:bg-blue-800 transition-colors inline-flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                  >
                    <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                    <span>
                      Continue Step {nextStep.stepNumber}: {nextStep.title}
                    </span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={onToggleMusic}
                  aria-pressed={musicEnabled}
                  className={`min-h-[48px] px-4 py-3 rounded-xl border text-sm font-semibold transition-colors inline-flex items-center gap-2 whitespace-nowrap ${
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
                  <span>{musicEnabled ? 'Quest Music: On' : 'Play Quest Music'}</span>
                </button>

                <button
                  type="button"
                  onClick={onOpenTutorial}
                  className="min-h-[48px] px-4 py-3 rounded-xl border border-[#DCD4C6] bg-white text-stone-700 text-sm font-semibold hover:bg-stone-50 transition-colors inline-flex items-center gap-2 whitespace-nowrap"
                >
                  <HelpCircle className="w-4 h-4 text-blue-700" aria-hidden="true" />
                  <span>How to Play</span>
                </button>

                <PWAInstallButton />
              </div>

              {/* Start Anywhere Selector */}
              <div className="rounded-2xl border border-[#E6DFD3] bg-[#FAF7F0] p-3.5 space-y-1.5 min-w-0">
                <label
                  htmlFor="quest-start-step-select"
                  className="block text-xs font-bold text-stone-700"
                >
                  Start Journey Anywhere
                </label>
                <select
                  id="quest-start-step-select"
                  value={child.preferredStartStepId ?? 'step-1'}
                  onChange={(e) => onChangeStartStep(e.target.value)}
                  className="w-full min-w-0 min-h-[42px] px-3 py-1.5 rounded-xl border border-[#D6CEC0] bg-white text-xs sm:text-sm font-medium text-stone-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  {storySteps.map((s) => (
                    <option key={s.id} value={s.id}>
                      Step {s.stepNumber}: {s.title} ({s.subtitle.split(' · ')[0]})
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 min-h-[220px] lg:min-h-full relative">
            <img
              src={
                usesRealisticMedia(child.ageGroup)
                  ? HERO_ADULT_STUDY_PATH
                  : '/src/assets/images/hero_quest_landscape_1795987246976.jpg'
              }
              alt={
                usesRealisticMedia(child.ageGroup)
                  ? 'Adult learners reading an open Bible and ancient map together in sunlit study room'
                  : 'Winding cobblestone path through sunlit pastures'
              }
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 4-Column Progress KPI Strip */}
      <section
        aria-label="Learner progress summary"
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <div className="rounded-2xl border border-[#E6DFD3] bg-white p-5">
          <p className="text-xs font-semibold text-stone-500">Daily Streak</p>
          <p className="mt-1 text-2xl font-bold text-orange-700 tabular-nums inline-flex items-center gap-1.5">
            <Flame className="w-5 h-5 text-orange-600" aria-hidden="true" />
            {effectiveStreak} {effectiveStreak === 1 ? 'day' : 'days'}
          </p>
          <p className="mt-1 text-xs text-stone-500">
            {doneToday ? 'Completed today · Best ' : 'Complete 1 lesson today · Best '}
            <span className="tabular-nums">{child.longestStreak}d</span>
          </p>
        </div>
        <div className="rounded-2xl border border-[#E6DFD3] bg-white p-5">
          <p className="text-xs font-semibold text-stone-500">Path Milestones</p>
          <p className="mt-1 text-2xl font-bold text-stone-900 tabular-nums">
            {child.completedStepIds.length} / {steps.length}
          </p>
          <p className="mt-1 text-xs text-stone-500">
            {child.completedStoryIds.length} stories · {child.masteredVerseIds.length} verses
          </p>
        </div>
        <div className="rounded-2xl border border-[#E6DFD3] bg-white p-5">
          <p className="text-xs font-semibold text-stone-500">Quest Stars</p>
          <p className="mt-1 text-2xl font-bold text-amber-700 tabular-nums inline-flex items-center gap-1.5">
            <Star className="w-5 h-5 fill-amber-400 text-amber-500" aria-hidden="true" />
            {child.stars}
          </p>
          <p className="mt-1 text-xs text-stone-500 tabular-nums">
            {child.minutesLearned} minutes learned
          </p>
        </div>
        <div className="rounded-2xl border border-[#E6DFD3] bg-white p-5">
          <p className="text-xs font-semibold text-stone-500">Badges Unlocked</p>
          <p className="mt-1 text-2xl font-bold text-stone-900 tabular-nums">
            {child.earnedBadgeIds.length} / {BADGE_DEFINITIONS.length}
          </p>
          <p className="mt-1 text-xs text-stone-500">
            Active translation: {child.preferredTranslation}
          </p>
        </div>
      </section>

      {/* Topic Explorer Prominent for Teens & Adults */}
      {isDeepTier && (
        <TopicExplorerSection child={child} onSelectTopic={onSelectTopic} />
      )}

      {/* Old Testament Trail */}
      <section aria-labelledby="ot-trail-heading" className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E6DFD3] pb-3">
          <div className="flex items-center gap-2.5">
            <BookOpen className="w-5 h-5 text-emerald-700" aria-hidden="true" />
            <h2 id="ot-trail-heading" className="font-display text-2xl font-bold text-stone-900">
              Part 1: Old Testament Covenant Trail
            </h2>
          </div>
          <p className="text-sm text-stone-600">
            Creation Garden &amp; Shepherd Fields · Genesis to Daniel · Start any step out of
            sequence
          </p>
        </div>

        <div className="rounded-3xl bg-[#EFF6F3] border border-[#D7E7DF] p-5 sm:p-8 space-y-4">
          {oldTestamentSteps.map((step, idx) => renderStepNode(step, idx))}
        </div>
      </section>

      {/* New Testament Way */}
      <section aria-labelledby="nt-trail-heading" className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E6DFD3] pb-3">
          <div className="flex items-center gap-2.5">
            <Compass className="w-5 h-5 text-blue-700" aria-hidden="true" />
            <h2 id="nt-trail-heading" className="font-display text-2xl font-bold text-stone-900">
              Part 2: New Testament Gospel Way
            </h2>
          </div>
          <p className="text-sm text-stone-600">
            Galilee Shores &amp; Letters of Grace · Gospels &amp; Ephesians
          </p>
        </div>

        <div className="rounded-3xl bg-[#EEF5FB] border border-[#D4E3F3] p-5 sm:p-8 space-y-4">
          {newTestamentSteps.map((step, idx) => renderStepNode(step, idx))}
        </div>
      </section>

      {!isDeepTier && (
        <TopicExplorerSection child={child} onSelectTopic={onSelectTopic} />
      )}
    </div>
  );
};
