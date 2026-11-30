import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ageToAgeGroup,
  applyDailyStreak,
  buildQuestPathSteps,
  computeParentSummary,
  evaluateEarnedBadges,
  generateMemoryChallenge,
  getEffectiveStreak,
  getNextRecommendedStep,
  gradeMemoryChallenge,
  recordMemoryMastery,
  recordStoryCompletion,
} from './questLogic';
import { AGE_GROUPS, INITIAL_PERSISTED_STATE, MEMORY_VERSES } from '../data/scriptureData';
import { ChildProfile, TranslationCode } from '../types/quest';

function makeTestProfile(overrides: Partial<ChildProfile> = {}): ChildProfile {
  return {
    id: 'test-learner',
    name: 'Test Learner',
    age: 9,
    ageGroup: 'builders',
    preferredTranslation: 'ESV',
    avatarColor: '#2563EB',
    avatarInitial: 'T',
    completedStepIds: [],
    completedStoryIds: [],
    masteredVerseIds: [],
    translationsExplored: ['ESV'],
    earnedBadgeIds: [],
    stars: 0,
    minutesLearned: 0,
    streakDays: 0,
    longestStreak: 0,
    lastActiveDate: '',
    activityLog: [],
    ...overrides,
  };
}

test('ageToAgeGroup maps kids, teens, and adult levels across all ages', () => {
  assert.equal(ageToAgeGroup(3), 'littles');
  assert.equal(ageToAgeGroup(4), 'littles');
  assert.equal(ageToAgeGroup(5), 'explorers');
  assert.equal(ageToAgeGroup(7), 'explorers');
  assert.equal(ageToAgeGroup(8), 'builders');
  assert.equal(ageToAgeGroup(10), 'builders');
  assert.equal(ageToAgeGroup(11), 'scholars');
  assert.equal(ageToAgeGroup(12), 'scholars');
  assert.equal(ageToAgeGroup(13), 'teens');
  assert.equal(ageToAgeGroup(17), 'teens');
  assert.equal(ageToAgeGroup(24, 'adult-beginner'), 'adult-beginner');
  assert.equal(ageToAgeGroup(35, 'adult-intermediate'), 'adult-intermediate');
  assert.equal(ageToAgeGroup(50, 'adult-advanced'), 'adult-advanced');
});

test('buildQuestPathSteps generates sequential Part 1 and Part 2 milestones for Teens and Adults', () => {
  const teenSteps = buildQuestPathSteps('teens');
  const adultAdvSteps = buildQuestPathSteps('adult-advanced');

  assert.equal(teenSteps.length, 16);
  assert.equal(adultAdvSteps.length, 16);
  assert.equal(teenSteps[7].section, 'Part 1');
  assert.equal(teenSteps[8].section, 'Part 2');
  assert.equal(teenSteps[11].section, 'Part 2');
  assert.ok(teenSteps[0].subtitle.includes('Discipleship Study'));
  assert.ok(adultAdvSteps[0].subtitle.includes('Exegetical Study'));
});

test('getNextRecommendedStep returns first uncompleted milestone', () => {
  const steps = buildQuestPathSteps('explorers');
  const next = getNextRecommendedStep(steps, ['step-1', 'step-2']);
  assert.ok(next);
  assert.equal(next.id, 'step-3');
});

test('initial persisted state starts empty with no pre-created profiles and covers all 8 tiers in AGE_GROUPS', () => {
  assert.equal(INITIAL_PERSISTED_STATE.children.length, 0);
  assert.equal(INITIAL_PERSISTED_STATE.activeChildId, '');
  assert.equal(INITIAL_PERSISTED_STATE.hasSeenTutorial, false);

  const groups = Object.keys(AGE_GROUPS);
  assert.ok(groups.includes('littles'));
  assert.ok(groups.includes('explorers'));
  assert.ok(groups.includes('builders'));
  assert.ok(groups.includes('scholars'));
  assert.ok(groups.includes('teens'));
  assert.ok(groups.includes('adult-beginner'));
  assert.ok(groups.includes('adult-intermediate'));
  assert.ok(groups.includes('adult-advanced'));
});

