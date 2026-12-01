import React from 'react';
import { BookOpenCheck, ExternalLink } from 'lucide-react';
import { TranslationCode } from '../types/quest';
import { buildStudyPlatformLinks } from '../utils/studyResources';

interface ExternalStudyResourcesProps {
  reference: string;
  translation: TranslationCode;
  variant?: 'compact' | 'full';
  heading?: string;
}

export const ExternalStudyResources: React.FC<ExternalStudyResourcesProps> = ({
  reference,
  translation,
  variant = 'compact',
  heading = 'Illuminate & Study This Passage Further',
}) => {
  const links = buildStudyPlatformLinks(reference, translation);

  if (variant === 'compact') {
    return (
      <div className="pt-3 mt-1 border-t border-[#F0EAE0] space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-stone-600 inline-flex items-center gap-1.5">
            <BookOpenCheck className="w-3.5 h-3.5 text-blue-700" aria-hidden="true" />
            <span>Study Passages &amp; Tools on Trusted Sites:</span>
          </p>
          <span className="text-[11px] text-stone-500">Opens passage in new tab</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {links.map((site) => (
            <a
              key={site.id}
              href={site.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Study ${site.passageLabel} on ${site.name} (${site.domain})`}
              className="min-h-[42px] px-2.5 py-2 rounded-xl border border-[#DCD4C6] bg-[#FAF7F0] hover:bg-[#EFEAE0] hover:border-blue-400 transition-colors flex flex-col justify-between text-left group"
            >
              <span className="flex items-center justify-between gap-1 text-xs font-bold text-stone-900 group-hover:text-blue-900">
                <span className="truncate">{site.name}</span>
                <ExternalLink
                  className="w-3 h-3 text-blue-700 shrink-0"
                  aria-hidden="true"
                />
              </span>
              <span className="text-[10px] font-mono text-stone-500 truncate">
                {site.domain}
              </span>
            </a>
          ))}
        </div>
      </div>
    );
  }

  return (
    <section
      aria-label={heading}
      className="rounded-2xl border border-[#E6DFD3] bg-white p-5 space-y-4"
    >
      <div className="space-y-1">
        <p className="text-xs font-semibold text-blue-800 inline-flex items-center gap-1.5">
          <BookOpenCheck className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Trusted Biblical Research &amp; Lexicon Libraries</span>
        </p>
        <h5 className="font-display text-lg font-bold text-stone-900">{heading}</h5>
        <p className="text-xs sm:text-sm text-stone-600">
          Open <span className="font-semibold text-stone-800">{reference}</span> directly on
          five respected biblical scholarship and commentary platforms for Hebrew/Greek word tools,
          interlinear study, and multi-commentary comparison.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {links.map((site) => (
          <a
            key={site.id}
            href={site.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${site.passageLabel} on ${site.name}`}
            className="rounded-xl border border-[#DCD4C6] bg-[#FAF7F0] hover:bg-[#EFEAE0] hover:border-blue-400 p-4 flex flex-col justify-between gap-2.5 transition-colors group"
          >
            <div className="space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-bold text-stone-900 group-hover:text-blue-900">
                  {site.name}
                </span>
                <ExternalLink className="w-4 h-4 text-blue-700 shrink-0" aria-hidden="true" />
              </div>
              <p className="text-[11px] font-mono font-semibold text-blue-800">{site.domain}</p>
              <p className="text-xs font-semibold text-stone-700">{site.focus}</p>
              <p className="text-xs text-stone-600 leading-relaxed">{site.description}</p>
            </div>
            <p className="pt-2 border-t border-[#E6DFD3] text-[11px] font-semibold text-blue-800 truncate">
              Open {site.passageLabel} →
            </p>
          </a>
        ))}
      </div>
    </section>
  );
};
