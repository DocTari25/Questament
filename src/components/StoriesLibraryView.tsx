import React, { useState } from 'react';
import { BookOpen, CheckCircle2, Play, Search, X } from 'lucide-react';
import { isDeepStudyTier } from '../data/deepStudyData';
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
  const [searchQuery, setSearchQuery] = useState('');
  const ageMeta = AGE_GROUPS[child.ageGroup];
  const isDeepTier = isDeepStudyTier(child.ageGroup);

  const normalized = searchQuery.trim().toLowerCase();
  const filteredStories = BIBLE_STORIES.filter((story) => {
    if (filter !== 'All' && story.testament !== filter) return false;
    if (!normalized) return true;
    const haystack = `${story.title} ${story.bookReference} ${story.realm} ${story.anchorVerseRef} ${story.testament}`.toLowerCase();
    return haystack.includes(normalized);
  });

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
            Jump into any book or passage out of sequence. Read or listen together, explore
            historical setting &amp; maps, and switch across ESV, NIV, NRSVUe, NASB, and MSG.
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

      {/* Book & Passage Search Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md flex items-center">
          <Search
            className="w-4 h-4 text-stone-400 absolute left-3.5 pointer-events-none"
            aria-hidden="true"
          />
          <input
            id="story-library-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Jump to book or passage (e.g. Mark, Psalms, Luke, Ephesians...)"
            aria-label="Search Bible books or passages"
            className="w-full min-h-[44px] pl-10 pr-10 py-2 rounded-xl border border-[#D6CEC0] bg-white text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-blue-600 [&::-webkit-search-cancel-button]:appearance-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear passage search"
              className="absolute right-2 min-h-[32px] min-w-[32px] rounded-lg text-stone-500 hover:bg-stone-100 flex items-center justify-center"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>
        <p className="text-xs text-stone-500 tabular-nums">
          Showing {filteredStories.length} of {BIBLE_STORIES.length} passages
        </p>
      </div>

      {filteredStories.length === 0 ? (
        <div className="rounded-2xl border border-[#E6DFD3] bg-white p-8 text-center space-y-3">
          <p className="font-display text-lg font-bold text-stone-900">
            No passages matched “{searchQuery}”
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setFilter('All');
            }}
            className="min-h-[42px] px-4 py-2 rounded-xl border border-[#DCD4C6] bg-[#FAF7F0] text-sm font-semibold text-stone-800 hover:bg-[#EFEAE0]"
          >
            Show All Passages
          </button>
        </div>
      ) : (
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
                      storyId={story.id}
                      ageGroup={child.ageGroup}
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
                    {story.estimatedMinutes} min ·{' '}
                    {isDeepTier ? 'In-Depth Study + Maps' : `${story.discoveries.length} discoveries`}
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
      )}
    </div>
  );
};