test('generateMemoryChallenge supports all 5 translations and ages 8-12, teen, and adult tiers', () => {
  const verse = MEMORY_VERSES[0]; // Genesis 1:1
  const translations: TranslationCode[] = ['ESV', 'NIV', 'NRSVUe', 'NASB', 'MSG'];

  for (const t of translations) {
    const littlesChallenge = generateMemoryChallenge(verse, t, 'littles');
    assert.equal(littlesChallenge.mode, 'missing-word');
    assert.ok(littlesChallenge.promptParts?.blankWord);
    assert.equal(
      gradeMemoryChallenge(littlesChallenge, littlesChallenge.promptParts.blankWord).correct,
      true
    );

    const buildersChallenge = generateMemoryChallenge(verse, t, 'builders');
    assert.equal(buildersChallenge.mode, 'phrase-order');
    assert.equal(
      gradeMemoryChallenge(buildersChallenge, buildersChallenge.correctChunks ?? []).correct,
      true
    );

    const scholarsChallenge = generateMemoryChallenge(verse, t, 'scholars');
    assert.equal(scholarsChallenge.mode, 'phrase-order');
    assert.ok((scholarsChallenge.correctChunks?.length ?? 0) >= 5);

    const adultBegChallenge = generateMemoryChallenge(verse, t, 'adult-beginner');
    assert.equal(adultBegChallenge.mode, 'phrase-order');
    assert.equal(
      gradeMemoryChallenge(adultBegChallenge, adultBegChallenge.correctChunks ?? []).correct,
      true
    );

    const teenChallenge = generateMemoryChallenge(verse, t, 'teens');
    assert.equal(teenChallenge.mode, 'phrase-order');
    assert.ok((teenChallenge.correctChunks?.length ?? 0) >= 5);
  }
});

test('daily streak logic increments on consecutive day, stays idempotent same day, and resets if missed', () => {
  const baseProfile = makeTestProfile({
    streakDays: 2,
    longestStreak: 2,
    lastActiveDate: '2026-11-28',
  });

  // Completing today (2026-11-29) increments 2 -> 3 and unlocks Faithful Daily Flame badge!
  const sameCycle = recordStoryCompletion(baseProfile, 'noahs-ark', 'NIV', '2026-11-29');
  assert.equal(sameCycle.updatedProfile.streakDays, 3);
  assert.equal(sameCycle.updatedProfile.longestStreak, 3);
  assert.equal(sameCycle.streakIncreased, true);
  assert.ok(sameCycle.updatedProfile.earnedBadgeIds.includes('badge-streak-flame'));

  // Doing a second activity on the same day keeps streak at 3
  const secondToday = recordMemoryMastery(
    sameCycle.updatedProfile,
    'mv-genesis-9-13',
    'ESV',
    '2026-11-29'
  );
  assert.equal(secondToday.updatedProfile.streakDays, 3);
  assert.equal(secondToday.streakIncreased, false);

  // Missing a day resets effective streak and next completion starts fresh at 1
  assert.equal(getEffectiveStreak(secondToday.updatedProfile, '2026-12-01'), 0);
  const afterGap = applyDailyStreak(secondToday.updatedProfile, '2026-12-01');
  assert.equal(afterGap.streakDays, 1);
  assert.equal(afterGap.longestStreak, 3);
});

test('evaluateEarnedBadges detects Kingdom Graduate when all 8 stories are complete', () => {
  const child = makeTestProfile({
    completedStoryIds: [
      'creation-garden',
      'noahs-ark',
      'david-shepherd',
      'daniel-lions',
      'good-shepherd',
      'calms-storm',
      'good-samaritan',
      'saved-by-grace',
    ],
  });

  const result = evaluateEarnedBadges(child);
  assert.ok(result.earnedBadgeIds.includes('badge-quest-crown'));
  assert.ok(result.earnedBadgeIds.includes('badge-grace-shield'));
});

test('computeParentSummary includes streak metrics alongside Old & New Testament progress', () => {
  const learner = makeTestProfile({
    completedStoryIds: ['creation-garden', 'noahs-ark'],
    streakDays: 4,
    longestStreak: 4,
    lastActiveDate: '2026-11-29',
  });
  const summary = computeParentSummary(learner, '2026-11-29');

  assert.equal(summary.totalStories, 8);
  assert.equal(summary.completedStories, 2);
  assert.equal(summary.effectiveStreak, 4);
  assert.equal(summary.completedToday, true);
});
