import React from 'react';
import { AGE_GROUPS } from '../data/scriptureData';
import { ChildProfile, MainTab } from '../types/quest';

interface TopNavProps {
  activeTab: MainTab;
  onSelectTab: (tab: MainTab) => void;
  activeChild: ChildProfile;
  onOpenProfileSwitcher: () => void;
}

const NAV_ITEMS: { id: MainTab; label: string }[] = [
  { id: 'path', label: 'Path' },
  { id: 'stories', label: 'Stories' },
  { id: 'memory', label: 'Memory' },
  { id: 'badges', label: 'Badges' },
  { id: 'parents', label: 'Parents' },
];

export const TopNav: React.FC<TopNavProps> = ({
  activeTab,
  onSelectTab,
  activeChild,
  onOpenProfileSwitcher,
}) => {
  const ageMeta = AGE_GROUPS[activeChild.ageGroup];

  return (
    <header className="sticky top-0 z-30 bg-[#FAF7F0]/95 backdrop-blur-sm border-b border-[#E6DFD3]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => onSelectTab('path')}
          className="font-display text-2xl font-bold tracking-tight text-stone-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-md px-1"
        >
          Questament
        </button>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-sm font-semibold"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`min-h-[44px] px-2 inline-flex items-center border-b-2 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                  isActive
                    ? 'border-blue-700 text-blue-800'
                    : 'border-transparent text-stone-600 hover:text-stone-900 hover:border-stone-300'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action (Child Profile Switcher) */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenProfileSwitcher}
            aria-label={`Switch child profile, active child ${activeChild.name}, ${ageMeta.ageRange}`}
            className="min-h-[44px] px-4 py-2 rounded-xl bg-stone-900 text-white text-sm font-semibold hover:bg-stone-800 transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <span
              className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
              style={{ backgroundColor: activeChild.avatarColor }}
              aria-hidden="true"
            >
              {activeChild.avatarInitial}
            </span>
            <span>{activeChild.name}</span>
          </button>
        </div>
      </div>

      {/* Tablet / Mobile secondary tab bar for narrow portrait viewports */}
      <nav
        aria-label="Tablet mobile navigation"
        className="md:hidden border-t border-[#E6DFD3] px-2 flex items-center justify-around bg-[#FAF7F0]"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`min-h-[44px] px-2 text-xs font-semibold border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                isActive
                  ? 'border-blue-700 text-blue-800'
                  : 'border-transparent text-stone-600'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
};
