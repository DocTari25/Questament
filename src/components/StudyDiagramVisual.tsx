import React, { useState } from 'react';
import { Compass, Layers, MapPin } from 'lucide-react';
import { STUDY_ASSET_PATHS } from '../data/deepStudyData';
import { MapCallout, StudyVisualKind } from '../types/quest';

interface StudyDiagramVisualProps {
  kind: StudyVisualKind;
  caption?: string;
  callouts?: MapCallout[];
  title?: string;
}

const TIMELINE_ERAS = [
  {
    id: 'creation',
    era: 'Primeval & Patriarchs',
    dateLabel: 'Genesis 1–50',
    summary:
      'Creation as God’s good sanctuary, the Noahic covenant of preservation, and God’s promise to bless all nations through Abraham’s family.',
    passages: 'Gen 1:1 · Gen 9:13 · Gen 12:1–3',
  },
  {
    id: 'kingdom',
    era: 'Kingdom of David',
    dateLabel: 'c. 1000 BCE',
    summary:
      'David moves from Bethlehem shepherd fields to Israel’s throne, anchoring the Psalms and the promise of an enduring Shepherd-King.',
    passages: '1 Sam 17 · 2 Sam 7 · Psalm 23',
  },
  {
    id: 'exile',
    era: 'Babylonian Exile',
    dateLabel: '605–539 BCE',
    summary:
      'Captives in Babylon and Persia maintain daily prayer and integrity while prophets foretell a New Covenant written on the heart.',
    passages: 'Daniel 6 · Jer 31:31–34 · Ezek 34',
  },
  {
    id: 'gospels',
    era: 'Gospels in Galilee & Judea',
    dateLabel: 'c. 27–30 CE',
    summary:
      'Jesus calms the Sea of Galilee, teaches neighbor-love on the Jericho road, and reveals Himself as the Good Shepherd who lays down His life.',
    passages: 'Mark 4:35–41 · Luke 10 · John 10',
  },
  {
    id: 'epistles',
    era: 'Early Church Epistles',
    dateLabel: 'c. 48–68 CE',
    summary:
      'Paul and the apostles write letters explaining salvation by grace through faith, reconciling Jews and Gentiles into one living temple.',
    passages: 'Eph 2:8–22 · Eph 6:10–17 · 2 Tim 3:16',
  },
];

const STRUCTURE_PATTERNS = [
  {
    id: 'chiasm',
    name: 'Chiastic Symmetry (A–B–C–B’–A’)',
    example: 'Genesis 6–9 & Daniel 2–7',
    steps: [
      'A — Opening crisis or royal decree',
      'B — Rising waters / trial of faithfulness',
      'C — Central hinge ("God remembered Noah")',
      'B’ — Receding waters / deliverance at dawn',
      'A’ — Renewed covenant & praise',
    ],
    insight:
      'Ancient Hebrew and Aramaic writers frequently placed the central theological turning point right in the middle rather than at the very end.',
  },
  {
    id: 'parallel',
    name: 'Creation & Poetic Parallelism',
    example: 'Genesis 1 & Psalms 23, 56',
    steps: [
      'Days 1–3 Form Realms → Light · Sky/Sea · Dry Land',
      'Days 4–6 Fill Realms → Luminaries · Birds/Fish · Land Life',
      'Day 7 Climax → Sabbath Rest & Sanctification',
    ],
    insight:
      'Instead of rhyming sounds, Hebrew poetry rhymes ideas—pairing two balanced lines or panels to deepen reflection.',
  },
  {
    id: 'epistle',
    name: 'Epistle Flow: Indicative → Imperative',
    example: 'Ephesians 1–3 → 4–6',
    steps: [
      'Part 1 (Identity): What God has done in Christ by grace (Eph 1–3)',
      'Hinge ("Therefore"): Walk worthy of the calling you received (Eph 4:1)',
      'Part 2 (Practice): Compassion, unity & spiritual armor (Eph 4–6)',
    ],
    insight:
      'Paul always grounds ethical commands in received grace—never reversing the order into self-earned salvation.',
  },
];

