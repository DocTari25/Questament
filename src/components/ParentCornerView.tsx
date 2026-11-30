import React, { useState } from 'react';
import {
  Award,
  BookOpen,
  Flame,
  Lock,
  Plus,
  ScrollText,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { AGE_GROUPS, TRANSLATIONS } from '../data/scriptureData';
import { AgeGroupId, ChildProfile, TranslationCode } from '../types/quest';
import { ageToAgeGroup, computeParentSummary } from '../utils/questLogic';

interface ParentCornerViewProps {
  childrenList: ChildProfile[];
  activeChild: ChildProfile;
  parentLockEnabled: boolean;
  onToggleParentLock: (enabled: boolean) => void;
  onSelectChild: (childId: string) => void;
  onUpdateChildSettings: (
    childId: string,
    updates: { age: number; ageGroup: AgeGroupId; preferredTranslation: TranslationCode }
  ) => void;
  onAddLearner: (
    name: string,
    age: number,
    ageGroup: AgeGroupId,
    translation: TranslationCode,
    preferredStartStepId?: string
  ) => void;
}

const ALL_GROUP_ORDER: AgeGroupId[] = [
  'littles',
  'explorers',
  'builders',
  'scholars',
  'teens',
  'adult-beginner',
  'adult-intermediate',
  'adult-advanced',
];

export const ParentCornerView: React.FC<ParentCornerViewProps> = ({
  childrenList,
  activeChild,
  parentLockEnabled,
  onToggleParentLock,
  onSelectChild,
  onUpdateChildSettings,
  onAddLearner,
}) => {
  const [isGateUnlocked, setIsGateUnlocked] = useState(!parentLockEnabled);
  const [gateInput, setGateInput] = useState('');
  const [gateError, setGateError] = useState('');

  // Add learner form state
  const [showAddForm, setShowAddForm] = useState(false);
  const [newName, setNewName] = useState('');
  const [newTrack, setNewTrack] = useState<'early-kids' | 'tweens' | 'teens' | 'adults'>('tweens');
  const [newAge, setNewAge] = useState(9);
  const [newAdultLevel, setNewAdultLevel] = useState<
    'adult-beginner' | 'adult-intermediate' | 'adult-advanced'
  >('adult-beginner');
  const [newTranslation, setNewTranslation] = useState<TranslationCode>('ESV');
  const [formError, setFormError] = useState('');

  const summary = computeParentSummary(activeChild);
  const ageMeta = AGE_GROUPS[activeChild.ageGroup];

  if (parentLockEnabled && !isGateUnlocked) {
    return (
      <div className="max-w-lg mx-auto px-4 py-14">
        <div className="rounded-3xl border border-[#E6DFD3] bg-white p-8 space-y-5 text-center">
          <div className="w-12 h-12 rounded-2xl bg-stone-100 text-stone-700 flex items-center justify-center mx-auto">
            <Lock className="w-6 h-6" aria-hidden="true" />
          </div>
          <div className="space-y-1.5">
            <h1 className="font-display text-2xl font-bold text-stone-900">
              Parent Corner Check
            </h1>
            <p className="text-sm text-stone-600">
              Grown-ups only: solve this quick check to view progress reports and settings.
            </p>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (gateInput.trim() === '12') {
                setGateError('');
                setIsGateUnlocked(true);
              } else {
                setGateError('Please enter 12 (7 + 5) to open Parent Corner.');
              }
            }}
            className="space-y-4 text-left"
          >
            <div>
              <label
                htmlFor="parent-math-check"
                className="block text-sm font-semibold text-stone-700 mb-1"
              >
                What is 7 + 5?
              </label>
              <input
                id="parent-math-check"
                type="text"
                inputMode="numeric"
                value={gateInput}
                onChange={(e) => setGateInput(e.target.value)}
                placeholder="Enter answer"
                className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-[#D6CEC0] bg-[#FAF7F0] text-stone-900"
              />
            </div>
            {gateError && (
              <p role="alert" className="text-sm font-medium text-red-700">
                {gateError}
              </p>
            )}
            <button
              type="submit"
              className="w-full min-h-[46px] px-5 py-2.5 rounded-xl bg-stone-900 text-white text-sm font-semibold hover:bg-stone-800"
            >
              Unlock Parent Corner
            </button>
          </form>
        </div>
      </div>
    );
  }

  const handleAddLearnerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newName.trim();
    if (!trimmed) {
      setFormError('Please enter a first name.');
      return;
    }

    let resolvedAge = newAge;
    let resolvedGroup: AgeGroupId;

    if (newTrack === 'early-kids') {
      if (newAge < 3 || newAge > 7) {
        setFormError('Ages 3–7 track age must be between 3 and 7.');
        return;
      }
      resolvedGroup = ageToAgeGroup(newAge);
    } else if (newTrack === 'tweens') {
      if (newAge < 8 || newAge > 12) {
        setFormError('Ages 8–12 track age must be between 8 and 12.');
        return;
      }
      resolvedGroup = ageToAgeGroup(newAge);
    } else if (newTrack === 'teens') {
      if (newAge < 13 || newAge > 17) {
        setFormError('Teens track age must be between 13 and 17.');
        return;
      }
      resolvedGroup = 'teens';
    } else {
      resolvedAge = 30;
      resolvedGroup = newAdultLevel;
    }

    setFormError('');
    onAddLearner(trimmed, resolvedAge, resolvedGroup, newTranslation);
    setNewName('');
    setShowAddForm(false);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E6DFD3] pb-5">
        <div className="space-y-1.5">
          <p className="text-sm font-medium text-stone-600">
            Family &amp; Personal Oversight · Ages 3–7, Ages 8–12, Teens &amp; Adults
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-stone-900">
            Parent &amp; Learner Progress Dashboard
          </h1>
          <p className="text-base text-stone-600 max-w-2xl">
            Monitor daily streaks, Old &amp; New Testament mastery, scripture memory progress,
            and adjust study tracks or Bible translations for any family member.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 self-start">
          <button
            type="button"
            onClick={() => {
              const next = !parentLockEnabled;
              onToggleParentLock(next);
              if (next) setIsGateUnlocked(true);
            }}
            className="min-h-[44px] px-4 py-2 rounded-xl border border-[#DCD4C6] bg-white text-stone-700 text-xs sm:text-sm font-semibold hover:bg-stone-50 inline-flex items-center gap-2 whitespace-nowrap"
          >
            <ShieldCheck className="w-4 h-4 text-blue-700" aria-hidden="true" />
            <span>Parent Lock: {parentLockEnabled ? 'On' : 'Off'}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowAddForm((prev) => !prev)}
            className="min-h-[44px] px-4 py-2 rounded-xl bg-blue-700 text-white text-xs sm:text-sm font-semibold hover:bg-blue-800 inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>{showAddForm ? 'Cancel' : 'Add Learner Profile'}</span>
          </button>
        </div>
      </div>

      {/* Add Learner Drawer */}
      {showAddForm && (
        <form
          onSubmit={handleAddLearnerSubmit}
          className="rounded-2xl border border-[#E6DFD3] bg-white p-6 space-y-4"
        >
          <h2 className="font-display text-xl font-bold text-stone-900">
            Add a Kid, Teen, or Adult Profile
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label
                htmlFor="parent-add-name"
                className="block text-sm font-semibold text-stone-700 mb-1"
              >
                First Name
              </label>
              <input
                id="parent-add-name"
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="e.g. Samuel"
                className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-[#D6CEC0] bg-[#FAF7F0] text-stone-900"
              />
            </div>

            <div>
              <label
                htmlFor="parent-add-track"
                className="block text-sm font-semibold text-stone-700 mb-1"
              >
                Track
              </label>
              <select
                id="parent-add-track"
                value={newTrack}
                onChange={(e) => {
                  const val = e.target.value as 'early-kids' | 'tweens' | 'teens' | 'adults';
                  setNewTrack(val);
                  if (val === 'early-kids') setNewAge(6);
                  if (val === 'tweens') setNewAge(9);
                  if (val === 'teens') setNewAge(15);
                  if (val === 'adults') setNewAge(30);
                }}
                className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-[#D6CEC0] bg-[#FAF7F0] text-stone-900"
              >
                <option value="early-kids">Early Kids (Ages 3–7)</option>
                <option value="tweens">Kids &amp; Tweens (Ages 8–12)</option>
                <option value="teens">Teens (Ages 13–17)</option>
                <option value="adults">Adults (18+)</option>
              </select>
            </div>

            {newTrack !== 'adults' ? (
              <div>
                <label
                  htmlFor="parent-add-age"
                  className="block text-sm font-semibold text-stone-700 mb-1"
                >
                  Age
                </label>
                <input
                  id="parent-add-age"
                  type="number"
                  min={newTrack === 'early-kids' ? 3 : newTrack === 'tweens' ? 8 : 13}
                  max={newTrack === 'early-kids' ? 7 : newTrack === 'tweens' ? 12 : 17}
                  value={newAge}
                  onChange={(e) => setNewAge(Number(e.target.value))}
                  className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-[#D6CEC0] bg-[#FAF7F0] text-stone-900 tabular-nums"
                />
                <p className="text-xs text-stone-500 mt-1">
                  Tier: {AGE_GROUPS[ageToAgeGroup(newAge)].label}
                </p>
              </div>
            ) : (
              <div>
                <label
                  htmlFor="parent-add-adult-level"
                  className="block text-sm font-semibold text-stone-700 mb-1"
                >
                  Adult Level
                </label>
                <select
                  id="parent-add-adult-level"
                  value={newAdultLevel}
                  onChange={(e) =>
                    setNewAdultLevel(
                      e.target.value as
                        | 'adult-beginner'
                        | 'adult-intermediate'
                        | 'adult-advanced'
                    )
                  }
                  className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-[#D6CEC0] bg-[#FAF7F0] text-stone-900"
                >
                  <option value="adult-beginner">Beginning</option>
                  <option value="adult-intermediate">Intermediate</option>
                  <option value="adult-advanced">Advanced</option>
                </select>
              </div>
            )}

            <div>
              <label
                htmlFor="parent-add-trans"
                className="block text-sm font-semibold text-stone-700 mb-1"
              >
                Default Translation
              </label>
              <select
                id="parent-add-trans"
                value={newTranslation}
                onChange={(e) => setNewTranslation(e.target.value as TranslationCode)}
                className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-[#D6CEC0] bg-[#FAF7F0] text-stone-900"
              >
                {TRANSLATIONS.map((t) => (
                  <option key={t.code} value={t.code}>
                    {t.code} — {t.fullName}
                  </option>
                ))}
              </select>
            </div>
          </div>
          {formError && (
            <p role="alert" className="text-sm font-medium text-red-700">
              {formError}
            </p>
          )}
          <div className="flex justify-end">
            <button
              type="submit"
              className="min-h-[44px] px-5 py-2 rounded-xl bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800"
            >
              Create Learner Profile
            </button>
          </div>
        </form>
      )}

      {/* Learner Selector Tabs */}
      <section aria-label="Select learner to inspect" className="space-y-3">
        <h2 className="text-sm font-bold text-stone-700">Viewing Progress For:</h2>
        <div className="flex flex-wrap gap-2.5">
          {childrenList.map((child) => {
            const active = child.id === activeChild.id;
            const tier = AGE_GROUPS[child.ageGroup];
            return (
              <button
                key={child.id}
                type="button"
                onClick={() => onSelectChild(child.id)}
                className={`min-h-[48px] px-4 py-2 rounded-2xl border text-left transition-colors inline-flex items-center gap-3 ${
                  active
                    ? 'bg-white border-blue-600 ring-1 ring-blue-600'
                    : 'bg-white border-[#E6DFD3] hover:bg-stone-50'
                }`}
              >
                <span
                  className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-white shrink-0"
                  style={{ backgroundColor: child.avatarColor }}
                  aria-hidden="true"
                >
                  {child.avatarInitial}
                </span>
                <div>
                  <p className="text-sm font-bold text-stone-900">{child.name}</p>
                  <p className="text-xs text-stone-500">{tier.label}</p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 4-Column Metric Overview */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-[#E6DFD3] bg-white p-5">
          <div className="flex items-center justify-between text-stone-500">
            <span className="text-xs font-semibold">Daily Streak</span>
            <Flame className="w-4 h-4 text-orange-600" aria-hidden="true" />
          </div>
          <p className="mt-2 text-3xl font-bold text-orange-700 tabular-nums">
            {summary.effectiveStreak} {summary.effectiveStreak === 1 ? 'day' : 'days'}
          </p>
          <p className="mt-1 text-xs text-stone-500 tabular-nums">
            {summary.completedToday ? 'Active today' : 'Pending today'} · Best{' '}
            {summary.longestStreak}d
          </p>
        </div>

        <div className="rounded-2xl border border-[#E6DFD3] bg-white p-5">
          <div className="flex items-center justify-between text-stone-500">
            <span className="text-xs font-semibold">Bible Stories</span>
            <BookOpen className="w-4 h-4 text-blue-700" aria-hidden="true" />
          </div>
          <p className="mt-2 text-3xl font-bold text-stone-900 tabular-nums">
            {summary.completedStories} / {summary.totalStories}
          </p>
          <p className="mt-1 text-xs text-stone-500 tabular-nums">
            {summary.overallCompletionPct}% overall mastery
          </p>
        </div>

        <div className="rounded-2xl border border-[#E6DFD3] bg-white p-5">
          <div className="flex items-center justify-between text-stone-500">
            <span className="text-xs font-semibold">Memory Verses</span>
            <ScrollText className="w-4 h-4 text-amber-700" aria-hidden="true" />
          </div>
          <p className="mt-2 text-3xl font-bold text-stone-900 tabular-nums">
            {summary.masteredVerses} / {summary.totalVerses}
          </p>
          <p className="mt-1 text-xs text-stone-500 tabular-nums">
            {activeChild.minutesLearned} mins learned
          </p>
        </div>

        <div className="rounded-2xl border border-[#E6DFD3] bg-white p-5">
          <div className="flex items-center justify-between text-stone-500">
            <span className="text-xs font-semibold">Rewards Earned</span>
            <Award className="w-4 h-4 text-amber-600" aria-hidden="true" />
          </div>
          <p className="mt-2 text-3xl font-bold text-stone-900 tabular-nums">
            {summary.badgesEarned} / {summary.badgesTotal}
          </p>
          <p className="mt-1 text-xs text-stone-500 tabular-nums inline-flex items-center gap-1">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" aria-hidden="true" />
            {activeChild.stars} total stars
          </p>
        </div>
      </section>

      {/* Two-Column Breakdown: Testament Balance + Curriculum Settings */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-6">
          <div className="rounded-3xl border border-[#E6DFD3] bg-white p-6 space-y-5">
            <h2 className="font-display text-xl font-bold text-stone-900">
              Biblical Literacy by Testament
            </h2>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <div className="flex justify-between text-sm font-semibold text-stone-800">
                  <span>Old Testament (Genesis – Daniel)</span>
                  <span className="tabular-nums">
                    {summary.oldTestamentStoriesDone} / {summary.oldTestamentStoriesTotal} stories
                  </span>
                </div>
                <div className="h-3 rounded-full bg-[#EFEAE0] overflow-hidden">
                  <div
                    className="h-full bg-emerald-600 rounded-full transition-all"
                    style={{
                      width: `${Math.round(
                        (summary.oldTestamentStoriesDone /
                          Math.max(1, summary.oldTestamentStoriesTotal)) *
                          100
                      )}%`,
                    }}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-sm font-semibold text-stone-800">
                  <span>New Testament (Gospels &amp; Epistles)</span>
                  <span className="tabular-nums">
                    {summary.newTestamentStoriesDone} / {summary.newTestamentStoriesTotal} stories
                  </span>
                </div>
                <div className="h-3 rounded-full bg-[#EFEAE0] overflow-hidden">
                  <div
                    className="h-full bg-blue-600 rounded-full transition-all"
                    style={{
                      width: `${Math.round(
                        (summary.newTestamentStoriesDone /
                          Math.max(1, summary.newTestamentStoriesTotal)) *
                          100
                      )}%`,
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-[#E6DFD3] bg-white p-6 space-y-4">
            <h2 className="font-display text-xl font-bold text-stone-900">
              Recent Activity for {activeChild.name}
            </h2>
            {activeChild.activityLog.length === 0 ? (
              <p className="text-sm text-stone-500">
                No completed lessons yet. Choose any passage or topic on the Quest Path to begin!
              </p>
            ) : (
              <ul className="divide-y divide-[#F1ECE2]">
                {activeChild.activityLog.slice(0, 8).map((entry) => (
                  <li key={entry.id} className="py-3 flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold text-stone-900">{entry.title}</p>
                      <p className="text-xs text-stone-500">
                        {entry.detail} · {entry.timestamp}
                      </p>
                    </div>
                    <span className="text-xs font-mono font-semibold text-amber-700 tabular-nums shrink-0">
                      +{entry.starsEarned} stars
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-3xl border border-[#E6DFD3] bg-white p-6 space-y-5">
          <div className="space-y-1">
            <h2 className="font-display text-xl font-bold text-stone-900">
              Curriculum Settings for {activeChild.name}
            </h2>
            <p className="text-sm text-stone-600">
              Switch between Early Kids (3–7), Ages 8–12 (Kingdom Builders &amp; Middle Readers),
              Teens (13–17), or Adult Beginning / Intermediate / Advanced study levels anytime.
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <label
                htmlFor="parent-edit-tier"
                className="block text-sm font-semibold text-stone-700 mb-1"
              >
                Study Level / Age Track
              </label>
              <select
                id="parent-edit-tier"
                value={activeChild.ageGroup}
                onChange={(e) => {
                  const nextGroup = e.target.value as AgeGroupId;
                  const defaultAgeMap: Record<AgeGroupId, number> = {
                    littles: 4,
                    explorers: 6,
                    builders: 9,
                    scholars: 11,
                    teens: 15,
                    'adult-beginner': 28,
                    'adult-intermediate': 36,
                    'adult-advanced': 44,
                  };
                  onUpdateChildSettings(activeChild.id, {
                    age: defaultAgeMap[nextGroup],
                    ageGroup: nextGroup,
                    preferredTranslation: activeChild.preferredTranslation,
                  });
                }}
                className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-[#D6CEC0] bg-[#FAF7F0] text-stone-900"
              >
                {ALL_GROUP_ORDER.map((groupId) => {
                  const g = AGE_GROUPS[groupId];
                  return (
                    <option key={groupId} value={groupId}>
                      {g.label} ({g.ageRange})
                    </option>
                  );
                })}
              </select>
              <p className="mt-1.5 text-xs text-stone-500">
                Active tier: <span className="font-semibold">{ageMeta.label}</span> ·{' '}
                {ageMeta.readingLevel}
              </p>
            </div>

            <div>
              <label
                htmlFor="parent-edit-translation"
                className="block text-sm font-semibold text-stone-700 mb-1"
              >
                Preferred Bible Translation
              </label>
              <select
                id="parent-edit-translation"
                value={activeChild.preferredTranslation}
                onChange={(e) =>
                  onUpdateChildSettings(activeChild.id, {
                    age: activeChild.age,
                    ageGroup: activeChild.ageGroup,
                    preferredTranslation: e.target.value as TranslationCode,
                  })
                }
                className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-[#D6CEC0] bg-[#FAF7F0] text-stone-900"
              >
                {TRANSLATIONS.map((t) => (
                  <option key={t.code} value={t.code}>
                    {t.code} — {t.fullName}
                  </option>
                ))}
              </select>
              <p className="mt-1.5 text-xs text-stone-500">
                All 5 translations (ESV, NIV, NRSVUe, NASB, MSG) remain available in every
                lesson.
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-[#EAE3D5] space-y-1.5">
            <p className="text-xs font-bold text-stone-700">Translations Explored</p>
            <p className="text-sm text-stone-600">
              {activeChild.name} has read Scripture in{' '}
              <span className="font-semibold text-stone-900">
                {activeChild.translationsExplored.join(', ')}
              </span>
              .
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
