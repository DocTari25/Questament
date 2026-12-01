import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ageToAgeGroup,
  applyDailyStreak,
  buildQuestPathSteps,
  computeParentSummary,
  evaluateEarnedBadges,
  filterGuidedTopics,
  generateMemoryChallenge,
  getEffectiveStreak,
  getNextRecommendedStep,
  gradeMemoryChallenge,
  recordMemoryMastery,
  recordStoryCompletion,
  recordTopicCompletion,
  saveReflectionThread,
  setPreferredStartStep,
} from './questLogic';
import {
  buildStudyPlatformLinks,
  parsePassageReference,
} from './studyResources';
import { ADULT_STORY_MEDIA, GUIDED_TOPICS, STORY_DEEP_STUDIES } from '../data/deepStudyData';
import { AGE_GROUPS, BIBLE_STORIES, INITIAL_PERSISTED_STATE, MEMORY_VERSES } from '../data/scriptureData';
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

test('getNextRecommendedStep respects out-of-sequence preferredStartStepId and wraps cleanly', () => {
  const steps = buildQuestPathSteps('adult-intermediate');
  const startAtStorm = getNextRecommendedStep(steps, [], 'step-11');
  assert.ok(startAtStorm);
  assert.equal(startAtStorm.id, 'step-11');

  // Completing step-11 moves to step-12 rather than reverting to Genesis 1 (step-1)
  const afterStorm = getNextRecommendedStep(steps, ['step-11'], 'step-11');
  assert.ok(afterStorm);
  assert.equal(afterStorm.id, 'step-12');

  // Wrapping around once remaining steps from step-11..16 are complete picks step-1
  const laterStepsDone = ['step-11', 'step-12', 'step-13', 'step-14', 'step-15', 'step-16'];
  const wrapped = getNextRecommendedStep(steps, laterStepsDone, 'step-11');
  assert.ok(wrapped);
  assert.equal(wrapped.id, 'step-1');

  const updated = setPreferredStartStep(makeTestProfile({ ageGroup: 'teens' }), 'step-9');
  assert.equal(updated.preferredStartStepId, 'step-9');
});

test('filterGuidedTopics searches keywords, books, and categories accurately', () => {
  const graceHits = filterGuidedTopics(GUIDED_TOPICS, 'ephesians grace');
  assert.ok(graceHits.some((t) => t.id === 'topic-grace-salvation'));

  const anxietyHits = filterGuidedTopics(GUIDED_TOPICS, 'anxiety', 'Life & Discipleship');
  assert.equal(anxietyHits.length, 1);
  assert.equal(anxietyHits[0].id, 'topic-anxiety-courage');

  const emptyHits = filterGuidedTopics(GUIDED_TOPICS, 'nonexistentxyztopic');
  assert.equal(emptyHits.length, 0);
});

test('recordTopicCompletion awards stars, tracks topic completion, and advances daily streak', () => {
  const learner = makeTestProfile({ ageGroup: 'adult-beginner', age: 28 });
  const result = recordTopicCompletion(
    learner,
    'topic-grace-salvation',
    'Grace vs. Earning: How Salvation Works',
    '2026-11-30'
  );
  assert.equal(result.starsAdded, 20);
  assert.equal(result.updatedProfile.streakDays, 1);
  assert.ok(result.updatedProfile.completedTopicIds?.includes('topic-grace-salvation'));

  // Repeat completion gives review bonus without duplicating ID
  const repeat = recordTopicCompletion(
    result.updatedProfile,
    'topic-grace-salvation',
    'Grace vs. Earning: How Salvation Works',
    '2026-11-30'
  );
  assert.equal(repeat.starsAdded, 5);
  assert.equal(repeat.updatedProfile.completedTopicIds?.length, 1);
});

test('every BibleStory and GuidedTopic includes scholarly citations, tailored questions, and go-deeper options', () => {
  const validHeadings = new Set([
    'What do you Think?',
    'What do you Believe?',
    'How would you Feel?',
  ]);
  const isNaturalStarter = (q: string) =>
    (q.startsWith('Would you like to explore ') ||
      q.startsWith('Would you like to learn more about ')) &&
    !/rabbit/i.test(q);

  for (const story of BIBLE_STORIES) {
    const deep = STORY_DEEP_STUDIES[story.id];
    assert.ok(deep, `Missing deep study entry for ${story.id}`);
    assert.ok(deep.expandedReadingByAge['adult-beginner'].length >= 2);
    assert.ok(deep.expandedReadingByAge['adult-intermediate'].length >= 2);
    assert.ok(deep.expandedReadingByAge['adult-advanced'].length >= 2);
    assert.ok(deep.historicalTimes.paragraphs.length >= 2);
    assert.ok(deep.authorshipAndGenre.paragraphs.length >= 2);
    assert.ok(deep.scholarlySources.length >= 2, `Missing scholarlySources for ${story.id}`);
    assert.ok(validHeadings.has(deep.openEndedPrompt.headingQuestion));
    assert.ok(deep.openEndedPrompt.promptText.length > 20);
    assert.ok(deep.openEndedPrompt.scholarlyFocus.length > 5);
    assert.ok(deep.rabbitTrailStarters.length >= 3, `Missing go-deeper options for ${story.id}`);
    for (const q of deep.rabbitTrailStarters) {
      assert.ok(isNaturalStarter(q), `Unexpected starter wording in ${story.id}: ${q}`);
    }
  }

  for (const topic of GUIDED_TOPICS) {
    assert.ok(topic.scholarlySources.length >= 2, `Missing scholarlySources for ${topic.id}`);
    assert.ok(validHeadings.has(topic.openEndedPrompt.headingQuestion));
    assert.ok(topic.openEndedPrompt.promptText.length > 20);
    assert.ok(topic.openEndedPrompt.scholarlyFocus.length > 5);
    assert.ok(topic.rabbitTrailStarters.length >= 3, `Missing go-deeper options for ${topic.id}`);
    for (const q of topic.rabbitTrailStarters) {
      assert.ok(isNaturalStarter(q), `Unexpected starter wording in ${topic.id}: ${q}`);
    }
  }
});

