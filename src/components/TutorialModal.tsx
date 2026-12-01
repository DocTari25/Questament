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
  initialDontShowAgain?: boolean;
  onClose: (dontShowAgain: boolean) => void;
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
    title: 'Begin Anywhere & Personalize Your Path',
    subtitle: 'Step 1 of 4 · Dedicated Study Pages',
    description:
      'Every study, topic lesson, and memory challenge adapts automatically to your age or adult study tier. Navigate cleanly between the Quest Path, Explore Topics, Guided Bible Studies, and Memory tabs—starting at Genesis 1 or any passage out of sequence.',
    tip: 'Switch anytime between Early Kids (3–7), Ages 8–12, Teens (13–17), and Adults (Beginning, Intermediate, Advanced) in the Parents / Progress tab.',
    icon: 'path',
  },
  {
    title: 'Listen & Go Deeper Into Scripture',
    subtitle: 'Step 2 of 4 · Studies, Maps & Deeper Exploration',
    description:
      'Open "Dive Deeper · Let’s Go Deeper" in any study or topic to inspect historical setting, maps, original Hebrew/Greek terms, academic commentaries, and peer-reviewed research—then choose "Would you like to explore..." questions to keep studying the passage.',
    tip: 'Use "Compare All 5 Translations" inside any study or Memory Challenge to examine ESV, NIV, NRSVUe, NASB, and MSG side by side.',
    icon: 'story',
  },
  {
    title: 'Reflect Openly & Master Memory Verses',
    subtitle: 'Step 3 of 4 · Open-Ended Questions & Memory',
    description:
      'Adult learners can answer open-ended "What do you Think?", "What do you Believe?", and "How would you Feel?" questions by keyboard or voice to think more deeply about text and conviction. Practice Memory Challenges to unlock milestone badges.',
    tip: 'You can reopen "How to Play" anytime from the top menu bar whenever you want a quick refresher.',
    icon: 'memory',
  },
  {
    title: 'Grow Your Daily Streak & Toggle Music',
    subtitle: 'Step 4 of 4 · Daily Habits & Audio',
    description:
      'Finish a guided Bible study, topic lesson, or memory verse each day to grow your Daily Streak flame and earn stars. Toggle "Play Quest Music" whenever you want calm background music.',
    tip: 'Your learner profiles, reflections, and progress save automatically on your device and keep working offline.',
    icon: 'streak',
  },
];

export const TutorialModal: React.FC<TutorialModalProps> = ({
  child,
  initialDontShowAgain = false,
  onClose,
}) => {
  const [stepIdx, setStepIdx] = useState(0);
  const [dontShowAgain, setDontShowAgain] = useState(initialDontShowAgain);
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
                  : 'How to Play · Questament Guide'}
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
              onClick={() => onClose(true)}
              className="min-h-[40px] px-3.5 py-1.5 rounded-xl border border-[#DCD4C6] bg-white text-stone-700 text-xs sm:text-sm font-semibold hover:bg-stone-50 whitespace-nowrap"
            >
              Don&apos;t Show Again
            </button>
            <button
              type="button"
              onClick={() => onClose(dontShowAgain)}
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

          {/* Don't Show Again Checkbox */}
          <label
            htmlFor="tutorial-dont-show-again"
            className="flex items-center justify-center gap-2.5 text-sm font-medium text-stone-700 cursor-pointer select-none"
          >
            <input
              id="tutorial-dont-show-again"
              type="checkbox"
              checked={dontShowAgain}
              onChange={(e) => setDontShowAgain(e.target.checked)}
              className="w-4 h-4 rounded border-stone-300 text-blue-700 focus:ring-blue-600"
            />
            <span>Don&apos;t show this again when opening Questament</span>
          </label>

          {/* Footer Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <button
              type="button"
              onClick={() => {
                if (stepIdx > 0) {
                  setStepIdx((prev) => prev - 1);
                } else {
                  onClose(dontShowAgain);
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
                <span>Close for Now</span>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                if (!isLast) {
                  setStepIdx((prev) => prev + 1);
                } else {
                  onClose(dontShowAgain);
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
