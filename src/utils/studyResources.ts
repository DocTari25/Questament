import { TranslationCode } from '../types/quest';

export type StudyPlatformId =
  | 'biblegateway'
  | 'blueletterbible'
  | 'stepbible'
  | 'studylight'
  | 'biblia';

export interface StudyPlatformLink {
  id: StudyPlatformId;
  name: string;
  domain: string;
  focus: string;
  description: string;
  url: string;
  passageLabel: string;
}

interface BookMapping {
  osis: string;
  bibliaSlug: string;
}

const BOOK_MAPPINGS: Array<{ pattern: RegExp; osis: string; bibliaSlug: string }> = [
  { pattern: /^gen(?:esis)?\.?$/i, osis: 'Gen', bibliaSlug: 'genesis' },
  { pattern: /^exod(?:us)?\.?$/i, osis: 'Exod', bibliaSlug: 'exodus' },
  { pattern: /^lev(?:iticus)?\.?$/i, osis: 'Lev', bibliaSlug: 'leviticus' },
  { pattern: /^num(?:bers)?\.?$/i, osis: 'Num', bibliaSlug: 'numbers' },
  { pattern: /^deut(?:eronomy)?\.?$/i, osis: 'Deut', bibliaSlug: 'deuteronomy' },
  { pattern: /^josh(?:ua)?\.?$/i, osis: 'Josh', bibliaSlug: 'joshua' },
  { pattern: /^judg(?:es)?\.?$/i, osis: 'Judg', bibliaSlug: 'judges' },
  { pattern: /^ruth$/i, osis: 'Ruth', bibliaSlug: 'ruth' },
  { pattern: /^1\s*sam(?:uel)?\.?$/i, osis: '1Sam', bibliaSlug: '1-samuel' },
  { pattern: /^2\s*sam(?:uel)?\.?$/i, osis: '2Sam', bibliaSlug: '2-samuel' },
  { pattern: /^1\s*k(?:in)?gs?\.?$/i, osis: '1Kgs', bibliaSlug: '1-kings' },
  { pattern: /^2\s*k(?:in)?gs?\.?$/i, osis: '2Kgs', bibliaSlug: '2-kings' },
  { pattern: /^1\s*chr(?:onicles)?\.?$/i, osis: '1Chr', bibliaSlug: '1-chronicles' },
  { pattern: /^2\s*chr(?:onicles)?\.?$/i, osis: '2Chr', bibliaSlug: '2-chronicles' },
  { pattern: /^ezra$/i, osis: 'Ezra', bibliaSlug: 'ezra' },
  { pattern: /^neh(?:emiah)?\.?$/i, osis: 'Neh', bibliaSlug: 'nehemiah' },
  { pattern: /^esth(?:er)?\.?$/i, osis: 'Esth', bibliaSlug: 'esther' },
  { pattern: /^job$/i, osis: 'Job', bibliaSlug: 'job' },
  { pattern: /^ps(?:alms?|alm)?\.?$/i, osis: 'Ps', bibliaSlug: 'psalm' },
  { pattern: /^prov(?:erbs)?\.?$/i, osis: 'Prov', bibliaSlug: 'proverbs' },
  { pattern: /^eccl(?:esiastes)?\.?$/i, osis: 'Eccl', bibliaSlug: 'ecclesiastes' },
  { pattern: /^song(?:\s+of\s+solomon|\s+of\s+songs)?$/i, osis: 'Song', bibliaSlug: 'song-of-solomon' },
  { pattern: /^isa(?:iah)?\.?$/i, osis: 'Isa', bibliaSlug: 'isaiah' },
  { pattern: /^jer(?:emiah)?\.?$/i, osis: 'Jer', bibliaSlug: 'jeremiah' },
  { pattern: /^lam(?:entations)?\.?$/i, osis: 'Lam', bibliaSlug: 'lamentations' },
  { pattern: /^ezek(?:iel)?\.?$/i, osis: 'Ezek', bibliaSlug: 'ezekiel' },
  { pattern: /^dan(?:iel)?\.?$/i, osis: 'Dan', bibliaSlug: 'daniel' },
  { pattern: /^hos(?:ea)?\.?$/i, osis: 'Hos', bibliaSlug: 'hosea' },
  { pattern: /^joel$/i, osis: 'Joel', bibliaSlug: 'joel' },
  { pattern: /^amos$/i, osis: 'Amos', bibliaSlug: 'amos' },
  { pattern: /^obad(?:iah)?\.?$/i, osis: 'Obad', bibliaSlug: 'obadiah' },
  { pattern: /^jonah$/i, osis: 'Jonah', bibliaSlug: 'jonah' },
  { pattern: /^mic(?:ah)?\.?$/i, osis: 'Mic', bibliaSlug: 'micah' },
  { pattern: /^nah(?:um)?\.?$/i, osis: 'Nah', bibliaSlug: 'nahum' },
  { pattern: /^hab(?:akkuk)?\.?$/i, osis: 'Hab', bibliaSlug: 'habakkuk' },
  { pattern: /^zeph(?:aniah)?\.?$/i, osis: 'Zeph', bibliaSlug: 'zephaniah' },
  { pattern: /^hag(?:gai)?\.?$/i, osis: 'Hag', bibliaSlug: 'haggai' },
  { pattern: /^zech(?:ariah)?\.?$/i, osis: 'Zech', bibliaSlug: 'zechariah' },
  { pattern: /^mal(?:achi)?\.?$/i, osis: 'Mal', bibliaSlug: 'malachi' },
  { pattern: /^matt(?:hew)?\.?$/i, osis: 'Matt', bibliaSlug: 'matthew' },
  { pattern: /^mark$/i, osis: 'Mark', bibliaSlug: 'mark' },
  { pattern: /^luke$/i, osis: 'Luke', bibliaSlug: 'luke' },
  { pattern: /^john$/i, osis: 'John', bibliaSlug: 'john' },
  { pattern: /^acts$/i, osis: 'Acts', bibliaSlug: 'acts' },
  { pattern: /^rom(?:ans)?\.?$/i, osis: 'Rom', bibliaSlug: 'romans' },
  { pattern: /^1\s*cor(?:inthians)?\.?$/i, osis: '1Cor', bibliaSlug: '1-corinthians' },
  { pattern: /^2\s*cor(?:inthians)?\.?$/i, osis: '2Cor', bibliaSlug: '2-corinthians' },
  { pattern: /^gal(?:atians)?\.?$/i, osis: 'Gal', bibliaSlug: 'galatians' },
  { pattern: /^eph(?:esians)?\.?$/i, osis: 'Eph', bibliaSlug: 'ephesians' },
  { pattern: /^phil(?:ippians)?\.?$/i, osis: 'Phil', bibliaSlug: 'philippians' },
  { pattern: /^col(?:ossians)?\.?$/i, osis: 'Col', bibliaSlug: 'colossians' },
  { pattern: /^1\s*thess(?:alonians)?\.?$/i, osis: '1Thess', bibliaSlug: '1-thessalonians' },
  { pattern: /^2\s*thess(?:alonians)?\.?$/i, osis: '2Thess', bibliaSlug: '2-thessalonians' },
  { pattern: /^1\s*tim(?:othy)?\.?$/i, osis: '1Tim', bibliaSlug: '1-timothy' },
  { pattern: /^2\s*tim(?:othy)?\.?$/i, osis: '2Tim', bibliaSlug: '2-timothy' },
  { pattern: /^titus$/i, osis: 'Titus', bibliaSlug: 'titus' },
  { pattern: /^philem(?:on)?\.?$/i, osis: 'Phlm', bibliaSlug: 'philemon' },
  { pattern: /^heb(?:rews)?\.?$/i, osis: 'Heb', bibliaSlug: 'hebrews' },
  { pattern: /^jas|james$/i, osis: 'Jas', bibliaSlug: 'james' },
  { pattern: /^1\s*pet(?:er)?\.?$/i, osis: '1Pet', bibliaSlug: '1-peter' },
  { pattern: /^2\s*pet(?:er)?\.?$/i, osis: '2Pet', bibliaSlug: '2-peter' },
  { pattern: /^1\s*john$/i, osis: '1John', bibliaSlug: '1-john' },
  { pattern: /^2\s*john$/i, osis: '2John', bibliaSlug: '2-john' },
  { pattern: /^3\s*john$/i, osis: '3John', bibliaSlug: '3-john' },
  { pattern: /^jude$/i, osis: 'Jude', bibliaSlug: 'jude' },
  { pattern: /^rev(?:elation)?\.?$/i, osis: 'Rev', bibliaSlug: 'revelation' },
];