test('every BibleStory provides a 4-scene full narrative arc and realistic adult photography', () => {
  const adultAndTeenTiers = [
    'teens',
    'adult-beginner',
    'adult-intermediate',
    'adult-advanced',
  ] as const;

  for (const story of BIBLE_STORIES) {
    assert.ok(story.scenes.length >= 4, `${story.id} should have at least 4 narrative scenes`);
    for (const scene of story.scenes) {
      for (const tier of adultAndTeenTiers) {
        const prose = scene.textByAge[tier];
        assert.ok(
          prose && prose.length >= 160,
          `${story.id} "${scene.title}" (${tier}) needs substantial narrative overview`
        );
      }
    }

    const media = ADULT_STORY_MEDIA[story.id];
    assert.ok(media, `Missing ADULT_STORY_MEDIA entry for ${story.id}`);
    assert.equal(media.plateKind, undefined, `${story.id} should not fall back to a text plate`);
    assert.ok(
      media.imageUrl && media.imageUrl.includes('/src/assets/images/adult_'),
      `${story.id} should point to realistic adult_* photography, got ${media.imageUrl}`
    );
  }
});

test('saveReflectionThread persists dialogue turns under contextKey without mutating original profile', () => {
  const learner = makeTestProfile({ ageGroup: 'adult-intermediate', age: 34 });
  const updated = saveReflectionThread(learner, 'story:good-samaritan', [
    {
      id: 't-1',
      role: 'user',
      text: 'The priest and Levite faced ritual-purity risk alongside social caution.',
      format: 'short',
      inputMethod: 'keyboard',
      timestamp: 'Just now',
    },
  ]);

  assert.equal(learner.reflectionThreads, undefined);
  assert.equal(updated.reflectionThreads?.['story:good-samaritan']?.length, 1);
});

test('parsePassageReference normalizes cross-chapter, single, and compound passages cleanly', () => {
  const crossChapter = parsePassageReference('Genesis 1:1–2:3');
  assert.equal(crossChapter.osisRef, 'Gen.1.1-Gen.2.3');
  assert.equal(crossChapter.bibliaPath, 'genesis/1/1');
  assert.equal(crossChapter.fullNormalized, 'Genesis 1:1-2:3');

  const compound = parsePassageReference('1 Samuel 16–17 & Psalm 23');
  assert.equal(compound.primaryPassage, '1 Samuel 16-17');
  assert.equal(compound.fullNormalized, '1 Samuel 16-17; Psalm 23');
  assert.equal(compound.osisRef, '1Sam.16-1Sam.17');
  assert.equal(compound.bibliaPath, '1-samuel/16');

  const splitChapters = parsePassageReference('Ephesians 2:1–22 & 6:10–20');
  assert.equal(splitChapters.primaryPassage, 'Ephesians 2:1-22');
  assert.equal(splitChapters.fullNormalized, 'Ephesians 2:1-22; Ephesians 6:10-20');
  assert.equal(splitChapters.osisRef, 'Eph.2.1-22');
  assert.equal(splitChapters.bibliaPath, 'ephesians/2/1-22');
});

test('buildStudyPlatformLinks generates all 5 trusted study platform URLs across every story, topic, cross-reference, and translation', () => {
  const translations: TranslationCode[] = ['ESV', 'NIV', 'NRSVUe', 'NASB', 'MSG'];
  const expectedDomains = [
    'biblegateway.com',
    'blueletterbible.org',
    'stepbible.org',
    'studylight.org',
    'biblia.com',
  ];

  const allRefs = new Set<string>();
  for (const story of BIBLE_STORIES) {
    allRefs.add(story.bookReference);
    allRefs.add(story.anchorVerseRef);
    const deep = STORY_DEEP_STUDIES[story.id];
    for (const cross of deep.crossReferences) {
      allRefs.add(cross.reference);
    }
  }
  for (const topic of GUIDED_TOPICS) {
    allRefs.add(topic.anchorVerseRef);
    for (const bookRef of topic.scriptureBooks) {
      allRefs.add(bookRef);
    }
  }

  for (const ref of allRefs) {
    for (const translation of translations) {
      const links = buildStudyPlatformLinks(ref, translation);
      assert.equal(links.length, 5, `Expected 5 platform links for "${ref}" (${translation})`);
      assert.deepEqual(
        links.map((l) => l.domain),
        expectedDomains
      );

      for (const link of links) {
        assert.ok(link.url.startsWith('https://'), `Invalid protocol in ${link.url}`);
        assert.ok(!link.url.includes('undefined'), `Undefined token in ${link.url}`);
        assert.ok(!link.url.includes('NaN'), `NaN token in ${link.url}`);
        assert.ok(!/[–—]/.test(link.url), `Unnormalized dash in ${link.url}`);
        const parsedUrl = new URL(link.url);
        assert.ok(
          parsedUrl.hostname.endsWith(link.domain),
          `Expected ${parsedUrl.hostname} to match ${link.domain}`
        );
      }
    }
  }
});
