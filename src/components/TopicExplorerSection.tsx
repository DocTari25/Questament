import React, { useMemo, useState } from 'react';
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
  const [selectedTopicId, setSelectedTopicId] = useState<string>(GUIDED_TOPICS[0]?.id ?? '');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | TopicCategory>('All');

  const ageMeta = AGE_GROUPS[child.ageGroup];
  const deepStudyAudience = isDeepStudyTier(child.ageGroup);
  const completedIds = child.completedTopicIds ?? [];

  const filteredTopics = useMemo(
    () => filterGuidedTopics(GUIDED_TOPICS, searchQuery, selectedCategory),
    [searchQuery, selectedCategory]
  );

  const topicsByCategory = useMemo(() => {
    const groups: Record<TopicCategory, GuidedTopic[]> = {
      'Theology & Doctrine': [],
      'Life & Discipleship': [],
      'Biblical History & Context': [],
      'Scripture & Hermeneutics': [],
    };
    for (const topic of GUIDED_TOPICS) {
      groups[topic.category].push(topic);
    }
    return groups;
  }, []);

  const chosenDropdownTopic =
    GUIDED_TOPICS.find((t) => t.id === selectedTopicId) ?? GUIDED_TOPICS[0];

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
              Guided Topic Studio ·{' '}
              {deepStudyAudience
                ? `Tailored for ${ageMeta.label} (${ageMeta.ageRange})`
                : 'Teen & Adult Guided Depth Preview'}
            </span>
          </p>
          <h2
            id="topic-explorer-heading"
            className="font-display text-2xl sm:text-3xl font-bold text-stone-900"
          >
            Explore Topics &amp; Guided Biblical Studies
          </h2>
          <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
            Pick any topic from the dropdown or search by keyword, book, or question. Each guided
            lesson walks through historical context, maps or diagrams, multi-paragraph study, and
            key Hebrew/Greek terms.
          </p>
        </div>

        <p className="text-xs font-mono font-semibold text-stone-600 tabular-nums shrink-0">
          {completedIds.length} / {GUIDED_TOPICS.length} topics completed
        </p>
      </div>

      {/* Dropdown + Search Toolbar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end rounded-2xl border border-[#E6DFD3] bg-[#FAF7F0] p-4 sm:p-5">
        {/* Direct Topic Dropdown */}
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
              value={selectedTopicId}
              onChange={(e) => setSelectedTopicId(e.target.value)}
              className="w-full sm:flex-1 min-w-0 min-h-[44px] px-3 py-2 rounded-xl border border-[#D6CEC0] bg-white text-sm font-medium text-stone-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              {(Object.keys(topicsByCategory) as TopicCategory[]).map((cat) => (
                <optgroup key={cat} label={cat}>
                  {topicsByCategory[cat].map((topic) => (
                    <option key={topic.id} value={topic.id}>
                      {topic.title} ({topic.anchorVerseRef})
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
            {chosenDropdownTopic && (
              <button
                type="button"
                onClick={() => onSelectTopic(chosenDropdownTopic)}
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
              placeholder="Search e.g. grace, anxiety, covenant, Mark, Psalms, canon..."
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
          Showing {filteredTopics.length} of {GUIDED_TOPICS.length} guided lessons
        </p>
      </div>

      {/* Matching Topic Cards */}
      {filteredTopics.length === 0 ? (
        <div className="rounded-2xl border border-[#E6DFD3] bg-[#FAF7F0] p-8 text-center space-y-3">
          <Sparkles className="w-7 h-7 text-blue-700 mx-auto" aria-hidden="true" />
          <div className="space-y-1">
            <h3 className="font-display text-lg font-bold text-stone-900">
              No topics matched “{searchQuery}”
            </h3>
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredTopics.map((topic) => {
            const isDone = completedIds.includes(topic.id);
            return (
              <article
                key={topic.id}
                className={`rounded-2xl border p-5 flex flex-col justify-between gap-4 transition-shadow hover:shadow-md ${
                  isDone ? 'border-emerald-200 bg-emerald-50/20' : 'border-[#E6DFD3] bg-[#FAF7F0]/60'
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-2 text-xs text-stone-500">
                    <span className="font-semibold text-blue-800">
                      {topic.category} · {topic.estimatedMinutes} min
                    </span>
                    {isDone && (
                      <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold shrink-0">
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Studied</span>
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-lg font-bold text-stone-900 leading-snug">
                    {topic.title}
                  </h3>

                  <p className="text-sm text-stone-600 leading-relaxed">{topic.subtitle}</p>

                  <p className="text-xs font-medium text-stone-500">
                    Anchor: <span className="text-stone-700">{topic.anchorVerseRef}</span> ·{' '}
                    {topic.scriptureBooks.slice(0, 2).join(', ')}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#EAE3D5] flex items-center justify-between gap-3">
                  <span className="text-xs font-mono text-stone-500 tabular-nums">
                    {topic.stages.length} study stages · {topic.keyTerms.length} terms
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectTopic(topic)}
                    className="min-h-[42px] px-3.5 py-2 rounded-xl bg-blue-700 text-white text-xs sm:text-sm font-semibold hover:bg-blue-800 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
                  >
                    <BookOpenCheck className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{isDone ? 'Review Lesson' : 'Start Lesson'}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};
