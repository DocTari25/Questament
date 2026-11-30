import React, { useState } from 'react';
import { CheckCircle2, Lock, Star } from 'lucide-react';
import { AGE_GROUPS, BADGE_DEFINITIONS } from '../data/scriptureData';
import { BadgeDefinition, ChildProfile } from '../types/quest';
import { BadgeIcon } from './StorySvgArt';

interface BadgeBookViewProps {
  child: ChildProfile;
}

export const BadgeBookView: React.FC<BadgeBookViewProps> = ({ child }) => {
  const [categoryFilter, setCategoryFilter] = useState<'All' | BadgeDefinition['category']>('All');
  const ageMeta = AGE_GROUPS[child.ageGroup];

  const filteredBadges = BADGE_DEFINITIONS.filter((b) =>
    categoryFilter === 'All' ? true : b.category === categoryFilter
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E6DFD3] pb-5">
        <div className="space-y-1.5">
          <p className="text-sm font-medium text-stone-600">
            {child.name}’s Sticker &amp; Badge Cabinet · {ageMeta.label} ·{' '}
            <span className="tabular-nums font-semibold text-amber-700">
              {child.earnedBadgeIds.length} of {BADGE_DEFINITIONS.length} unlocked
            </span>
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-stone-900">
            Questament Badge Book
          </h1>
          <p className="text-base text-stone-600 max-w-2xl">
            Collect milestone seals by finishing Bible stories, mastering scripture memory
            verses, and exploring different translations.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter badges by category"
          className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#EDE6D8] self-start"
        >
          {(['All', 'Stories', 'Scripture', 'Translations', 'Milestones'] as const).map((cat) => {
            const active = categoryFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategoryFilter(cat)}
                className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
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
      </div>

      {/* Star Counter Callout */}
      <div className="rounded-2xl border border-[#E6DFD3] bg-white p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
            <Star className="w-6 h-6 fill-amber-400 text-amber-500" aria-hidden="true" />
          </div>
          <div>
            <p className="text-sm font-semibold text-stone-500">Total Quest Stars</p>
            <p className="text-2xl font-bold text-stone-900 tabular-nums">{child.stars} Stars</p>
          </div>
        </div>
        <p className="text-sm text-stone-600">
          Translations explored:{' '}
          <span className="font-semibold text-stone-900">
            {child.translationsExplored.join(', ')}
          </span>
        </p>
      </div>

      {/* Badge Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {filteredBadges.map((badge) => {
          const earned = child.earnedBadgeIds.includes(badge.id);
          return (
            <article
              key={badge.id}
              className={`rounded-2xl border p-5 flex flex-col justify-between gap-4 transition-all ${
                earned
                  ? 'bg-white border-amber-300 shadow-xs'
                  : 'bg-[#F5F1E8] border-[#E6DFD3] opacity-85'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center ${
                      earned
                        ? 'bg-amber-100 text-amber-800 border border-amber-300'
                        : 'bg-stone-200 text-stone-500'
                    }`}
                  >
                    <BadgeIcon iconKey={badge.iconKey} className="w-7 h-7" />
                  </div>
                  {earned ? (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                      <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                      Unlocked
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-stone-500">
                      <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                      Locked
                    </span>
                  )}
                </div>

                <div className="space-y-1">
                  <p className="text-xs font-medium text-stone-500">{badge.category}</p>
                  <h2 className="font-display text-lg font-bold text-stone-900">
                    {badge.title}
                  </h2>
                  <p className="text-sm text-stone-600 leading-relaxed">
                    {badge.description}
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-[#E9E2D4]">
                <p className="text-xs font-semibold text-stone-600">
                  Goal: <span className="font-normal">{badge.requirementText}</span>
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