function lookupBookMapping(bookName: string): BookMapping {
  const cleaned = bookName.trim();
  for (const entry of BOOK_MAPPINGS) {
    if (entry.pattern.test(cleaned)) {
      return { osis: entry.osis, bibliaSlug: entry.bibliaSlug };
    }
  }
  const fallback = cleaned.toLowerCase().replace(/\s+/g, '-');
  return { osis: cleaned.replace(/\s+/g, ''), bibliaSlug: fallback };
}

export interface ParsedPassageParts {
  fullNormalized: string;
  primaryPassage: string;
  bookName: string;
  chapter: string;
  verseRange: string;
  osisRef: string;
  bibliaPath: string;
}

export function parsePassageReference(rawReference: string): ParsedPassageParts {
  const normalized = rawReference.replace(/[–—]/g, '-').trim();
  const segments = normalized
    .split(/\s*[&;]\s*/)
    .map((s) => s.trim())
    .filter(Boolean);
  const firstSegment = segments[0] || 'Genesis 1:1';

  const match = firstSegment.match(/^([1-3]?\s*[A-Za-z][A-Za-z\s]*?)\s+(\d+)(.*)$/);
  if (!match) {
    return {
      fullNormalized: normalized.replace(/\s*&\s*/g, '; '),
      primaryPassage: firstSegment,
      bookName: 'Genesis',
      chapter: '1',
      verseRange: '1',
      osisRef: 'Gen.1.1',
      bibliaPath: 'genesis/1/1',
    };
  }

  const bookName = match[1].trim();
  const chapter = match[2];
  const tail = match[3].trim(); // e.g., ":1-2:3", ":35-41", "-17", ""
  const mapping = lookupBookMapping(bookName);

  // Determine STEP Bible OSIS reference
  let osisRef = `${mapping.osis}.${chapter}`;
  let bibliaVersePart = '';

  if (tail.startsWith(':')) {
    const afterColon = tail.slice(1).split(',')[0].trim(); // e.g., "1-2:3" or "35-41"
    if (afterColon.includes(':')) {
      // Cross-chapter range like "1-2:3" -> OSIS "Gen.1.1-Gen.2.3"
      const [startV, endPart] = afterColon.split('-');
      const [endCh, endV] = endPart.split(':');
      osisRef = `${mapping.osis}.${chapter}.${startV || '1'}-${mapping.osis}.${endCh}.${endV || '1'}`;
      bibliaVersePart = `/${startV || '1'}`;
    } else {
      osisRef = `${mapping.osis}.${chapter}.${afterColon}`;
      bibliaVersePart = `/${afterColon}`;
    }
  } else if (tail.startsWith('-')) {
    // Chapter range like "16-17"
    const endCh = tail.slice(1).trim();
    osisRef = `${mapping.osis}.${chapter}-${mapping.osis}.${endCh}`;
    bibliaVersePart = '';
  }

  const fullNormalized = segments
    .map((seg, idx) => {
      if (idx > 0 && /^\d/.test(seg) && !/^[1-3]\s+[A-Za-z]/.test(seg)) {
        return `${bookName} ${seg}`;
      }
      return seg;
    })
    .join('; ');

  return {
    fullNormalized,
    primaryPassage: firstSegment,
    bookName,
    chapter,
    verseRange: tail,
    osisRef,
    bibliaPath: `${mapping.bibliaSlug}/${chapter}${bibliaVersePart}`,
  };
}

