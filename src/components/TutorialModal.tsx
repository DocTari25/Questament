import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Compass,
  Flame,
  HelpCircle,
  Volume2,
  X,
} from 'lucide-react';
import { AGE_GROUPS } from '../data/scriptureData';
import { ChildProfile } from '../types/quest';

interface TutorialModalProps {
  child?: ChildProfile;
  onClose: () => void;
}

interface TutorialStep {
  title: string;
  subtitle: string;
  description: string;
  tip: string;
  icon: 'path' | 'story' | 'memory' | 'streak';
}

const TUTORIAL_STEPS: TutorialStep[] = [
  {
    title: 'Follow Your Personalized Quest Path',
    subtitle: 'Step 1 of 4 · Tailored Milestones',
    description:
      'Every story, discovery fact, quiz, and memory challenge adapts automatically to your age or study level. Tap the highlighted "Up Next" step—or pick any milestone along Part 1 and Part 2—to begin.',
    tip: 'You can switch between Early Kids (3–7), Ages 8–12, Teens (13–17), and Adults (Beginning, Intermediate, Advanced) anytime in the Parents / Progress tab.',
    icon: 'path',
  },
  {
    title: 'Listen, Tap Hotspots & Compare 5 Translations',
    subtitle: 'Step 2 of 4 · Interactive Bible Stories',
    description:
      'Inside any story, press "Narrate Story" to listen hands-free with optional Auto-Advance Scenes. Tap glowing discovery buttons on the artwork, switch between ESV, NIV, NRSVUe, NASB, and MSG, and answer the quick Story Check to earn stars.',
    tip: 'Use "Compare All 5 Translations" in any story or memory verse to read all five Bible versions side by side.',
    icon: 'story',
  },
  {
    title: 'Master Scripture Memory & Unlock Badges',
    subtitle: 'Step 3 of 4 · Memory Challenges & Rewards',
    description:
      'Head to the Memory tab (or follow Memory steps on your Path) to complete missing-word taps or scroll phrase puzzles. Every completed milestone earns Quest Stars and unlocks collectible badges in your Badge Book.',
    tip: 'Stuck on a phrase order? Tap "Listen to Verse" or tap any placed phrase chip to send it back to the word bank.',
    icon: 'memory',
  },
  {
    title: 'Grow Your Daily Streak & Toggle Music',
    subtitle: 'Step 4 of 4 · Daily Habits & Audio',
    description:
      'Finish at least one Bible story or memory verse each day to grow your Daily Streak flame and earn streak rewards. Use "Play Quest Music" whenever you want cheerful background music while exploring.',
    tip: 'Everything saves automatically to your created profile—no pre-made clutter, just your own progress.',
    icon: 'streak',
  },
];

export const TutorialModal: React.FC<TutorialModalProps> = ({ child, onClose }) => {
  const [stepIdx, setStepIdx] = useState(0);
  const current = TUTORIAL_STEPS[stepIdx];
  const isLast = stepIdx === TUTORIAL_STEPS.length - 1;
  const ageMeta = child ? AGE_GROUPS[child.ageGroup] : null;

  const renderIcon = (icon: TutorialStep['icon']) => {
    switch (icon) {
      case 'path':
        return <Compass className="w-7 h-7 text-blue-700" aria-hidden="true" />;
      case 'story':
        return <Volume2 className="w-7 h-7 text-emerald-700" aria-hidden="true" />;
      case 'memory':
        return <Award className="w-7 h-7 text-amber-700" aria-hidden="true" />;
      case 'streak':
        return <Flame className="w-7 h-7 text-orange-600" aria-hidden="true" />;
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="tutorial-modal-title"
      className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
    >
      <div className="w-full max-w-2xl rounded-3xl bg-[#FAF7F0] border border-[#DFD7C8] shadow-2xl overflow-hidden my-auto">
        {/* Header */}
        <div className="bg-white border-b border-[#E6DFD3] px-5 sm:px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
              <HelpCircle className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-stone-500 truncate">
                {child && ageMeta
                  ? `How to Play · ${child.name} (${ageMeta.label})`
                  : 'How to Play · Optional Walkthrough'}
              </p>
              <h2
                id="tutorial-modal-title"
                className="font-display text-lg sm:text-xl font-bold text-stone-900 truncate"
              >
                Welcome to Questament
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[40px] px-3.5 py-1.5 rounded-xl border border-[#DCD4C6] bg-white text-stone-700 text-xs sm:text-sm font-semibold hover:bg-stone-50 whitespace-nowrap"
            >
              Skip Tutorial
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close tutorial"
              className="min-h-[40px] min-w-[40px] rounded-xl border border-[#DCD4C6] bg-white text-stone-700 hover:bg-stone-100 flex items-center justify-center"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Step Body */}
        <div className="p-6 sm:p-8 space-y-5">
          <div className="rounded-2xl border border-[#E6DFD3] bg-white p-6 space-y-4">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-2xl bg-[#FAF7F0] border border-[#E6DFD3] flex items-center justify-center shrink-0">
                {renderIcon(current.icon)}
              </div>
              <div className="space-y-1">
                <p className="text-xs font-mono font-semibold text-blue-800">
                  {current.subtitle}
                </p>
                <h3 className="font-display text-2xl font-bold text-stone-900">
                  {current.title}
                </h3>
              </div>
            </div>

            <p className="text-base text-stone-700 leading-relaxed">{current.description}</p>

            <div className="rounded-xl bg-amber-50/80 border border-amber-200 p-4 flex items-start gap-2.5">
              <BookOpen className="w-4 h-4 text-amber-800 shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-sm text-stone-800 leading-relaxed">{current.tip}</p>
            </div>
          </div>

          {/* Step Dots */}
          <div className="flex items-center justify-center gap-2" aria-label="Tutorial progress">
            {TUTORIAL_STEPS.map((step, idx) => (
              <button
                key={step.title}
                type="button"
                onClick={() => setStepIdx(idx)}
                aria-label={`Go to tutorial step ${idx + 1}`}
                aria-current={idx === stepIdx ? 'step' : undefined}
                className={`h-2.5 rounded-full transition-all ${
                  idx === stepIdx ? 'w-8 bg-blue-700' : 'w-2.5 bg-stone-300 hover:bg-stone-400'
                }`}
              />
            ))}
          </div>

          {/* Footer Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <button
              type="button"
              onClick={() => {
                if (stepIdx > 0) {
                  setStepIdx((prev) => prev - 1);
                } else {
                  onClose();
                }
              }}
              className="min-h-[44px] px-4 py-2 rounded-xl border border-[#DCD4C6] bg-white text-stone-700 text-sm font-semibold hover:bg-stone-50 inline-flex items-center gap-1.5"
            >
              {stepIdx > 0 ? (
                <>
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Previous</span>
                </>
              ) : (
                <span>Skip for Now</span>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                if (!isLast) {
                  setStepIdx((prev) => prev + 1);
                } else {
                  onClose();
                }
              }}
              className="min-h-[46px] px-6 py-2.5 rounded-xl bg-blue-700 text-white text-sm sm:text-base font-semibold hover:bg-blue-800 inline-flex items-center gap-2"
            >
              {isLast ? (
                <>
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  <span>Start My Quest</span>
                </>
              ) : (
                <>
                  <span>Next Tip</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
