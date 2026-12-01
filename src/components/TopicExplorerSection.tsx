import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  Compass,
  Play,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { GUIDED_TOPICS, isDeepStudyTier } from '../data/deepStudyData';
import { AGE_GROUPS } from '../data/scriptureData';
import { ChildProfile, GuidedTopic, TopicCategory } from '../types/quest';
import { filterGuidedTopics } from '../utils/questLogic';

interface TopicExplorerSectionProps {
  child: ChildProfile;
  onSelectTopic: (topic: GuidedTopic) => void;
}

const CATEGORIES: Array<'All' | TopicCategory> = [
  'All',
  'Theology & Doctrine',
  'Life & Discipleship',
  'Biblical History & Context',
  'Scripture & Hermeneutics',
];

export const TopicExplorerSection: React.FC<TopicExplorerSectionProps> = ({
  child,
  onSelectTopic,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | TopicCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTopicId, setSelectedTopicId] = useState<string>(GUIDED_TOPICS[0]?.id ?? '');

  const ageMeta = AGE_GROUPS[child.ageGroup];
  const deepStudyAudience = isDeepStudyTier(child.ageGroup);
  const completedIds = child.completedTopicIds ?? [];

  const filteredTopics = useMemo(
    () => filterGuidedTopics(GUIDED_TOPICS, searchQuery, selectedCategory),
    [searchQuery, selectedCategory]
  );

  useEffect(() => {
    if (filteredTopics.length > 0 && !filteredTopics.some((t) => t.id === selectedTopicId)) {
      setSelectedTopicId(filteredTopics[0].id);
    }
  }, [filteredTopics, selectedTopicId]);

  const topicsByCategory = useMemo(() => {
    const groups: Partial<Record<TopicCategory, GuidedTopic[]>> = {};
    for (const topic of filteredTopics) {
      if (!groups[topic.category]) groups[topic.category] = [];
      groups[topic.category]!.push(topic);
    }
    return groups;
  }, [filteredTopics]);

  const selectedTopic =
    filteredTopics.find((t) => t.id === selectedTopicId) ?? filteredTopics[0] ?? null;
  const isSelectedDone = selectedTopic ? completedIds.includes(selectedTopic.id) : false;

  return (
    <section
      aria-labelledby="topic-explorer-heading"
      className="rounded-3xl border border-[#DFD7C8] bg-white p-6 sm:p-8 space-y-6 shadow-xs"
    >
      {/* Header & Track Context */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#EFEAE0] pb-5">
        <div className="space-y-1.5 max-w-2xl">
          <p className="text-xs font-semibold text-blue-800 inline-flex items-center gap-1.5">
            <Compass className="w-4 h-4" aria-hidden="true" />
            <span>
              Explore Topics ·{' '}
              {deepStudyAudience
                ? `Tailored for ${ageMeta.label} (${ageMeta.ageRange})`
                : 'Teen & Adult Guided Depth Preview'}
            </span>
          </p>
          <h1
            id="topic-explorer-heading"
            className="font-display text-3xl sm:text-4xl font-bold text-stone-900"
          >
            Explore Topics &amp; Guided Lessons
          </h1>
          <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
            Pick a topic from the dropdown or search by keyword, book, or question to walk through a
            guided lesson with historical context, maps, key terms, and deeper passage exploration.
          </p>
        </div>

        <p className="text-xs font-mono font-semibold text-stone-600 tabular-nums shrink-0">
          {completedIds.length} / {GUIDED_TOPICS.length} topics completed
        </p>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Filter guided topics by category"
          className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#EDE6D8]"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-white text-stone-900 shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {category === 'All' ? 'All Topics' : category}
              </button>
            );
          })}
        </div>

        <p className="text-xs text-stone-500 tabular-nums">
          {filteredTopics.length} of {GUIDED_TOPICS.length} topics available
        </p>
      </div>

      {/* Dropdown + Search Toolbar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end rounded-2xl border border-[#E6DFD3] bg-[#FAF7F0] p-4 sm:p-5">
        <div className="lg:col-span-7 min-w-0 space-y-1.5">
          <label
            htmlFor="topic-explorer-select"
            className="block text-xs font-bold text-stone-700"
          >
            Select a Topic to Learn
          </label>
          <div className="flex flex-col sm:flex-row gap-2.5 min-w-0">
            <select
              id="topic-explorer-select"
              value={selectedTopic?.id ?? ''}
              disabled={filteredTopics.length === 0}
              onChange={(e) => setSelectedTopicId(e.target.value)}
              className="w-full sm:flex-1 min-w-0 min-h-[44px] px-3 py-2 rounded-xl border border-[#D6CEC0] bg-white text-sm font-medium text-stone-900 focus:outline-none focus:ring-2 focus:ring-blue-600 disabled:opacity-60"
            >
              {filteredTopics.length === 0 ? (
                <option value="">No matching topics</option>
              ) : (
                (Object.keys(topicsByCategory) as TopicCategory[]).map((cat) => (
                  <optgroup key={cat} label={cat}>
                    {topicsByCategory[cat]!.map((topic) => (
                      <option key={topic.id} value={topic.id}>
                        {topic.title} ({topic.anchorVerseRef})
                      </option>
                    ))}
                  </optgroup>
                ))
              )}
            </select>
            {selectedTopic && (
              <button
                type="button"
                onClick={() => onSelectTopic(selectedTopic)}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-blue-700 text-white text-sm font-semibold hover:bg-blue-800 transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
              >
                <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                <span>Start Guided Lesson</span>
              </button>
            )}
          </div>
        </div>

        {/* Topic Search Input */}
        <div className="lg:col-span-5 min-w-0 space-y-1.5">
          <label htmlFor="topic-search-input" className="block text-xs font-bold text-stone-700">
            Search Topics, Books, or Questions
          </label>
          <div className="relative flex items-center">
            <Search
              className="w-4 h-4 text-stone-400 absolute left-3.5 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="topic-search-input"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search e.g. grace, anxiety, covenant, Mark, Psalms..."
              className="w-full min-h-[44px] pl-10 pr-10 py-2 rounded-xl border border-[#D6CEC0] bg-white text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-blue-600 [&::-webkit-search-cancel-button]:appearance-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear topic search"
                className="absolute right-2 min-h-[32px] min-w-[32px] rounded-lg text-stone-500 hover:bg-stone-100 flex items-center justify-center"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Focused Single-Topic Spotlight Card */}
      {!selectedTopic ? (
        <div className="rounded-2xl border border-[#E6DFD3] bg-[#FAF7F0] p-8 text-center space-y-3">
          <Sparkles className="w-7 h-7 text-blue-700 mx-auto" aria-hidden="true" />
          <div className="space-y-1">
            <h2 className="font-display text-lg font-bold text-stone-900">
              No topics matched “{searchQuery}”
            </h2>
            <p className="text-sm text-stone-600">
              Try a broader word like grace, fear, shepherd, covenant, or switch back to All Topics.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
            }}
            className="min-h-[42px] px-4 py-2 rounded-xl border border-[#DCD4C6] bg-white text-sm font-semibold text-stone-800 hover:bg-stone-50"
          >
            Clear Search &amp; Filters
          </button>
        </div>
      ) : (
        <article
          className={`rounded-2xl border p-6 sm:p-7 space-y-5 ${
            isSelectedDone ? 'border-emerald-200 bg-emerald-50/25' : 'border-[#E6DFD3] bg-[#FAF7F0]/70'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500">
            <span className="font-semibold text-blue-800">
              {selectedTopic.category} · ~{selectedTopic.estimatedMinutes} min study
            </span>
            {isSelectedDone && (
              <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                <span>Completed</span>
              </span>
            )}
          </div>

          <div className="space-y-2 max-w-3xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-stone-900">
              {selectedTopic.title}
            </h2>
            <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
              {selectedTopic.subtitle}
            </p>
          </div>

          <div className="rounded-xl border border-[#E6DFD3] bg-white p-4 space-y-1">
            <p className="text-xs font-semibold text-stone-500">
              Anchor Scripture · {selectedTopic.anchorVerseRef} ({child.preferredTranslation})
            </p>
            <p className="font-display text-base text-stone-800 italic">
              “{selectedTopic.anchorText[child.preferredTranslation]}”
            </p>
            <p className="text-xs text-stone-500 pt-1">
              Key passages: {selectedTopic.scriptureBooks.join(' · ')}
            </p>
          </div>

          <div className="pt-2 border-t border-[#E6DFD3] flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-mono text-stone-600 tabular-nums">
              {selectedTopic.stages.length} study stages · {selectedTopic.keyTerms.length} original
              language terms · {selectedTopic.scholarlySources.length} scholarly sources
            </span>
            <button
              type="button"
              onClick={() => onSelectTopic(selectedTopic)}
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-blue-700 text-white text-sm font-semibold hover:bg-blue-800 transition-colors inline-flex items-center gap-2 whitespace-nowrap"
            >
              <BookOpenCheck className="w-4 h-4" aria-hidden="true" />
              <span>{isSelectedDone ? 'Review Guided Lesson' : 'Open Guided Lesson'}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </article>
      )}
    </section>
  );
};
