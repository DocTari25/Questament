import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Flame,
  Music,
  RotateCcw,
  ScrollText,
  Star,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { AGE_GROUPS, MEMORY_VERSES, TRANSLATIONS } from '../data/scriptureData';
import { BadgeDefinition, ChildProfile, TranslationCode } from '../types/quest';
import { generateMemoryChallenge, gradeMemoryChallenge } from '../utils/questLogic';
import { soundEngine } from '../utils/soundEngine';

interface MemoryArenaViewProps {
  child: ChildProfile;
  initialVerseId?: string;
  musicEnabled: boolean;
  onToggleMusic: () => void;
  onTranslationUsed: (translation: TranslationCode) => void;
  onMasterVerse: (
    verseId: string,
    translation: TranslationCode
  ) => {
    newlyUnlocked: BadgeDefinition[];
    starsAdded: number;
    streakDays: number;
  };
}

export const MemoryArenaView: React.FC<MemoryArenaViewProps> = ({
  child,
  initialVerseId,
  musicEnabled,
  onToggleMusic,
  onTranslationUsed,
  onMasterVerse,
}) => {
  const [selectedVerseId, setSelectedVerseId] = useState<string>(
    initialVerseId ?? MEMORY_VERSES[0].id
  );
  const [translation, setTranslation] = useState<TranslationCode>(child.preferredTranslation);
  const [showCompare, setShowCompare] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const [selectedWord, setSelectedWord] = useState<string | null>(null);
  const [pickedIndices, setPickedIndices] = useState<number[]>([]);
  const [result, setResult] = useState<{
    correct: boolean;
    message: string;
    starsAdded?: number;
    streakDays?: number;
    newlyUnlocked?: BadgeDefinition[];
  } | null>(null);

  const ageMeta = AGE_GROUPS[child.ageGroup];
  const activeVerse =
    MEMORY_VERSES.find((v) => v.id === selectedVerseId) ?? MEMORY_VERSES[0];

  const challenge = useMemo(
    () => generateMemoryChallenge(activeVerse, translation, child.ageGroup),
    [activeVerse, translation, child.ageGroup]
  );

  const resetAttempt = () => {
    setSelectedWord(null);
    setPickedIndices([]);
    setResult(null);
  };

  const handleSelectVerse = (verseId: string) => {
    setSelectedVerseId(verseId);
    resetAttempt();
  };

  const handleSelectTranslation = (code: TranslationCode) => {
    setTranslation(code);
    onTranslationUsed(code);
    resetAttempt();
  };

  const handleSpeakVerse = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }
    const utterance = new SpeechSynthesisUtterance(
      `${activeVerse.reference}. ${challenge.fullText}`
    );
    utterance.rate = child.ageGroup === 'littles' ? 0.85 : 0.95;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
    setIsSpeaking(true);
  };

  const handlePickChunk = (chunkIdx: number) => {
    if (pickedIndices.includes(chunkIdx)) return;
    setPickedIndices((prev) => [...prev, chunkIdx]);
    setResult(null);
  };

  const handleRemovePicked = (positionIdx: number) => {
    setPickedIndices((prev) => prev.filter((_, idx) => idx !== positionIdx));
    setResult(null);
  };

  const handleCheckAnswer = () => {
    if (challenge.mode === 'missing-word') {
      if (!selectedWord) return;
      const graded = gradeMemoryChallenge(challenge, selectedWord);
      if (graded.correct) {
        const reward = onMasterVerse(activeVerse.id, translation);
        soundEngine.playCelebrationChime();
        setResult({
          correct: true,
          message: graded.message,
          starsAdded: reward.starsAdded,
          streakDays: reward.streakDays,
          newlyUnlocked: reward.newlyUnlocked,
        });
      } else {
        setResult({ correct: false, message: graded.message });
      }
      return;
    }

    const assembledChunks = pickedIndices.map(
      (idx) => challenge.shuffledChunks?.[idx] ?? ''
    );
    const graded = gradeMemoryChallenge(challenge, assembledChunks);
    if (graded.correct) {
      const reward = onMasterVerse(activeVerse.id, translation);
      soundEngine.playCelebrationChime();
      setResult({
        correct: true,
        message: graded.message,
        starsAdded: reward.starsAdded,
        streakDays: reward.streakDays,
        newlyUnlocked: reward.newlyUnlocked,
      });
    } else {
      setResult({ correct: false, message: graded.message });
    }
  };

  const isMastered = child.masteredVerseIds.includes(activeVerse.id);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E6DFD3] pb-5">
        <div className="space-y-1.5">
          <p className="text-sm font-medium text-stone-600">
            {ageMeta.label} ({ageMeta.ageRange}) · {ageMeta.memoryModeDescription}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-stone-900">
            Scripture Memory Challenge
          </h1>
          <p className="text-base text-stone-600 max-w-2xl">
            Practice God’s Word in ESV, NIV, NRSVUe, NASB, or MSG. Complete challenges to
            earn stars, build your daily streak, and unlock scripture badges.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start">
          <button
            type="button"
            onClick={onToggleMusic}
            aria-pressed={musicEnabled}
            className={`min-h-[42px] px-3.5 py-1.5 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap ${
              musicEnabled
                ? 'bg-amber-50 border-amber-400 text-amber-900'
                : 'bg-white border-[#DCD4C6] text-stone-700 hover:bg-stone-50'
            }`}
          >
            {musicEnabled ? (
              <Music className="w-4 h-4 text-amber-700" aria-hidden="true" />
            ) : (
              <VolumeX className="w-4 h-4 text-stone-500" aria-hidden="true" />
            )}
            <span>{musicEnabled ? 'Music On' : 'Music'}</span>
          </button>

          <div
            role="tablist"
            aria-label="Select Bible translation for scripture memory"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#EDE6D8]"
          >
            {TRANSLATIONS.map((t) => {
              const active = translation === t.code;
              return (
                <button
                  key={t.code}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSelectTranslation(t.code)}
                  className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold whitespace-nowrap ${
                    active
                      ? 'bg-white text-blue-800 shadow-xs'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  {t.code}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <aside className="lg:col-span-4 space-y-2.5">
          <h2 className="text-sm font-bold text-stone-700 px-1">
            Memory Verses ({child.masteredVerseIds.length} / {MEMORY_VERSES.length} mastered)
          </h2>
          <div className="space-y-2">
            {MEMORY_VERSES.map((v) => {
              const active = v.id === activeVerse.id;
              const mastered = child.masteredVerseIds.includes(v.id);
              return (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => handleSelectVerse(v.id)}
                  className={`w-full text-left min-h-[56px] px-4 py-3 rounded-2xl border transition-colors flex items-center justify-between gap-3 ${
                    active
                      ? 'bg-white border-blue-600 ring-1 ring-blue-600'
                      : 'bg-white border-[#E6DFD3] hover:bg-stone-50'
                  }`}
                >
                  <div className="min-w-0">
                    <p className="font-display text-base font-bold text-stone-900 truncate">
                      {v.reference}
                    </p>
                    <p className="text-xs text-stone-500 truncate">
                      {v.theme} · {v.testament}
                    </p>
                  </div>
                  {mastered ? (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 shrink-0">
                      <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                      Mastered
                    </span>
                  ) : (
                    <span className="text-xs font-medium text-stone-400 shrink-0">Practice</span>
                  )}
                </button>
              );
            })}
          </div>
        </aside>

        <div className="lg:col-span-8 space-y-5">
          <div className="rounded-3xl border border-[#E6DFD3] bg-white p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-stone-500">
                  {activeVerse.theme} · {translation}
                  {isMastered ? ' · Mastered' : ''}
                </p>
                <h2 className="font-display text-2xl font-bold text-stone-900">
                  {activeVerse.reference}
                </h2>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleSpeakVerse}
                  className="min-h-[44px] px-4 py-2 rounded-xl border border-[#DCD4C6] bg-white text-stone-800 text-xs sm:text-sm font-semibold hover:bg-stone-50 inline-flex items-center gap-1.5 whitespace-nowrap"
                >
                  {isSpeaking ? (
                    <VolumeX className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <Volume2 className="w-4 h-4" aria-hidden="true" />
                  )}
                  <span>{isSpeaking ? 'Stop Audio' : 'Listen to Verse'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowCompare((prev) => !prev)}
                  className="min-h-[44px] px-3.5 py-2 rounded-xl border border-[#DCD4C6] bg-white text-blue-700 text-xs sm:text-sm font-semibold hover:bg-blue-50 whitespace-nowrap"
                >
                  {showCompare ? 'Hide Compare' : 'Compare 5 Versions'}
                </button>
              </div>
            </div>

            {showCompare && (
              <div className="rounded-2xl bg-[#FAF7F0] border border-[#E6DFD3] p-4 space-y-2.5">
                {TRANSLATIONS.map((t) => (
                  <div key={t.code} className="pb-2 border-b border-[#EAE3D5] last:border-b-0">
                    <span className="text-xs font-bold text-blue-800">{t.code}: </span>
                    <span className="text-sm text-stone-800">
                      “{activeVerse.translations[t.code]}”
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-3xl border border-[#E6DFD3] bg-white p-6 space-y-5">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <ScrollText className="w-5 h-5 text-amber-700" aria-hidden="true" />
                <h3 className="font-display text-xl font-bold text-stone-900">
                  {challenge.mode === 'missing-word'
                    ? 'Tap the Missing Word'
                    : 'Build the Scripture Scroll in Order'}
                </h3>
              </div>
              <button
                type="button"
                onClick={resetAttempt}
                className="min-h-[40px] px-3 py-1.5 rounded-xl border border-[#DCD4C6] text-xs font-semibold text-stone-700 hover:bg-stone-50 inline-flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>

            {challenge.mode === 'missing-word' && challenge.promptParts && (
              <div className="space-y-5">
                <div className="rounded-2xl bg-[#FAF7F0] border border-[#E6DFD3] p-6 text-center">
                  <p className="font-display text-2xl sm:text-3xl text-stone-900 leading-relaxed">
                    {challenge.promptParts.before}{' '}
                    <span className="inline-block min-w-[110px] px-3 py-0.5 mx-1 rounded-xl border-2 border-dashed border-blue-500 bg-blue-50 text-blue-800 font-bold">
                      {selectedWord ?? '____'}
                    </span>{' '}
                    {challenge.promptParts.after}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {challenge.options?.map((word) => {
                    const active = selectedWord === word;
                    return (
                      <button
                        key={word}
                        type="button"
                        onClick={() => {
                          setSelectedWord(word);
                          setResult(null);
                        }}
                        className={`min-h-[54px] px-5 py-3 rounded-2xl border text-lg font-bold transition-colors ${
                          active
                            ? 'bg-blue-700 border-blue-700 text-white'
                            : 'bg-white border-[#D6CEC0] text-stone-900 hover:bg-stone-50'
                        }`}
                      >
                        {word}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {challenge.mode === 'phrase-order' && challenge.shuffledChunks && (
              <div className="space-y-5">
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-stone-500">
                    Your Scripture Scroll (tap a placed phrase to remove it):
                  </p>
                  <div className="min-h-[96px] rounded-2xl bg-[#FAF7F0] border-2 border-dashed border-[#D6CEC0] p-4 flex flex-wrap items-center gap-2.5">
                    {pickedIndices.length === 0 ? (
                      <span className="text-sm text-stone-500">
                        Tap phrases from the word bank below in the right order...
                      </span>
                    ) : (
                      pickedIndices.map((chunkIdx, posIdx) => (
                        <button
                          key={`${chunkIdx}-${posIdx}`}
                          type="button"
                          onClick={() => handleRemovePicked(posIdx)}
                          className="min-h-[44px] px-4 py-2 rounded-xl bg-blue-700 text-white text-sm sm:text-base font-semibold hover:bg-blue-800 transition-colors"
                        >
                          {challenge.shuffledChunks?.[chunkIdx]}
                        </button>
                      ))
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-semibold text-stone-500">Phrase Bank:</p>
                  <div className="flex flex-wrap gap-2.5">
                    {challenge.shuffledChunks.map((chunk, idx) => {
                      const alreadyPicked = pickedIndices.includes(idx);
                      return (
                        <button
                          key={`${chunk}-${idx}`}
                          type="button"
                          disabled={alreadyPicked}
                          onClick={() => handlePickChunk(idx)}
                          className={`min-h-[46px] px-4 py-2.5 rounded-xl border text-sm sm:text-base font-semibold transition-colors ${
                            alreadyPicked
                              ? 'bg-stone-100 border-stone-200 text-stone-400 cursor-default'
                              : 'bg-white border-[#D6CEC0] text-stone-900 hover:bg-amber-50 hover:border-amber-400'
                          }`}
                        >
                          {chunk}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={handleCheckAnswer}
                disabled={
                  challenge.mode === 'missing-word'
                    ? !selectedWord
                    : pickedIndices.length !== (challenge.correctChunks?.length ?? 0)
                }
                className="min-h-[48px] px-6 py-2.5 rounded-xl bg-emerald-700 text-white text-base font-semibold hover:bg-emerald-800 disabled:opacity-45 transition-colors"
              >
                Check My Verse
              </button>

              {result && (
                <div
                  role="status"
                  className={`flex-1 min-w-[240px] rounded-xl p-4 text-sm font-medium ${
                    result.correct
                      ? 'bg-emerald-50 border border-emerald-200 text-emerald-900'
                      : 'bg-amber-50 border border-amber-200 text-amber-900'
                  }`}
                >
                  <p>{result.message}</p>
                  {result.correct && result.starsAdded && (
                    <p className="mt-1 font-bold inline-flex flex-wrap items-center gap-2 text-amber-800">
                      <span className="inline-flex items-center gap-1">
                        <Star className="w-4 h-4 fill-amber-400 text-amber-500" aria-hidden="true" />
                        +{result.starsAdded} stars
                      </span>
                      {result.streakDays && (
                        <span className="inline-flex items-center gap-1 text-orange-700">
                          <Flame className="w-4 h-4 text-orange-600" aria-hidden="true" />
                          {result.streakDays}-day streak
                        </span>
                      )}
                      {result.newlyUnlocked && result.newlyUnlocked.length > 0
                        ? `· Unlocked ${result.newlyUnlocked.map((b) => b.title).join(', ')}!`
                        : ''}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
