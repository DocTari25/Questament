import React, { useState } from 'react';
import { BookOpen, CheckCircle2, Play } from 'lucide-react';
import { AGE_GROUPS, BIBLE_STORIES } from '../data/scriptureData';
import { BibleStory, ChildProfile, Testament } from '../types/quest';
import { StoryArtwork } from './StorySvgArt';

interface StoriesLibraryViewProps {
  child: ChildProfile;
  onOpenStory: (story: BibleStory) => void;
}

export const StoriesLibraryView: React.FC<StoriesLibraryViewProps> = ({
  child,
  onOpenStory,
}) => {
  const [filter, setFilter] = useState<'All' | Testament>('All');
  const ageMeta = AGE_GROUPS[child.ageGroup];

  const filteredStories = BIBLE_STORIES.filter((story) =>
    filter === 'All' ? true : story.testament === filter
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E6DFD3] pb-5">
        <div className="space-y-1.5">
          <p className="text-sm font-medium text-stone-600">
            Tailored for {child.name} · {ageMeta.label} ({ageMeta.ageRange})
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-stone-900">
            Interactive Bible Storybook
          </h1>
          <p className="text-base text-stone-600 max-w-2xl">
            Read or listen together, tap hidden discoveries in every illustration, and switch
            between ESV, NIV, NRSVUe, NASB, and MSG anytime.
          </p>
        </div>

        {/* Interactive Testament Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter stories by Testament"
          className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#EDE6D8] shrink-0 self-start"
        >
          {(['All', 'Old Testament', 'New Testament'] as const).map((tab) => {
            const active = filter === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab)}
                className={`min-h-[40px] px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-white text-stone-900 shadow-sm'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {tab === 'All' ? 'All Stories' : tab}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredStories.map((story) => {
          const isDone = child.completedStoryIds.includes(story.id);
          return (
            <article
              key={story.id}
              className="rounded-2xl border border-[#E6DFD3] bg-white overflow-hidden flex flex-col justify-between transition-shadow hover:shadow-md"
            >
              <div>
                <div className="aspect-[4/3] bg-[#F5F0E6] overflow-hidden">
                  <StoryArtwork
                    imageUrl={story.imageUrl}
                    svgTheme={story.svgTheme}
                    alt={story.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-xs text-stone-500">
                    <span>
                      {story.testament} · {story.bookReference}
                    </span>
                    {isDone && (
                      <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold shrink-0">
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        Read
                      </span>
                    )}
                  </div>
                  <h2 className="font-display text-xl font-bold text-stone-900 leading-snug">
                    {story.title}
                  </h2>
                  <p className="text-sm text-stone-600 line-clamp-3 leading-relaxed">
                    {story.scenes[0].textByAge[child.ageGroup]}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-2 flex items-center justify-between gap-3 border-t border-[#F4EFE6]">
                <span className="text-xs text-stone-500 inline-flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                  {story.estimatedMinutes} min · {story.discoveries.length} discoveries
                </span>
                <button
                  type="button"
                  onClick={() => onOpenStory(story)}
                  className="min-h-[44px] px-4 py-2 rounded-xl bg-blue-700 text-white text-sm font-semibold hover:bg-blue-800 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
                >
                  <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                  <span>{isDone ? 'Read Again' : 'Open Story'}</span>
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
