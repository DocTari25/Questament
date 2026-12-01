import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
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
import { HERO_ADULT_STUDY_PATH, usesRealisticMedia } from '../data/deepStudyData';
import { AGE_GROUPS, BADGE_DEFINITIONS, BIBLE_STORIES } from '../data/scriptureData';
import { ChildProfile, QuestPathStep } from '../types/quest';
import {
  buildQuestPathSteps,
  getEffectiveStreak,
  getNextRecommendedStep,
  hasCompletedToday,
} from '../utils/questLogic';
import { PWAInstallButton } from './PWAInstallButton';
import { StoryArtwork } from './StorySvgArt';

interface LearningPathViewProps {
  child: ChildProfile;
  musicEnabled: boolean;
  onToggleMusic: () => void;
  onLaunchStep: (step: QuestPathStep) => void;
  onChangeStartStep: (stepId: string) => void;
  onOpenTutorial: () => void;
}

export const LearningPathView: React.FC<LearningPathViewProps> = ({
  child,
  musicEnabled,
  onToggleMusic,
  onLaunchStep,
  onChangeStartStep,
  onOpenTutorial,
}) => {
  const ageMeta = AGE_GROUPS[child.ageGroup];
  const steps = buildQuestPathSteps(child.ageGroup);
  const nextStep =
    getNextRecommendedStep(steps, child.completedStepIds, child.preferredStartStepId) ?? steps[0];
  const [selectedStepId, setSelectedStepId] = useState<string>(nextStep?.id ?? steps[0]?.id ?? '');

  useEffect(() => {
    const valid = steps.some((s) => s.id === selectedStepId);
    if (!valid) {
      setSelectedStepId(nextStep?.id ?? steps[0]?.id ?? '');
    }
  }, [child.id, nextStep?.id, selectedStepId, steps]);

  const effectiveStreak = getEffectiveStreak(child);
  const doneToday = hasCompletedToday(child);
  const storySteps = steps.filter((s) => s.type === 'story');

  const oldTestamentSteps = steps.filter((s) => s.section === 'Part 1');
  const newTestamentSteps = steps.filter((s) => s.section === 'Part 2');

  const otCompleted = oldTestamentSteps.filter((s) =>
    child.completedStepIds.includes(s.id)
  ).length;
  const ntCompleted = newTestamentSteps.filter((s) =>
    child.completedStepIds.includes(s.id)
  ).length;

  const selectedIndex = Math.max(
    0,
    steps.findIndex((s) => s.id === selectedStepId)
  );
  const activeStep = steps[selectedIndex] ?? nextStep ?? steps[0];

  const handleSelectStartStep = (stepId: string) => {
    onChangeStartStep(stepId);
    setSelectedStepId(stepId);
  };

  const renderSpotlightStep = (step: QuestPathStep) => {
    const isCompleted = child.completedStepIds.includes(step.id);
    const isRecommended = nextStep?.id === step.id;
    const isStartingPoint = child.preferredStartStepId === step.id;
    const isStory = step.type === 'story';
    const storyData = isStory ? BIBLE_STORIES.find((s) => s.id === step.targetId) : undefined;

    return (
      <div
        className={`rounded-2xl border p-5 sm:p-6 transition-all flex flex-col md:flex-row md:items-center gap-5 ${
          isRecommended
            ? 'bg-white border-blue-600 ring-2 ring-blue-600/15 shadow-xs'
            : isCompleted
              ? 'bg-white border-emerald-200'
              : 'bg-white border-[#E6DFD3]'
        }`}
      >
        <div className="relative w-full md:w-44 aspect-[4/3] rounded-xl overflow-hidden shrink-0 border border-[#E6DFD3] bg-[#FAF7F0] flex items-center justify-center">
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
            <div className="w-full h-full bg-amber-50 flex flex-col items-center justify-center text-amber-800 gap-1.5">
              <ScrollText className="w-9 h-9" aria-hidden="true" />
              <span className="text-xs font-semibold">Scripture Memory</span>
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500 tabular-nums">
            <span className="font-mono font-semibold text-blue-800">
              {step.section} · Step {step.stepNumber} of {steps.length}
            </span>
            <span aria-hidden="true">·</span>
            <span>{step.realm}</span>
            <span aria-hidden="true">·</span>
            <span>{isStory ? 'Passage & Study' : 'Scripture Memory'}</span>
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

          <h3 className="font-display text-2xl font-bold text-stone-900">{step.title}</h3>
          <p className="text-sm sm:text-base text-stone-600">
            {step.subtitle} ·{' '}
            <span className="font-mono font-semibold text-amber-700 tabular-nums">
              +{step.starsReward} stars
            </span>
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onLaunchStep(step)}
              className="min-h-[44px] px-5 py-2 rounded-xl bg-blue-700 text-white text-sm font-semibold hover:bg-blue-800 transition-colors inline-flex items-center gap-2 whitespace-nowrap"
            >
              <Play className="w-4 h-4 fill-current" aria-hidden="true" />
              <span>{isCompleted ? 'Review Lesson' : 'Open Lesson'}</span>
            </button>

            {isStory && (
              <button
                type="button"
                onClick={() => onChangeStartStep(step.id)}
                aria-pressed={isStartingPoint}
                className={`min-h-[44px] px-4 py-2 rounded-xl border text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                  isStartingPoint
                    ? 'border-blue-600 bg-blue-50 text-blue-800'
                    : 'border-[#DCD4C6] bg-[#FAF7F0] text-stone-700 hover:bg-[#EFEAE0]'
                }`}
              >
                {isStartingPoint ? 'Current Starting Point ✓' : 'Set as Starting Point'}
              </button>
            )}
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
                Begin anywhere along the biblical journey—select any lesson in the dropdown below
                or follow your personalized next milestone.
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
                  onChange={(e) => handleSelectStartStep(e.target.value)}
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
            {child.completedStoryIds.length} studies · {child.masteredVerseIds.length} verses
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

      {/* Dropdown-Driven Quest Path Lesson Explorer */}
      <section
        aria-labelledby="quest-path-lesson-heading"
        className="rounded-3xl border border-[#DFD7C8] bg-[#FAF7F0] p-6 sm:p-8 space-y-6"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E6DFD3] pb-5">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-blue-800 inline-flex items-center gap-1.5">
              <BookOpen className="w-4 h-4" aria-hidden="true" />
              <span>Focused Milestone Selector</span>
            </p>
            <h2
              id="quest-path-lesson-heading"
              className="font-display text-2xl sm:text-3xl font-bold text-stone-900"
            >
              Quest Path Lesson Selector
            </h2>
            <p className="text-sm text-stone-600">
              Choose any Old or New Testament milestone from the dropdown instead of browsing a
              long checklist.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 text-xs font-mono text-stone-600 tabular-nums shrink-0">
            <span className="px-3 py-1.5 rounded-xl bg-white border border-[#E6DFD3]">
              Part 1 (OT): {otCompleted}/{oldTestamentSteps.length}
            </span>
            <span className="px-3 py-1.5 rounded-xl bg-white border border-[#E6DFD3]">
              Part 2 (NT): {ntCompleted}/{newTestamentSteps.length}
            </span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="flex-1 min-w-0 space-y-1.5">
            <label
              htmlFor="quest-path-dropdown"
              className="block text-xs font-bold text-stone-700"
            >
              Select a Lesson on the Quest Path
            </label>
            <select
              id="quest-path-dropdown"
              value={activeStep?.id ?? ''}
              onChange={(e) => setSelectedStepId(e.target.value)}
              className="w-full min-w-0 min-h-[44px] px-3.5 py-2 rounded-xl border border-[#D6CEC0] bg-white text-sm font-medium text-stone-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              <optgroup label="Part 1: Old Testament Covenant Trail (Genesis to Daniel)">
                {oldTestamentSteps.map((s) => (
                  <option key={s.id} value={s.id}>
                    Step {s.stepNumber}: {s.title}
                    {child.completedStepIds.includes(s.id) ? ' ✓' : ''}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Part 2: New Testament Gospel Way (Gospels to Ephesians)">
                {newTestamentSteps.map((s) => (
                  <option key={s.id} value={s.id}>
                    Step {s.stepNumber}: {s.title}
                    {child.completedStepIds.includes(s.id) ? ' ✓' : ''}
                  </option>
                ))}
              </optgroup>
            </select>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              disabled={selectedIndex <= 0}
              onClick={() => {
                if (selectedIndex > 0) setSelectedStepId(steps[selectedIndex - 1].id);
              }}
              aria-label="Previous path step"
              className="min-h-[44px] px-3.5 py-2 rounded-xl border border-[#DCD4C6] bg-white text-xs font-semibold text-stone-700 hover:bg-stone-50 disabled:opacity-40 inline-flex items-center gap-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Prev</span>
            </button>
            <button
              type="button"
              disabled={selectedIndex >= steps.length - 1}
              onClick={() => {
                if (selectedIndex < steps.length - 1) setSelectedStepId(steps[selectedIndex + 1].id);
              }}
              aria-label="Next path step"
              className="min-h-[44px] px-3.5 py-2 rounded-xl border border-[#DCD4C6] bg-white text-xs font-semibold text-stone-700 hover:bg-stone-50 disabled:opacity-40 inline-flex items-center gap-1"
            >
              <span>Next</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {activeStep && renderSpotlightStep(activeStep)}
      </section>
    </div>
  );
};
