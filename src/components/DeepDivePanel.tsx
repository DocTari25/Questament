import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  BookMarked,
  ChevronDown,
  ChevronUp,
  Compass,
  ExternalLink,
  GraduationCap,
  History,
  Languages,
  Sparkles,
} from 'lucide-react';
import { DeepDiveContext, TranslationCode } from '../types/quest';
import { buildStudyPlatformLinks } from '../utils/studyResources';
import { ExternalStudyResources } from './ExternalStudyResources';
import { RabbitTrailExplorer } from './RabbitTrailExplorer';
import { StudyDiagramVisual } from './StudyDiagramVisual';

export type DeepDiveTab =
  | 'rabbit-trail'
  | 'times'
  | 'authorship'
  | 'maps'
  | 'terms'
  | 'scholarship';

interface DeepDivePanelProps {
  context: DeepDiveContext;
  originTitle: string;
  bookReference: string;
  studyLevelLabel: string;
  translation?: TranslationCode;
  defaultOpen?: boolean;
  openSignal?: { tab: DeepDiveTab; seq: number } | null;
}

export const DeepDivePanel: React.FC<DeepDivePanelProps> = ({
  context,
  originTitle,
  bookReference,
  studyLevelLabel,
  translation = 'ESV',
  defaultOpen = false,
  openSignal = null,
}) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const [activeTab, setActiveTab] = useState<DeepDiveTab>(defaultOpen ? 'rabbit-trail' : 'times');

  useEffect(() => {
    setIsOpen(defaultOpen);
    setActiveTab(defaultOpen ? 'rabbit-trail' : 'times');
  }, [context.storyId, defaultOpen]);

  useEffect(() => {
    if (openSignal) {
      setIsOpen(true);
      setActiveTab(openSignal.tab);
    }
  }, [openSignal]);

  return (
    <section
      aria-label="Dive deeper and go further in biblical study"
      className="rounded-2xl border border-[#DCD4C6] bg-white overflow-hidden"
    >
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left hover:bg-[#FAF7F0] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
      >
        <div className="space-y-0.5">
          <p className="text-xs font-semibold text-blue-800">
            Dive Deeper · Let&apos;s Go Deeper
          </p>
          <h4 className="font-display text-lg font-bold text-stone-900">
            Explore the Passage, Context, Maps &amp; Scholarship
          </h4>
        </div>
        <span className="min-h-[36px] px-3 py-1.5 rounded-xl border border-[#DCD4C6] bg-[#FAF7F0] text-xs font-semibold text-stone-800 inline-flex items-center gap-1.5 shrink-0 whitespace-nowrap">
          <span>{isOpen ? 'Hide Study Notes' : "Let's Go Deeper"}</span>
          {isOpen ? (
            <ChevronUp className="w-4 h-4" aria-hidden="true" />
          ) : (
            <ChevronDown className="w-4 h-4" aria-hidden="true" />
          )}
        </span>
      </button>

      {isOpen && (
        <div className="border-t border-[#E6DFD3] bg-[#FAF7F0] p-5 space-y-5">
          {/* Interactive Tab Controls */}
          <div
            role="tablist"
            aria-label="Deep study sections"
            className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#EAE2D3]"
          >
            {(
              [
                { id: 'rabbit-trail', label: "Let's Go Deeper", icon: Sparkles },
                { id: 'times', label: 'Times & Setting', icon: History },
                { id: 'authorship', label: 'Authorship & Genre', icon: BookMarked },
                { id: 'maps', label: 'Maps & Diagrams', icon: Compass },
                { id: 'terms', label: 'Languages & Links', icon: Languages },
                { id: 'scholarship', label: 'Scholarship', icon: GraduationCap },
              ] as const
            ).map((tab) => {
              const active = activeTab === tab.id;
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-white text-stone-900 shadow-xs'
                      : 'text-stone-700 hover:text-stone-900'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 text-blue-700" aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {activeTab === 'times' && (
            <div className="rounded-2xl border border-[#E6DFD3] bg-white p-5 space-y-3">
              <p className="text-xs font-semibold text-blue-800">{context.historicalTimes.era}</p>
              <h5 className="font-display text-xl font-bold text-stone-900">
                Historical Setting &amp; Cultural World
              </h5>
              <div className="space-y-3 text-sm sm:text-base text-stone-700 leading-relaxed">
                {context.historicalTimes.paragraphs.map((p) => (
                  <p key={p.slice(0, 32)}>{p}</p>
                ))}
              </div>
              <div className="pt-3 border-t border-[#F0EAE0] space-y-1">
                <p className="text-xs font-semibold text-stone-500">Geographical Context</p>
                <p className="text-sm font-semibold text-stone-900">
                  {context.geographicalSetting.region}
                </p>
                <p className="text-sm text-stone-700 leading-relaxed">
                  {context.geographicalSetting.summary}
                </p>
              </div>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setActiveTab('rabbit-trail')}
                  className="text-xs sm:text-sm font-semibold text-blue-700 hover:text-blue-800 inline-flex items-center gap-1.5"
                >
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                  <span>Would you like to go deeper? Explore what comes next</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}

          {activeTab === 'authorship' && (
            <div className="rounded-2xl border border-[#E6DFD3] bg-white p-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pb-3 border-b border-[#F0EAE0]">
                <div>
                  <p className="text-xs font-semibold text-stone-500">Authorship &amp; Tradition</p>
                  <p className="text-sm font-semibold text-stone-900 mt-0.5">
                    {context.authorshipAndGenre.attribution}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-stone-500">Literary Genre</p>
                  <p className="text-sm font-semibold text-stone-900 mt-0.5">
                    {context.authorshipAndGenre.genre}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-stone-500">Original Audience</p>
                  <p className="text-sm font-semibold text-stone-900 mt-0.5">
                    {context.authorshipAndGenre.audience}
                  </p>
                </div>
              </div>

              <div className="space-y-3 text-sm sm:text-base text-stone-700 leading-relaxed">
                {context.authorshipAndGenre.paragraphs.map((p) => (
                  <p key={p.slice(0, 32)}>{p}</p>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'maps' && (
            <div className="space-y-4">
              <StudyDiagramVisual
                kind={context.geographicalSetting.visualKind}
                title={context.geographicalSetting.region}
                caption={context.geographicalSetting.summary}
                callouts={context.geographicalSetting.mapCallouts}
              />
              <StudyDiagramVisual
                kind={context.secondaryDiagramKind}
                caption={context.secondaryDiagramNote}
              />
            </div>
          )}

          {activeTab === 'terms' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-[#E6DFD3] bg-white p-5 space-y-3">
                  <h5 className="font-display text-lg font-bold text-stone-900">
                    Original Language Key Terms
                  </h5>
                  <div className="space-y-3">
                    {context.keyTerms.map((kt) => (
                      <div
                        key={kt.transliteration}
                        className="pb-3 border-b border-[#F2ECE1] last:border-b-0 last:pb-0 space-y-1"
                      >
                        <div className="flex flex-wrap items-baseline gap-2">
                          <span className="text-base font-bold text-stone-900">{kt.term}</span>
                          <span className="text-xs font-mono font-semibold text-blue-800">
                            {kt.transliteration} ({kt.language})
                          </span>
                        </div>
                        <p className="text-sm text-stone-700 leading-relaxed">{kt.meaning}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-[#E6DFD3] bg-white p-5 space-y-3">
                  <h5 className="font-display text-lg font-bold text-stone-900">
                    Scripture Cross-References
                  </h5>
                  <div className="space-y-3">
                    {context.crossReferences.map((cr) => {
                      const bgLink = buildStudyPlatformLinks(cr.reference, translation)[0]?.url;
                      return (
                        <div
                          key={cr.reference}
                          className="pb-3 border-b border-[#F2ECE1] last:border-b-0 last:pb-0 space-y-1"
                        >
                          <a
                            href={bgLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm font-bold text-blue-900 hover:text-blue-700 hover:underline inline-flex items-center gap-1"
                          >
                            <span>{cr.reference}</span>
                            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                          <p className="text-sm text-stone-700 leading-relaxed">{cr.connection}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              <ExternalStudyResources
                reference={bookReference}
                translation={translation}
                variant="full"
                heading="Deepen Your Word Study & Commentary Research"
              />
            </div>
          )}

          {activeTab === 'scholarship' && (
            <div className="rounded-2xl border border-[#E6DFD3] bg-white p-5 space-y-4">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-blue-800">
                  Academic Commentaries, Peer-Reviewed Journals &amp; Contemporary Research
                </p>
                <h5 className="font-display text-xl font-bold text-stone-900">
                  Scholarly Foundation for This Study
                </h5>
              </div>
              <div className="space-y-3">
                {context.scholarlySources.map((source) => (
                  <div
                    key={source.citation}
                    className="rounded-xl border border-[#EDE6D8] bg-[#FAF7F0] p-4 space-y-1.5"
                  >
                    <p className="text-xs font-mono font-semibold text-blue-800">
                      {source.sourceType}
                    </p>
                    <p className="text-sm font-bold text-stone-900">{source.citation}</p>
                    <p className="text-sm text-stone-700 leading-relaxed">{source.keyInsight}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'rabbit-trail' && (
            <RabbitTrailExplorer
              contextKey={`story:${context.storyId}`}
              originTitle={originTitle}
              bookReference={bookReference}
              studyLevelLabel={studyLevelLabel}
              translation={translation}
              scholarlySources={context.scholarlySources}
              starterBranches={context.rabbitTrailStarters}
            />
          )}
        </div>
      )}
    </section>
  );
};