function mapTranslationForBibleGateway(t: TranslationCode): string {
  if (t === 'NRSVUe') return 'NRSVUE';
  return t;
}

function mapTranslationForBlb(t: TranslationCode): string {
  switch (t) {
    case 'ESV':
      return 'ESV';
    case 'NIV':
      return 'NIV';
    case 'NASB':
      return 'NASB20';
    case 'NRSVUe':
    case 'MSG':
    default:
      return 'ESV';
  }
}

function mapTranslationForStep(t: TranslationCode): string {
  switch (t) {
    case 'ESV':
      return 'ESV';
    case 'NASB':
      return 'NASB';
    case 'NRSVUe':
      return 'NRSV';
    case 'NIV':
    case 'MSG':
    default:
      return 'ESV';
  }
}

function mapTranslationForBiblia(t: TranslationCode): string {
  switch (t) {
    case 'ESV':
      return 'esv';
    case 'NIV':
      return 'niv';
    case 'NRSVUe':
      return 'nrsvue';
    case 'NASB':
      return 'nasb95';
    case 'MSG':
    default:
      return 'esv';
  }
}

export function buildStudyPlatformLinks(
  reference: string,
  translation: TranslationCode = 'ESV'
): StudyPlatformLink[] {
  const parsed = parsePassageReference(reference);
  const bgVersion = mapTranslationForBibleGateway(translation);
  const blbVersion = mapTranslationForBlb(translation);
  const stepVersion = mapTranslationForStep(translation);
  const bibliaVersion = mapTranslationForBiblia(translation);

  return [
    {
      id: 'biblegateway',
      name: 'Bible Gateway',
      domain: 'biblegateway.com',
      focus: 'Parallel Translations & Study Notes',
      description:
        'Compare full chapters side by side across translations with verse footnotes and audio.',
      url: `https://www.biblegateway.com/passage/?search=${encodeURIComponent(
        parsed.fullNormalized
      )}&version=${encodeURIComponent(bgVersion)}`,
      passageLabel: `${parsed.fullNormalized} (${bgVersion})`,
    },
    {
      id: 'blueletterbible',
      name: 'Blue Letter Bible',
      domain: 'blueletterbible.org',
      focus: 'Interlinear & Strong’s Lexicon',
      description:
        'Inspect word-for-word Hebrew/Greek interlinear tools, Strong’s definitions, and cross-references.',
      url: `https://www.blueletterbible.org/search/preSearch.cfm?Criteria=${encodeURIComponent(
        parsed.primaryPassage
      )}&t=${encodeURIComponent(blbVersion)}`,
      passageLabel: `${parsed.primaryPassage} (${blbVersion})`,
    },
    {
      id: 'stepbible',
      name: 'STEP Bible',
      domain: 'stepbible.org',
      focus: 'Cambridge Hebrew & Greek Morphology',
      description:
        'Tyndale House Cambridge scholarly tool for original-language grammar, parsing, and word meaning.',
      url: `https://www.stepbible.org/?q=version=${encodeURIComponent(
        stepVersion
      )}|reference=${encodeURIComponent(parsed.osisRef)}`,
      passageLabel: `${parsed.primaryPassage} (${stepVersion})`,
    },
    {
      id: 'studylight',
      name: 'StudyLight.org',
      domain: 'studylight.org',
      focus: 'Commentaries & Parallel Study Desk',
      description:
        'Open classic and academic verse-by-verse commentaries alongside lexicons in StudyLight’s Study Desk.',
      url: `https://www.studylight.org/study-desk.html?q1=${encodeURIComponent(
        parsed.primaryPassage
      )}`,
      passageLabel: parsed.primaryPassage,
    },
    {
      id: 'biblia',
      name: 'Biblia.com',
      domain: 'biblia.com',
      focus: 'Logos Digital Study Reader',
      description:
        'Read cleanly in Faithlife’s digital study Bible with linked cross-references and term lookups.',
      url: `https://biblia.com/bible/${encodeURIComponent(bibliaVersion)}/${parsed.bibliaPath}`,
      passageLabel: `${parsed.primaryPassage} (${bibliaVersion.toUpperCase()})`,
    },
  ];
}
