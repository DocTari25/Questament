import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  Compass,
  ExternalLink,
  Loader2,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { RabbitTrailStop, ScholarlySource, TranslationCode } from '../types/quest';
import { buildStudyPlatformLinks } from '../utils/studyResources';

interface RabbitTrailExplorerProps {
  contextKey: string;
  originTitle: string;
  bookReference: string;
  studyLevelLabel: string;
  translation?: TranslationCode;
  scholarlySources: ScholarlySource[];
  starterBranches: string[];
}

export const RabbitTrailExplorer: React.FC<RabbitTrailExplorerProps> = ({
  contextKey,
  originTitle,
  bookReference,
  studyLevelLabel,
  translation = 'ESV',
  scholarlySources,
  starterBranches,
}) => {
  const [trailStops, setTrailStops] = useState<RabbitTrailStop[]>([]);
  const [activeStopIndex, setActiveStopIndex] = useState<number>(-1);
  const [customDirection, setCustomDirection] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    setTrailStops([]);
    setActiveStopIndex(-1);
    setCustomDirection('');
    setErrorMessage(null);
  }, [contextKey]);

  const scholarlySummary = scholarlySources
    .map((s) => `${s.citation}: ${s.keyInsight}`)
    .join(' | ');

  const currentStop =
    activeStopIndex >= 0 && activeStopIndex < trailStops.length
      ? trailStops[activeStopIndex]
      : null;

  const followTrail = async (chosenDirection: string) => {
    const trimmed = chosenDirection.trim();
    if (trimmed.length < 3 || isLoading) return;

    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      setErrorMessage(
        'You appear to be offline. Reconnect to explore the next question on this passage.'
      );
      return;
    }

    setErrorMessage(null);
    setIsLoading(true);

    const visibleStops =
      activeStopIndex >= 0 ? trailStops.slice(0, activeStopIndex + 1) : [];

    try {
      const res = await fetch('/api/ai/rabbit-trail', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          originTitle,
          bookReference,
          chosenDirection: trimmed,
          studyLevel: studyLevelLabel,
          scholarlySummary,
          trailTitles: visibleStops.map((s) => s.title),
        }),
      });

      const data = (await res.json()) as {
        title?: string;
        paragraphs?: string[];
        scriptureLinks?: string[];
        invitationQuestion?: string;
        nextBranches?: string[];
        error?: string;
      };

      if (!res.ok || !Array.isArray(data.paragraphs) || data.paragraphs.length === 0) {
        setErrorMessage(
          data.error ?? 'Unable to explore that branch right now. Please try another option.'
        );
        return;
      }

      const newStop: RabbitTrailStop = {
        id: `trail-${Date.now()}`,
        chosenPrompt: trimmed,
        title: data.title || trimmed,
        paragraphs: data.paragraphs,
        scriptureLinks: data.scriptureLinks ?? [],
        invitationQuestion:
          data.invitationQuestion || 'What would you like to explore next?',
        nextBranches: data.nextBranches ?? [],
      };

      const updatedStops = [...visibleStops, newStop];
      setTrailStops(updatedStops);
      setActiveStopIndex(updatedStops.length - 1);
      setCustomDirection('');
    } catch {
      setErrorMessage('Network issue while loading the next stop. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void followTrail(customDirection);
  };

  const handleResetTrail = () => {
    setTrailStops([]);
    setActiveStopIndex(-1);
    setCustomDirection('');
    setErrorMessage(null);
  };

  const availableBranches = currentStop ? currentStop.nextBranches : starterBranches;

  return (
    <div className="rounded-2xl border border-[#D8CEBE] bg-white p-5 sm:p-6 space-y-5">
      {/* Trail Header */}
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#F0EAE0] pb-4">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-blue-800 inline-flex items-center gap-1.5">
            <Compass className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Would You Like to Go Deeper?</span>
          </p>
          <h5 className="font-display text-lg sm:text-xl font-bold text-stone-900">
            Explore the Scripture Text &amp; Connected Threads
          </h5>
          <p className="text-xs sm:text-sm text-stone-600">
            Choose a question about this passage below—or ask your own—to strengthen your grasp of
            the text, cross-references, and historical backdrop.
          </p>
        </div>

        {trailStops.length > 0 && (
          <button
            type="button"
            onClick={handleResetTrail}
            className="min-h-[38px] px-3 py-1.5 rounded-xl border border-[#DCD4C6] bg-[#FAF7F0] text-xs font-semibold text-stone-700 hover:bg-[#EFEAE0] inline-flex items-center gap-1.5 shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Start Over</span>
          </button>
        )}
      </div>

      {/* Breadcrumb History */}
      {trailStops.length > 0 && (
        <nav aria-label="Deeper study path" className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setActiveStopIndex(-1)}
            className={`min-h-[34px] px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
              activeStopIndex === -1
                ? 'bg-blue-700 text-white'
                : 'bg-[#F4EFE4] text-stone-700 hover:bg-[#EAE2D3]'
            }`}
          >
            Start: {originTitle}
          </button>
          {trailStops.map((stop, idx) => {
            const isCurrent = idx === activeStopIndex;
            return (
              <React.Fragment key={stop.id}>
                <ArrowRight className="w-3.5 h-3.5 text-stone-400 shrink-0" aria-hidden="true" />
                <button
                  type="button"
                  onClick={() => setActiveStopIndex(idx)}
                  aria-current={isCurrent ? 'step' : undefined}
                  className={`min-h-[34px] px-3 py-1 rounded-lg text-xs font-semibold transition-colors max-w-[240px] truncate ${
                    isCurrent
                      ? 'bg-blue-700 text-white'
                      : 'bg-[#F4EFE4] text-stone-700 hover:bg-[#EAE2D3]'
                  }`}
                >
                  {idx + 1}. {stop.title}
                </button>
              </React.Fragment>
            );
          })}
        </nav>
      )}

      {/* Active Rabbit Trail Stop Card */}
      {currentStop && (
        <article className="rounded-2xl border border-[#E6DFD3] bg-[#FAF7F0] p-5 space-y-4">
          <div className="space-y-1">
            <p className="text-xs font-mono font-semibold text-blue-800">
              Deeper Study {activeStopIndex + 1} · Exploring “{currentStop.chosenPrompt}”
            </p>
            <h6 className="font-display text-xl font-bold text-stone-900">{currentStop.title}</h6>
          </div>

          <div className="space-y-3 text-sm sm:text-base text-stone-800 leading-relaxed">
            {currentStop.paragraphs.map((para) => (
              <p key={para.slice(0, 32)}>{para}</p>
            ))}
          </div>

          {currentStop.scriptureLinks.length > 0 && (
            <div className="pt-3 border-t border-[#E6DFD3] flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-stone-600 inline-flex items-center gap-1">
                <BookOpen className="w-3.5 h-3.5 text-blue-700" aria-hidden="true" />
                <span>Scripture Links:</span>
              </span>
              {currentStop.scriptureLinks.map((ref) => {
                const url = buildStudyPlatformLinks(ref, translation)[0]?.url;
                return (
                  <a
                    key={ref}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Read ${ref} on Bible Gateway`}
                    className="px-2.5 py-1 rounded-lg bg-white border border-[#DCD4C6] hover:border-blue-400 hover:text-blue-900 text-xs font-semibold text-stone-800 inline-flex items-center gap-1 transition-colors"
                  >
                    <span>{ref}</span>
                    <ExternalLink className="w-3 h-3 text-blue-700" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          )}
        </article>
      )}

      {/* Loading Indicator */}
      {isLoading && (
        <div
          role="status"
          className="rounded-xl border border-blue-200 bg-blue-50/70 p-4 flex items-center gap-2.5 text-sm font-medium text-blue-950"
        >
          <Loader2 className="w-4 h-4 animate-spin text-blue-700 shrink-0" aria-hidden="true" />
          <span>Exploring this passage in Scripture and scholarship...</span>
        </div>
      )}

      {/* Error Message */}
      {errorMessage && (
        <div
          role="alert"
          className="rounded-xl border border-amber-300 bg-amber-50 p-3 flex items-start gap-2 text-xs sm:text-sm text-amber-950"
        >
          <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Deeper-Study Options: "Would you like to explore..." / "Would you like to learn more about..." */}
      <div className="space-y-3">
        <p className="text-xs sm:text-sm font-semibold text-stone-800 inline-flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-blue-700 shrink-0" aria-hidden="true" />
          <span>
            {currentStop
              ? currentStop.invitationQuestion
              : 'Would you like to go deeper? What would you like to explore next?'}
          </span>
        </p>

        <div className="grid grid-cols-1 gap-2.5">
          {availableBranches.map((branch) => (
            <button
              key={branch}
              type="button"
              disabled={isLoading}
              onClick={() => void followTrail(branch)}
              className="w-full min-h-[46px] px-4 py-3 rounded-xl border border-[#DCD4C6] bg-[#FAF7F0] hover:bg-[#EFEAE0] hover:border-blue-400 text-left text-sm font-medium text-stone-900 transition-colors flex items-center justify-between gap-3 disabled:opacity-50"
            >
              <span>{branch}</span>
              <ArrowRight className="w-4 h-4 text-blue-700 shrink-0" aria-hidden="true" />
            </button>
          ))}
        </div>

        {/* Custom Deeper-Study Question Input */}
        <form onSubmit={handleCustomSubmit} className="pt-1 flex flex-col sm:flex-row gap-2.5">
          <label htmlFor={`rabbit-trail-input-${contextKey}`} className="sr-only">
            Ask your own question to go deeper in this passage
          </label>
          <input
            id={`rabbit-trail-input-${contextKey}`}
            type="text"
            value={customDirection}
            onChange={(e) => setCustomDirection(e.target.value)}
            placeholder="Or ask your own question about this passage (e.g., Why does this verse repeat that phrase?)"
            className="flex-1 min-w-0 min-h-[42px] px-3.5 py-2 rounded-xl border border-[#D6CEC0] bg-white text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
          <button
            type="submit"
            disabled={isLoading || customDirection.trim().length < 3}
            className="min-h-[42px] px-4 py-2 rounded-xl bg-blue-700 text-white text-xs sm:text-sm font-semibold hover:bg-blue-800 disabled:opacity-45 inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <span>Explore This</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </form>
      </div>
    </div>
  );
};
