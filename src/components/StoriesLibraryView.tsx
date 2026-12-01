import React, { useEffect, useState } from 'react';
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
  const [selectedStoryId, setSelectedStoryId] = useState<string>(BIBLE_STORIES[0]?.id ?? '');
  const ageMeta = AGE_GROUPS[child.ageGroup];
  const isDeepTier = isDeepStudyTier(child.ageGroup);

  const normalized = searchQuery.trim().toLowerCase();
  const filteredStories = BIBLE_STORIES.filter((story) => {
    if (filter !== 'All' && story.testament !== filter) return false;
    if (!normalized) return true;
    const haystack = `${story.title} ${story.bookReference} ${story.realm} ${story.anchorVerseRef} ${story.testament}`.toLowerCase();
    return haystack.includes(normalized);
  });

  useEffect(() => {
    if (filteredStories.length > 0 && !filteredStories.some((s) => s.id === selectedStoryId)) {
      setSelectedStoryId(filteredStories[0].id);
    }
  }, [filteredStories, selectedStoryId]);

  const selectedStory =
    filteredStories.find((s) => s.id === selectedStoryId) ?? filteredStories[0] ?? null;
  const isDone = selectedStory ? child.completedStoryIds.includes(selectedStory.id) : false;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E6DFD3] pb-5">
        <div className="space-y-1.5">
          <p className="text-sm font-medium text-stone-600">
            Tailored for {child.name} · {ageMeta.label} ({ageMeta.ageRange})
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-stone-900">
            Guided Bible Studies
          </h1>
          <p className="text-base text-stone-600 max-w-2xl">
            Choose any book or passage out of sequence from the dropdown below. Read or listen
            together, explore historical setting, maps, and follow deeper rabbit trails across 5
            translations.
          </p>
        </div>

        {/* Interactive Testament Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter Bible studies by Testament"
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
                {tab === 'All' ? 'All Studies' : tab}
              </button>
            );
          })}
        </div>
      </div>

      {/* Dropdown + Book Search Bar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end rounded-2xl border border-[#E6DFD3] bg-white p-4 sm:p-5">
        <div className="lg:col-span-7 min-w-0 space-y-1.5">
          <label
            htmlFor="guided-study-select"
            className="block text-xs font-bold text-stone-700"
          >
            Select a Bible Study
          </label>
          <div className="flex flex-col sm:flex-row gap-2.5 min-w-0">
            <select
              id="guided-study-select"
              value={selectedStory?.id ?? ''}
              disabled={filteredStories.length === 0}
              onChange={(e) => setSelectedStoryId(e.target.value)}
              className="w-full sm:flex-1 min-w-0 min-h-[44px] px-3 py-2 rounded-xl border border-[#D6CEC0] bg-[#FAF7F0] text-sm font-medium text-stone-900 focus:outline-none focus:ring-2 focus:ring-blue-600 disabled:opacity-60"
            >
              {filteredStories.length === 0 ? (
                <option value="">No matching Bible studies</option>
              ) : (
                filteredStories.map((story) => (
                  <option key={story.id} value={story.id}>
                    {story.bookReference}: {story.title}
                    {child.completedStoryIds.includes(story.id) ? ' ✓' : ''}
                  </option>
                ))
              )}
            </select>

            {selectedStory && (
              <button
                type="button"
                onClick={() => onOpenStory(selectedStory)}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-blue-700 text-white text-sm font-semibold hover:bg-blue-800 transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0"
              >
                <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                <span>Open Study</span>
              </button>
            )}
          </div>
        </div>

        <div className="lg:col-span-5 min-w-0 space-y-1.5">
          <label htmlFor="story-library-search" className="block text-xs font-bold text-stone-700">
            Search Books or Passages
          </label>
          <div className="relative flex items-center">
            <Search
              className="w-4 h-4 text-stone-400 absolute left-3.5 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="story-library-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="e.g. Mark, Psalms, Luke, Ephesians..."
              aria-label="Search Bible books or passages"
              className="w-full min-h-[44px] pl-10 pr-10 py-2 rounded-xl border border-[#D6CEC0] bg-[#FAF7F0] text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-blue-600 [&::-webkit-search-cancel-button]:appearance-none"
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
        </div>
      </div>

      {/* Focused Selected Bible Study Spotlight Card */}
      {!selectedStory ? (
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
        <article className="rounded-3xl border border-[#E6DFD3] bg-white overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch shadow-xs">
          <div className="lg:col-span-5 aspect-[4/3] lg:aspect-auto min-h-[240px] bg-[#F5F0E6] overflow-hidden">
            <StoryArtwork
              imageUrl={selectedStory.imageUrl}
              svgTheme={selectedStory.svgTheme}
              storyId={selectedStory.id}
              ageGroup={child.ageGroup}
              alt={selectedStory.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500">
                <span className="font-semibold text-blue-800">
                  {selectedStory.testament} · {selectedStory.bookReference} · {selectedStory.realm}
                </span>
                {isDone && (
                  <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold shrink-0">
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    <span>Completed</span>
                  </span>
                )}
              </div>

              <h2 className="font-display text-2xl sm:text-3xl font-bold text-stone-900 leading-snug">
                {selectedStory.title}
              </h2>

              <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
                {selectedStory.scenes[0].textByAge[child.ageGroup]}
              </p>

              <div className="rounded-xl border border-[#EFEAE0] bg-[#FAF7F0] p-4 space-y-1">
                <p className="text-xs font-semibold text-stone-500">
                  Anchor Verse · {selectedStory.anchorVerseRef} ({child.preferredTranslation})
                </p>
                <p className="font-display text-sm sm:text-base text-stone-800 italic">
                  “{selectedStory.anchorVerseText[child.preferredTranslation]}”
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-[#F0EAE0] flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-stone-500 inline-flex items-center gap-1.5">
                <BookOpen className="w-4 h-4" aria-hidden="true" />
                {selectedStory.estimatedMinutes} min ·{' '}
                {isDeepTier
                  ? 'In-Depth Study, Maps & Rabbit Trail'
                  : `${selectedStory.discoveries.length} discoveries`}
              </span>
              <button
                type="button"
                onClick={() => onOpenStory(selectedStory)}
                className="min-h-[46px] px-5 py-2.5 rounded-xl bg-blue-700 text-white text-sm font-semibold hover:bg-blue-800 transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0"
              >
                <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                <span>{isDone ? 'Review Guided Study' : 'Open Guided Study'}</span>
              </button>
            </div>
          </div>
        </article>
      )}
    </div>
  );
};
