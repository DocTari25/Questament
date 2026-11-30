import React, { useState } from 'react';
import { ArrowRight, Flame, HelpCircle, Plus, Star } from 'lucide-react';
import { HERO_ADULT_STUDY_PATH, usesRealisticMedia } from '../data/deepStudyData';
import { AGE_GROUPS, BIBLE_STORIES, TRANSLATIONS } from '../data/scriptureData';
import { AgeGroupId, ChildProfile, TranslationCode } from '../types/quest';
import { ageToAgeGroup, getEffectiveStreak, hasCompletedToday } from '../utils/questLogic';
import { PWAInstallButton } from './PWAInstallButton';

interface WelcomeScreenProps {
  childrenList: ChildProfile[];
  activeChildId: string;
  onSelectChild: (childId: string) => void;
  onAddLearner: (
    name: string,
    age: number,
    ageGroup: AgeGroupId,
    translation: TranslationCode,
    preferredStartStepId?: string
  ) => void;
  onOpenTutorial: () => void;
}

const AVATAR_COLORS = ['#2563EB', '#059669', '#D97706', '#7C3AED', '#0D9488'];

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  childrenList,
  activeChildId,
  onSelectChild,
  onAddLearner,
  onOpenTutorial,
}) => {
  const [categoryFilter, setCategoryFilter] = useState<
    'All' | 'Ages 3–7' | 'Ages 8–12' | 'Teens' | 'Adults'
  >('All');
  const [showAddForm, setShowAddForm] = useState(childrenList.length === 0);
  const [name, setName] = useState('');
  const [learnerTrack, setLearnerTrack] = useState<
    'early-kids' | 'tweens' | 'teens' | 'adults'
  >('tweens');
  const [age, setAge] = useState(9);
  const [adultLevel, setAdultLevel] = useState<
    'adult-beginner' | 'adult-intermediate' | 'adult-advanced'
  >('adult-beginner');
  const [translation, setTranslation] = useState<TranslationCode>('ESV');
  const [startStepId, setStartStepId] = useState<string>('step-1');
  const [error, setError] = useState('');

  const filteredProfiles = childrenList.filter((profile) => {
    if (categoryFilter === 'All') return true;
    return AGE_GROUPS[profile.ageGroup].category === categoryFilter;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError('Please enter a first name.');
      return;
    }

    let resolvedAge = age;
    let resolvedGroup: AgeGroupId;

    if (learnerTrack === 'early-kids') {
      if (age < 3 || age > 7) {
        setError('For Ages 3–7, please enter an age from 3 to 7.');
        return;
      }
      resolvedGroup = ageToAgeGroup(age);
    } else if (learnerTrack === 'tweens') {
      if (age < 8 || age > 12) {
        setError('For Ages 8–12, please enter an age from 8 to 12.');
        return;
      }
      resolvedGroup = ageToAgeGroup(age);
    } else if (learnerTrack === 'teens') {
      if (age < 13 || age > 17) {
        setError('For Teens, please enter an age from 13 to 17.');
        return;
      }
      resolvedGroup = 'teens';
    } else {
      resolvedAge = Math.max(18, age < 18 ? 30 : age);
      resolvedGroup = adultLevel;
    }

    setError('');
    onAddLearner(trimmed, resolvedAge, resolvedGroup, translation, startStepId);
    setName('');
    setStartStepId('step-1');
    setShowAddForm(false);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F0] flex flex-col justify-center py-10 px-4 sm:px-8">
      <div className="max-w-6xl w-full mx-auto space-y-8">
        {/* Hero Greeting Banner */}
        <div className="relative overflow-hidden rounded-3xl border border-[#E6DFD3] bg-white shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-center space-y-4">
              <p className="text-sm font-semibold text-blue-800">
                Questament · Biblical Literacy &amp; Scripture Adventure for All Ages (3 to Adult)
              </p>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-900 leading-tight">
                {childrenList.length === 0
                  ? 'Create your profile to begin the Quest'
                  : 'Who is stepping onto the Quest Path today?'}
              </h1>
              <p className="text-base text-stone-600 max-w-xl leading-relaxed">
                Tailored for Early Kids (Ages 3–7), Kids &amp; Tweens (Ages 8–12), Teens
                (13–17), and Adults (Beginning, Intermediate, Advanced). Stories, audio
                narration, daily streaks, and scripture memory adapt automatically to your level.
              </p>
              <div className="pt-1 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={onOpenTutorial}
                  className="min-h-[42px] px-4 py-2 rounded-xl border border-[#DCD4C6] bg-[#FAF7F0] text-stone-800 text-sm font-semibold hover:bg-[#EFEAE0] transition-colors inline-flex items-center gap-2"
                >
                  <HelpCircle className="w-4 h-4 text-blue-700" aria-hidden="true" />
                  <span>How to Play</span>
                </button>
                <PWAInstallButton variant="compact" />
              </div>
            </div>
            <div className="lg:col-span-5 min-h-[220px] lg:min-h-full relative">
              {(() => {
                const activeProfile = childrenList.find((c) => c.id === activeChildId);
                const showRealisticHero =
                  (showAddForm && (learnerTrack === 'adults' || learnerTrack === 'teens')) ||
                  (!showAddForm && usesRealisticMedia(activeProfile?.ageGroup));
                return (
                  <img
                    src={
                      showRealisticHero
                        ? HERO_ADULT_STUDY_PATH
                        : '/src/assets/images/hero_quest_landscape_1795987246976.jpg'
                    }
                    alt={
                      showRealisticHero
                        ? 'Adult learners reading an open Bible and ancient map together'
                        : 'Sunlit cobblestone path winding through biblical green pastures'
                    }
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                );
              })()}
            </div>
          </div>
        </div>

        {/* Profile Grid & Category Filters */}
        <section aria-labelledby="choose-learner-heading" className="space-y-4">
          {childrenList.length > 0 && (
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-4">
                <h2
                  id="choose-learner-heading"
                  className="font-display text-2xl font-semibold text-stone-900"
                >
                  Your Learner Profiles
                </h2>

                {childrenList.length > 1 && (
                  <div
                    role="tablist"
                    aria-label="Filter profiles by age track"
                    className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#EDE6D8]"
                  >
                    {(['All', 'Ages 3–7', 'Ages 8–12', 'Teens', 'Adults'] as const).map((cat) => {
                      const active = categoryFilter === cat;
                      return (
                        <button
                          key={cat}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setCategoryFilter(cat)}
                          className={`min-h-[38px] px-3 py-1 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap ${
                            active
                              ? 'bg-white text-stone-900 shadow-xs'
                              : 'text-stone-600 hover:text-stone-900'
                          }`}
                        >
                          {cat}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => setShowAddForm((prev) => !prev)}
                className="min-h-[44px] px-4 py-2 rounded-xl border border-[#DCD4C6] bg-white text-stone-800 text-sm font-semibold hover:bg-stone-50 transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>{showAddForm ? 'Cancel' : 'Add Learner'}</span>
              </button>
            </div>
          )}

          {(childrenList.length === 0 || showAddForm) && (
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-[#E6DFD3] bg-white p-6 space-y-4"
            >
              <h2
                id={childrenList.length === 0 ? 'choose-learner-heading' : undefined}
                className="font-display text-xl font-semibold text-stone-900"
              >
                {childrenList.length === 0
                  ? 'Create Your Learner Profile'
                  : 'Create a Learner Profile'}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label
                    htmlFor="welcome-learner-name"
                    className="block text-sm font-semibold text-stone-700 mb-1"
                  >
                    First Name
                  </label>
                  <input
                    id="welcome-learner-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Lydia"
                    className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-[#D6CEC0] bg-[#FAF7F0] text-stone-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>

                <div>
                  <label
                    htmlFor="welcome-learner-track"
                    className="block text-sm font-semibold text-stone-700 mb-1"
                  >
                    Age Track
                  </label>
                  <select
                    id="welcome-learner-track"
                    value={learnerTrack}
                    onChange={(e) => {
                      const val = e.target.value as
                        | 'early-kids'
                        | 'tweens'
                        | 'teens'
                        | 'adults';
                      setLearnerTrack(val);
                      if (val === 'early-kids') {
                        setAge(6);
                        setTranslation('NIV');
                      }
                      if (val === 'tweens') {
                        setAge(9);
                        setTranslation('ESV');
                      }
                      if (val === 'teens') {
                        setAge(15);
                        setTranslation('ESV');
                      }
                      if (val === 'adults') {
                        setAge(30);
                        setTranslation('NIV');
                      }
                    }}
                    className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-[#D6CEC0] bg-[#FAF7F0] text-stone-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  >
                    <option value="early-kids">Early Kids (Ages 3–7)</option>
                    <option value="tweens">Kids &amp; Tweens (Ages 8–12)</option>
                    <option value="teens">Teens (Ages 13–17)</option>
                    <option value="adults">Adults (18+)</option>
                  </select>
                </div>

                {learnerTrack !== 'adults' ? (
                  <div>
                    <label
                      htmlFor="welcome-learner-age"
                      className="block text-sm font-semibold text-stone-700 mb-1"
                    >
                      Age
                    </label>
                    <input
                      id="welcome-learner-age"
                      type="number"
                      min={
                        learnerTrack === 'early-kids'
                          ? 3
                          : learnerTrack === 'tweens'
                            ? 8
                            : 13
                      }
                      max={
                        learnerTrack === 'early-kids'
                          ? 7
                          : learnerTrack === 'tweens'
                            ? 12
                            : 17
                      }
                      value={age}
                      onChange={(e) => setAge(Number(e.target.value))}
                      className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-[#D6CEC0] bg-[#FAF7F0] text-stone-900 focus:outline-none focus:ring-2 focus:ring-blue-600 tabular-nums"
                    />
                    <p className="text-xs text-stone-500 mt-1">
                      Tier: {AGE_GROUPS[ageToAgeGroup(age)].label} (
                      {AGE_GROUPS[ageToAgeGroup(age)].ageRange})
                    </p>
                  </div>
                ) : (
                  <div>
                    <label
                      htmlFor="welcome-adult-level"
                      className="block text-sm font-semibold text-stone-700 mb-1"
                    >
                      Adult Study Level
                    </label>
                    <select
                      id="welcome-adult-level"
                      value={adultLevel}
                      onChange={(e) =>
                        setAdultLevel(
                          e.target.value as
                            | 'adult-beginner'
                            | 'adult-intermediate'
                            | 'adult-advanced'
                        )
                      }
                      className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-[#D6CEC0] bg-[#FAF7F0] text-stone-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                    >
                      <option value="adult-beginner">Beginning (Foundations)</option>
                      <option value="adult-intermediate">Intermediate (Connections)</option>
                      <option value="adult-advanced">Advanced (Exegesis)</option>
                    </select>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="welcome-learner-translation"
                    className="block text-sm font-semibold text-stone-700 mb-1"
                  >
                    Bible Translation
                  </label>
                  <select
                    id="welcome-learner-translation"
                    value={translation}
                    onChange={(e) => setTranslation(e.target.value as TranslationCode)}
                    className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-[#D6CEC0] bg-[#FAF7F0] text-stone-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  >
                    {TRANSLATIONS.map((t) => (
                      <option key={t.code} value={t.code}>
                        {t.code} — {t.fullName}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="max-w-lg">
                <label
                  htmlFor="welcome-start-step"
                  className="block text-sm font-semibold text-stone-700 mb-1"
                >
                  Starting Passage (Begin Anywhere)
                </label>
                <select
                  id="welcome-start-step"
                  value={startStepId}
                  onChange={(e) => setStartStepId(e.target.value)}
                  className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-[#D6CEC0] bg-[#FAF7F0] text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  {[...BIBLE_STORIES]
                    .sort((a, b) => a.order - b.order)
                    .map((story, idx) => {
                      const stepNum = idx * 2 + 1;
                      return (
                        <option key={story.id} value={`step-${stepNum}`}>
                          Step {stepNum}: {story.bookReference} — {story.title}
                        </option>
                      );
                    })}
                </select>
              </div>
              {error && (
                <p role="alert" className="text-sm font-medium text-red-700">
                  {error}
                </p>
              )}
              <div className="flex justify-end">
                <button
                  type="submit"
                  className="min-h-[44px] px-5 py-2.5 rounded-xl bg-blue-700 text-white text-sm font-semibold hover:bg-blue-800 transition-colors"
                >
                  Save &amp; Start Quest
                </button>
              </div>
            </form>
          )}

          {childrenList.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {filteredProfiles.map((child, idx) => {
              const tier = AGE_GROUPS[child.ageGroup];
              const isCurrent = child.id === activeChildId;
              const badgeColor = child.avatarColor || AVATAR_COLORS[idx % AVATAR_COLORS.length];
              const streak = getEffectiveStreak(child);
              const doneToday = hasCompletedToday(child);

              return (
                <button
                  key={child.id}
                  type="button"
                  onClick={() => onSelectChild(child.id)}
                  className={`text-left rounded-2xl border bg-white p-6 transition-all hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 flex flex-col justify-between gap-5 ${
                    isCurrent ? 'border-blue-600 ring-1 ring-blue-600' : 'border-[#E6DFD3]'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span
                          className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl font-bold text-white shrink-0"
                          style={{ backgroundColor: badgeColor }}
                          aria-hidden="true"
                        >
                          {child.avatarInitial}
                        </span>
                        <div>
                          <h3 className="font-display text-xl font-bold text-stone-900">
                            {child.name}
                          </h3>
                          <p className="text-sm text-stone-600">
                            {tier.category === 'Adults' ? tier.label : `Age ${child.age} · ${tier.label}`}
                          </p>
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-stone-600 leading-relaxed">{tier.subtitle}</p>
                    <p className="text-xs text-stone-500 tabular-nums">
                      {tier.ageRange} · {child.preferredTranslation} ·{' '}
                      {child.completedStoryIds.length}{' '}
                      {child.completedStoryIds.length === 1 ? 'story' : 'stories'} ·{' '}
                      {child.earnedBadgeIds.length}{' '}
                      {child.earnedBadgeIds.length === 1 ? 'badge' : 'badges'}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#F0EAE0] flex items-center justify-between gap-2">
                    <div className="flex items-center gap-3 tabular-nums">
                      <span className="inline-flex items-center gap-1 text-sm font-semibold text-amber-700">
                        <Star className="w-4 h-4 fill-amber-400 text-amber-500" aria-hidden="true" />
                        {child.stars}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-orange-700">
                        <Flame className="w-4 h-4 text-orange-600" aria-hidden="true" />
                        {streak}d{doneToday ? ' ✓' : ''}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700">
                      Enter Path
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>
                </button>
              );
            })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