export const StudyDiagramVisual: React.FC<StudyDiagramVisualProps> = ({
  kind,
  caption,
  callouts = [],
  title,
}) => {
  const [imgError, setImgError] = useState(false);
  const [selectedCalloutIdx, setSelectedCalloutIdx] = useState(0);
  const [selectedEraId, setSelectedEraId] = useState(TIMELINE_ERAS[0].id);
  const [selectedPatternId, setSelectedPatternId] = useState(STRUCTURE_PATTERNS[0].id);

  if (kind === 'diagram-covenant-timeline') {
    const activeEra = TIMELINE_ERAS.find((e) => e.id === selectedEraId) ?? TIMELINE_ERAS[0];
    return (
      <div className="rounded-2xl border border-[#E6DFD3] bg-white p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-blue-800 inline-flex items-center gap-1.5">
            <Compass className="w-4 h-4" aria-hidden="true" />
            Interactive Covenant &amp; Historical Timeline
          </p>
          <span className="text-xs text-stone-500">Tap any era to inspect</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
          {TIMELINE_ERAS.map((era, idx) => {
            const active = era.id === activeEra.id;
            return (
              <button
                key={era.id}
                type="button"
                onClick={() => setSelectedEraId(era.id)}
                aria-pressed={active}
                className={`text-left rounded-xl border p-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                  active
                    ? 'border-blue-700 bg-blue-50 text-stone-900'
                    : 'border-[#E6DFD3] bg-[#FAF7F0] text-stone-700 hover:bg-[#F1ECE0]'
                }`}
              >
                <p className="text-[11px] font-mono font-semibold text-blue-800 tabular-nums">
                  0{idx + 1} · {era.dateLabel}
                </p>
                <p className="mt-1 text-xs font-bold leading-snug">{era.era}</p>
              </button>
            );
          })}
        </div>

        <div className="rounded-xl border border-[#E6DFD3] bg-[#FAF7F0] p-4 space-y-1.5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h4 className="font-display text-base font-bold text-stone-900">{activeEra.era}</h4>
            <span className="text-xs font-mono text-stone-600 tabular-nums">{activeEra.passages}</span>
          </div>
          <p className="text-sm text-stone-700 leading-relaxed">{activeEra.summary}</p>
        </div>

        {caption && <p className="text-xs text-stone-600 leading-relaxed">{caption}</p>}
      </div>
    );
  }

  if (kind === 'diagram-literary-structure') {
    const activePattern =
      STRUCTURE_PATTERNS.find((p) => p.id === selectedPatternId) ?? STRUCTURE_PATTERNS[0];
    return (
      <div className="rounded-2xl border border-[#E6DFD3] bg-white p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-blue-800 inline-flex items-center gap-1.5">
            <Layers className="w-4 h-4" aria-hidden="true" />
            Biblical Literary Structure Diagram
          </p>
          <span className="text-xs text-stone-500">Compare narrative &amp; letter shapes</span>
        </div>

        <div role="tablist" aria-label="Biblical literary structure patterns" className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-[#F1ECE0]">
          {STRUCTURE_PATTERNS.map((pattern) => {
            const active = pattern.id === activePattern.id;
            return (
              <button
                key={pattern.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedPatternId(pattern.id)}
                className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  active ? 'bg-white text-stone-900 shadow-xs' : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {pattern.example}
              </button>
            );
          })}
        </div>

        <div className="rounded-xl border border-[#E6DFD3] bg-[#FAF7F0] p-4 space-y-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h4 className="font-display text-base font-bold text-stone-900">{activePattern.name}</h4>
            <span className="text-xs font-medium text-stone-500">{activePattern.example}</span>
          </div>
          <ol className="space-y-2">
            {activePattern.steps.map((line, i) => (
              <li
                key={line}
                className="rounded-lg border border-[#E6DFD3] bg-white px-3.5 py-2 text-xs sm:text-sm font-medium text-stone-800 flex items-center gap-2.5"
              >
                <span className="font-mono text-xs font-semibold text-blue-800 tabular-nums">
                  {i + 1}.
                </span>
                <span>{line}</span>
              </li>
            ))}
          </ol>
          <p className="text-sm text-stone-700 leading-relaxed">{activePattern.insight}</p>
        </div>

        {caption && <p className="text-xs text-stone-600 leading-relaxed">{caption}</p>}
      </div>
    );
  }

  const imageSrc =
    kind === 'map-ane'
      ? STUDY_ASSET_PATHS.mapAne
      : kind === 'map-galilee'
        ? STUDY_ASSET_PATHS.mapGalilee
        : STUDY_ASSET_PATHS.diagramSanctuary;

  const altText =
    title ??
    (kind === 'map-ane'
      ? 'Historical map of the Ancient Near East and Fertile Crescent'
      : kind === 'map-galilee'
        ? 'Historical map of first-century Galilee, Samaria, and Judea'
        : 'Cross-section diagram of the ancient Israelite sanctuary and courtyard');

  const activeCallout = callouts[selectedCalloutIdx];

  return (
    <div className="rounded-2xl border border-[#E6DFD3] bg-white p-4 sm:p-5 space-y-3">
      <div className="relative rounded-xl overflow-hidden border border-[#E6DFD3] bg-[#F5F0E6]">
        {!imgError ? (
          <img
            src={imageSrc}
            alt={altText}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-auto max-h-[340px] object-cover"
          />
        ) : (
          <div className="p-8 text-center space-y-1 bg-[#F5F0E6] text-stone-700">
            <Compass className="w-8 h-8 mx-auto text-blue-700" aria-hidden="true" />
            <p className="font-display text-base font-bold">{altText}</p>
          </div>
        )}

        {!imgError &&
          callouts.map((pin, idx) => {
            const active = idx === selectedCalloutIdx;
            return (
              <button
                key={pin.label}
                type="button"
                onClick={() => setSelectedCalloutIdx(idx)}
                style={{ left: `${pin.xPercent}%`, top: `${pin.yPercent}%` }}
                aria-label={`Pin ${idx + 1}: ${pin.label}`}
                title={pin.label}
                className={`-translate-x-1/2 -translate-y-1/2 absolute w-8 h-8 rounded-full text-xs font-bold shadow-md transition-transform hover:scale-110 inline-flex items-center justify-center ${
                  active
                    ? 'bg-blue-700 text-white ring-2 ring-white scale-110 z-10'
                    : 'bg-white/95 text-stone-900 border border-stone-400'
                }`}
              >
                {idx + 1}
              </button>
            );
          })}
      </div>

      {callouts.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {callouts.map((pin, idx) => {
            const active = idx === selectedCalloutIdx;
            return (
              <button
                key={pin.label}
                type="button"
                onClick={() => setSelectedCalloutIdx(idx)}
                aria-pressed={active}
                className={`min-h-[36px] px-3 py-1.5 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 transition-colors ${
                  active
                    ? 'border-blue-700 bg-blue-50 text-blue-900'
                    : 'border-[#E6DFD3] bg-[#FAF7F0] text-stone-700 hover:bg-[#F1ECE0]'
                }`}
              >
                <span
                  className={`w-4 h-4 rounded-full text-[10px] font-bold inline-flex items-center justify-center ${
                    active ? 'bg-blue-700 text-white' : 'bg-stone-300 text-stone-800'
                  }`}
                >
                  {idx + 1}
                </span>
                <MapPin className="w-3 h-3 shrink-0 text-blue-700" aria-hidden="true" />
                <span>{pin.label}</span>
              </button>
            );
          })}
        </div>
      )}

      {activeCallout && (
        <div className="rounded-xl border border-[#E6DFD3] bg-[#FAF7F0] p-3.5 space-y-1">
          <p className="text-xs font-bold text-blue-900">{activeCallout.label}</p>
          <p className="text-sm text-stone-700 leading-relaxed">{activeCallout.detail}</p>
        </div>
      )}

      {caption && <p className="text-xs text-stone-600 leading-relaxed">{caption}</p>}
    </div>
  );
};
