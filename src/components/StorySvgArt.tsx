import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  Compass,
  Crown,
  Rainbow,
  ScrollText,
  Shield,
  Sparkles,
  Sprout,
} from 'lucide-react';
import { ADULT_STORY_MEDIA, usesRealisticMedia } from '../data/deepStudyData';
import { AgeGroupId, BadgeDefinition } from '../types/quest';

interface StoryArtworkProps {
  imageUrl?: string;
  svgTheme?: 'david' | 'daniel' | 'reformation';
  storyId?: string;
  ageGroup?: AgeGroupId;
  compact?: boolean;
  alt: string;
  className?: string;
}

export const StoryArtwork: React.FC<StoryArtworkProps> = ({
  imageUrl,
  svgTheme,
  storyId,
  ageGroup,
  compact = false,
  alt,
  className = 'w-full h-full object-cover',
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  const realisticMode = usesRealisticMedia(ageGroup);
  const adultMedia = realisticMode && storyId ? ADULT_STORY_MEDIA[storyId] : undefined;
  const resolvedImageUrl = adultMedia?.imageUrl ?? imageUrl;

  useEffect(() => {
    setImgFailed(false);
  }, [resolvedImageUrl]);

  if (adultMedia?.plateKind && adultMedia.plateTitle) {
    if (compact) {
      return (
        <div
          role="img"
          aria-label={alt}
          className="w-full h-full bg-[#EFE9DC] text-blue-900 flex flex-col items-center justify-center"
        >
          {adultMedia.plateKind === 'creation' ? (
            <Compass className="w-7 h-7" aria-hidden="true" />
          ) : (
            <ScrollText className="w-7 h-7" aria-hidden="true" />
          )}
        </div>
      );
    }

    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full bg-[#F6F1E6] p-5 sm:p-6 flex flex-col justify-between text-stone-900 border-b border-[#E6DFD3]"
      >
        <div className="space-y-1.5">
          <p className="text-[11px] font-mono font-semibold text-blue-900 tracking-tight">
            {adultMedia.plateEyebrow}
          </p>
          <h4 className="font-display text-lg sm:text-xl font-bold text-stone-900 leading-snug">
            {adultMedia.plateTitle}
          </h4>
          {adultMedia.plateSummary && (
            <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
              {adultMedia.plateSummary}
            </p>
          )}
        </div>
        {adultMedia.plateHighlights && (
          <ul className="space-y-1.5 pt-2 border-t border-[#DFD7C8]">
            {adultMedia.plateHighlights.map((item, idx) => (
              <li
                key={item}
                className="text-xs font-medium text-stone-800 flex items-baseline gap-2"
              >
                <span className="font-mono text-[11px] font-bold text-blue-800 tabular-nums shrink-0">
                  0{idx + 1}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  }

  if (resolvedImageUrl && !imgFailed) {
    return (
      <img
        src={resolvedImageUrl}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={className}
      />
    );
  }

  if (svgTheme === 'david') {
    return (
      <svg
        viewBox="0 0 800 600"
        role="img"
        aria-label={alt}
        className={className}
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="davidSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FEF3C7" />
            <stop offset="55%" stopColor="#FDE68A" />
            <stop offset="100%" stopColor="#ECFDF5" />
          </linearGradient>
        </defs>
        <rect width="800" height="600" fill="url(#davidSky)" />
        <circle cx="620" cy="140" r="64" fill="#FBBF24" opacity="0.8" />
        <path d="M0 360 Q210 270 430 350 T800 320 L800 600 L0 600 Z" fill="#86EFAC" />
        <path d="M0 430 Q260 360 520 435 T800 410 L800 600 L0 600 Z" fill="#34D399" />
        <path
          d="M120 600 Q320 490 540 530 T800 490 L800 600 Z"
          fill="#60A5FA"
          opacity="0.7"
        />
        {/* Shepherd Harp */}
        <g transform="translate(185, 195)">
          <path
            d="M30 200 C15 120 35 45 95 25 C120 18 145 42 135 85 L110 200 Z"
            fill="none"
            stroke="#92400E"
            strokeWidth="16"
            strokeLinecap="round"
          />
          <line x1="48" y1="70" x2="54" y2="195" stroke="#D97706" strokeWidth="3" />
          <line x1="68" y1="50" x2="72" y2="195" stroke="#D97706" strokeWidth="3" />
          <line x1="88" y1="40" x2="90" y2="195" stroke="#D97706" strokeWidth="3" />
          <line x1="108" y1="45" x2="106" y2="195" stroke="#D97706" strokeWidth="3" />
          <rect x="20" y="192" width="106" height="22" rx="10" fill="#B45309" />
        </g>
        {/* Five Smooth Stones */}
        <g transform="translate(470, 415)">
          <ellipse cx="30" cy="40" rx="28" ry="18" fill="#78716C" />
          <ellipse cx="90" cy="48" rx="24" ry="15" fill="#A8A29E" />
          <ellipse cx="145" cy="36" rx="26" ry="17" fill="#57534E" />
          <ellipse cx="62" cy="18" rx="22" ry="14" fill="#D6D3D1" />
          <ellipse cx="118" cy="15" rx="20" ry="13" fill="#78716C" />
        </g>
        {/* Fluffy Lambs */}
        <g transform="translate(520, 295)">
          <ellipse cx="50" cy="42" rx="40" ry="26" fill="#FFFFFF" />
          <circle cx="88" cy="32" r="16" fill="#F5F5F4" />
          <circle cx="94" cy="29" r="3" fill="#1C1917" />
          <rect x="30" y="60" width="8" height="22" rx="4" fill="#44403C" />
          <rect x="64" y="60" width="8" height="22" rx="4" fill="#44403C" />
        </g>
      </svg>
    );
  }

  if (svgTheme === 'daniel') {
    return (
      <svg
        viewBox="0 0 800 600"
        role="img"
        aria-label={alt}
        className={className}
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="danielNight" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1E3A8A" />
            <stop offset="65%" stopColor="#312E81" />
            <stop offset="100%" stopColor="#4338CA" />
          </linearGradient>
        </defs>
        <rect width="800" height="600" fill="url(#danielNight)" />
        {/* Stone Arch Window */}
        <path
          d="M110 380 L110 155 A90 90 0 0 1 290 155 L290 380 Z"
          fill="#FDE68A"
          opacity="0.92"
        />
        <circle cx="200" cy="145" r="24" fill="#FEF9C3" />
        <polygon points="110,380 290,380 430,560 70,560" fill="#FDE047" opacity="0.16" />
        {/* Stone Floor */}
        <rect x="0" y="420" width="800" height="180" fill="#44403C" />
        {/* Peaceful Golden Lion */}
        <g transform="translate(460, 290)">
          <circle cx="95" cy="88" r="68" fill="#B45309" />
          <circle cx="95" cy="88" r="46" fill="#F59E0B" />
          <ellipse cx="170" cy="135" rx="72" ry="44" fill="#F59E0B" />
          <circle cx="80" cy="80" r="5" fill="#1C1917" />
          <circle cx="110" cy="80" r="5" fill="#1C1917" />
          <path d="M88 96 Q95 104 102 96" stroke="#1C1917" strokeWidth="4" fill="none" />
          <rect x="65" y="158" width="44" height="22" rx="10" fill="#D97706" />
        </g>
        {/* Stars */}
        <circle cx="510" cy="95" r="4" fill="#FEF08A" />
        <circle cx="640" cy="130" r="5" fill="#FEF08A" />
        <circle cx="710" cy="80" r="3" fill="#FEF08A" />
      </svg>
    );
  }

  // Reformation / Fallback Open Bible & Shield of Faith
  return (
    <svg
      viewBox="0 0 800 600"
      role="img"
      aria-label={alt}
      className={className}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="graceDawn" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#EFF6FF" />
          <stop offset="50%" stopColor="#FEF3C7" />
          <stop offset="100%" stopColor="#ECFDF5" />
        </linearGradient>
      </defs>
      <rect width="800" height="600" fill="url(#graceDawn)" />
      <circle cx="400" cy="240" r="190" fill="#FDE68A" opacity="0.45" />
      {/* Open Scripture Book */}
      <g transform="translate(170, 200)">
        <path
          d="M20 60 Q125 25 230 60 L230 250 Q125 215 20 250 Z"
          fill="#FFFFFF"
          stroke="#92400E"
          strokeWidth="10"
        />
        <path
          d="M440 60 Q335 25 230 60 L230 250 Q335 215 440 250 Z"
          fill="#FFFBEB"
          stroke="#92400E"
          strokeWidth="10"
        />
        <line x1="60" y1="105" x2="195" y2="95" stroke="#D6D3D1" strokeWidth="7" strokeLinecap="round" />
        <line x1="60" y1="140" x2="195" y2="130" stroke="#D6D3D1" strokeWidth="7" strokeLinecap="round" />
        <line x1="60" y1="175" x2="180" y2="165" stroke="#D6D3D1" strokeWidth="7" strokeLinecap="round" />
        <line x1="265" y1="95" x2="400" y2="105" stroke="#D6D3D1" strokeWidth="7" strokeLinecap="round" />
        <line x1="265" y1="130" x2="400" y2="140" stroke="#D6D3D1" strokeWidth="7" strokeLinecap="round" />
        <line x1="265" y1="165" x2="385" y2="175" stroke="#D6D3D1" strokeWidth="7" strokeLinecap="round" />
      </g>
      {/* Shield of Faith */}
      <g transform="translate(520, 240)">
        <path
          d="M75 15 L145 45 L135 135 Q125 185 75 215 Q25 185 15 135 L5 45 Z"
          fill="#2563EB"
          stroke="#F59E0B"
          strokeWidth="12"
        />
        <path d="M75 55 L75 165 M40 95 L110 95" stroke="#FEF3C7" strokeWidth="14" strokeLinecap="round" />
      </g>
    </svg>
  );
};

export const BadgeIcon: React.FC<{ iconKey: BadgeDefinition['iconKey']; className?: string }> = ({
  iconKey,
  className = 'w-7 h-7',
}) => {
  switch (iconKey) {
    case 'sprout':
      return <Sprout className={className} aria-hidden="true" />;
    case 'rainbow':
      return <Rainbow className={className} aria-hidden="true" />;
    case 'scroll':
      return <ScrollText className={className} aria-hidden="true" />;
    case 'shepherd':
      return <Sparkles className={className} aria-hidden="true" />;
    case 'compass':
      return <Compass className={className} aria-hidden="true" />;
    case 'shield':
      return <Shield className={className} aria-hidden="true" />;
    case 'crown':
      return <Crown className={className} aria-hidden="true" />;
    case 'book':
    default:
      return <BookOpen className={className} aria-hidden="true" />;
  }
};
