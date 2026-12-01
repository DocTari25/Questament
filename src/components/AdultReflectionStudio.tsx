import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  Keyboard,
  Loader2,
  MessageSquare,
  Mic,
  MicOff,
  RotateCcw,
  Send,
} from 'lucide-react';
import { OpenEndedPrompt, ReflectionTurn, ScholarlySource } from '../types/quest';

interface SpeechRecognitionResultItem {
  0: { transcript: string };
  isFinal: boolean;
}

interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: ArrayLike<SpeechRecognitionResultItem>;
}

interface SpeechRecognitionLike {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

interface AdultReflectionStudioProps {
  contextKey: string;
  contextTitle: string;
  bookReference: string;
  learnerName: string;
  studyLevelLabel: string;
  prompt: OpenEndedPrompt;
  scholarlySources: ScholarlySource[];
  savedTurns?: ReflectionTurn[];
  onSaveTurns: (contextKey: string, turns: ReflectionTurn[]) => void;
}

function getSpeechRecognitionConstructor(): (new () => SpeechRecognitionLike) | null {
  if (typeof window === 'undefined') return null;
  const win = window as unknown as {
    SpeechRecognition?: new () => SpeechRecognitionLike;
    webkitSpeechRecognition?: new () => SpeechRecognitionLike;
  };
  return win.SpeechRecognition ?? win.webkitSpeechRecognition ?? null;
}

function arrayBufferToBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const slice = bytes.subarray(i, i + chunkSize);
    binary += String.fromCharCode(...slice);
  }
  return btoa(binary);
}

const EMPTY_TURNS: ReflectionTurn[] = [];

export const AdultReflectionStudio: React.FC<AdultReflectionStudioProps> = ({
  contextKey,
  contextTitle,
  bookReference,
  learnerName,
  studyLevelLabel,
  prompt,
  scholarlySources,
  savedTurns = EMPTY_TURNS,
  onSaveTurns,
}) => {
  const [inputMethod, setInputMethod] = useState<'keyboard' | 'voice'>('keyboard');
  const [draft, setDraft] = useState('');
  const [turns, setTurns] = useState<ReflectionTurn[]>(savedTurns);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Voice capture states
  const [isListening, setIsListening] = useState(false);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [interimTranscript, setInterimTranscript] = useState('');
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const streamRef = useRef<MediaStream | null>(null);

  useEffect(() => {
    setErrorMessage(null);
  }, [contextKey]);

  useEffect(() => {
    setTurns(savedTurns);
  }, [contextKey, savedTurns]);

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // Ignore cleanup errors
        }
      }
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
        try {
          mediaRecorderRef.current.stop();
        } catch {
          // Ignore cleanup errors
        }
      }
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
      }
    };
  }, []);

  const stopVoiceCapture = () => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // Ignore stop errors
      }
      recognitionRef.current = null;
    }
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      try {
        mediaRecorderRef.current.stop();
      } catch {
        // Ignore stop errors
      }
    }
    setIsListening(false);
    setInterimTranscript('');
  };

  const startVoiceCapture = async () => {
    setErrorMessage(null);
    const SpeechRec = getSpeechRecognitionConstructor();

    if (SpeechRec) {
      try {
        const rec = new SpeechRec();
        rec.continuous = true;
        rec.interimResults = true;
        rec.lang = 'en-US';

        rec.onresult = (event) => {
          let finalized = '';
          let interim = '';
          for (let i = event.resultIndex; i < event.results.length; i++) {
            const result = event.results[i];
            const piece = result[0]?.transcript ?? '';
            if (result.isFinal) {
              finalized += piece;
            } else {
              interim += piece;
            }
          }
          if (finalized) {
            setDraft((prev) => {
              const trimmedPrev = prev.trimEnd();
              return trimmedPrev ? `${trimmedPrev} ${finalized.trim()}` : finalized.trim();
            });
          }
          setInterimTranscript(interim.trim());
        };

        rec.onerror = (event) => {
          setIsListening(false);
          setInterimTranscript('');
          if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
            setErrorMessage(
              'Microphone access was blocked. Allow microphone permission or switch to Keyboard input.'
            );
          } else if (event.error !== 'aborted') {
            setErrorMessage(
              'Live speech dictation had trouble connecting. You can type your answer or try voice again.'
            );
          }
        };

        rec.onend = () => {
          setIsListening(false);
          setInterimTranscript('');
          recognitionRef.current = null;
        };

        recognitionRef.current = rec;
        rec.start();
        setIsListening(true);
        return;
      } catch {
        // Fall through to MediaRecorder + server transcription
      }
    }

    if (
      typeof navigator === 'undefined' ||
      !navigator.mediaDevices ||
      typeof navigator.mediaDevices.getUserMedia !== 'function' ||
      typeof MediaRecorder === 'undefined'
    ) {
      setErrorMessage(
        'Voice recording is not supported in this browser. Please type using Keyboard input.'
      );
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      audioChunksRef.current = [];
      const recorder = new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (evt) => {
        if (evt.data.size > 0) {
          audioChunksRef.current.push(evt.data);
        }
      };

      recorder.onstop = async () => {
        stream.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
        setIsListening(false);

        const blob = new Blob(audioChunksRef.current, {
          type: recorder.mimeType || 'audio/webm',
        });
        audioChunksRef.current = [];
        if (blob.size < 400) return;

        setIsTranscribing(true);
        try {
          const buffer = await blob.arrayBuffer();
          const audioBase64 = arrayBufferToBase64(buffer);
          const res = await fetch('/api/ai/transcribe', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              mimeType: blob.type || 'audio/webm',
              audioBase64,
            }),
          });
          const data = (await res.json()) as { text?: string; error?: string };
          if (!res.ok) {
            setErrorMessage(data.error ?? 'Could not transcribe audio recording.');
          } else if (data.text) {
            setDraft((prev) => {
              const trimmedPrev = prev.trimEnd();
              return trimmedPrev ? `${trimmedPrev} ${data.text}` : data.text!;
            });
          }
        } catch {
          setErrorMessage('Voice transcription failed due to a network error.');
        } finally {
          setIsTranscribing(false);
        }
      };

      recorder.start();
      setIsListening(true);
    } catch {
      setErrorMessage(
        'Microphone access was denied or unavailable. Please allow microphone access or use Keyboard input.'
      );
    }
  };

  const activePromptText = prompt.promptText || prompt.shortPrompt || '';
  const headingTitle = prompt.headingQuestion || 'What do you Think?';

  const scholarlySummary = scholarlySources
    .map((s) => `${s.citation}: ${s.keyInsight}`)
    .join(' | ');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    stopVoiceCapture();
    const cleaned = draft.trim();
    if (cleaned.length < 4) {
      setErrorMessage('Please enter a response before submitting.');
      return;
    }

    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      setErrorMessage(
        'You appear to be offline. Reconnect to submit your answer, or keep writing below.'
      );
      return;
    }

    setErrorMessage(null);
    setIsSubmitting(true);

    const userTurn: ReflectionTurn = {
      id: `turn-u-${Date.now()}`,
      role: 'user',
      text: cleaned,
      format: 'standard',
      inputMethod,
      timestamp: 'Just now',
    };

    try {
      const res = await fetch('/api/ai/dialogue', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contextTitle,
          bookReference,
          scholarlySummary,
          promptQuestion: activePromptText,
          studyLevel: studyLevelLabel,
          learnerName,
          userAnswer: cleaned,
          history: turns.map((t) => ({ role: t.role, text: t.text })),
        }),
      });

      const data = (await res.json()) as { reply?: string; error?: string };
      if (!res.ok || !data.reply) {
        setErrorMessage(data.error ?? 'Unable to generate a response right now. Please try again.');
        return;
      }

      const aiTurn: ReflectionTurn = {
        id: `turn-a-${Date.now() + 1}`,
        role: 'assistant',
        text: data.reply,
        format: 'standard',
        timestamp: 'Just now',
      };

      const nextTurns = [...turns, userTurn, aiTurn];
      setTurns(nextTurns);
      onSaveTurns(contextKey, nextTurns);
      setDraft('');
    } catch {
      setErrorMessage('Network error while submitting your answer. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetThread = () => {
    stopVoiceCapture();
    setTurns([]);
    onSaveTurns(contextKey, []);
    setErrorMessage(null);
  };

  const wordCount = draft.trim() ? draft.trim().split(/\s+/).length : 0;

  return (
    <section
      aria-labelledby="adult-reflection-heading"
      className="rounded-2xl border border-[#D6CEC0] bg-white p-5 sm:p-6 space-y-5"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#EFEAE0] pb-4">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-blue-800">{prompt.scholarlyFocus}</p>
          <h4
            id="adult-reflection-heading"
            className="font-display text-xl sm:text-2xl font-bold text-stone-900"
          >
            {headingTitle}
          </h4>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <div
            role="group"
            aria-label="Choose input method"
            className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#EDE6D8]"
          >
            <button
              type="button"
              onClick={() => {
                stopVoiceCapture();
                setInputMethod('keyboard');
              }}
              aria-pressed={inputMethod === 'keyboard'}
              className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                inputMethod === 'keyboard'
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-stone-700 hover:text-stone-900'
              }`}
            >
              <Keyboard className="w-3.5 h-3.5 text-blue-700" aria-hidden="true" />
              <span>Keyboard</span>
            </button>
            <button
              type="button"
              onClick={() => setInputMethod('voice')}
              aria-pressed={inputMethod === 'voice'}
              className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                inputMethod === 'voice'
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-stone-700 hover:text-stone-900'
              }`}
            >
              <Mic className="w-3.5 h-3.5 text-blue-700" aria-hidden="true" />
              <span>Voice</span>
            </button>
          </div>

          {turns.length > 0 && (
            <button
              type="button"
              onClick={handleResetThread}
              className="min-h-[38px] px-3 py-1.5 rounded-xl border border-[#DCD4C6] bg-[#FAF7F0] text-xs font-semibold text-stone-700 hover:bg-[#EFEAE0] inline-flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Start Fresh</span>
            </button>
          )}
        </div>
      </div>

      {/* Guiding Question */}
      <div className="rounded-xl border border-[#E6DFD3] bg-[#FAF7F0] p-4 space-y-1.5">
        <p className="text-xs font-semibold text-stone-500 inline-flex items-center gap-1.5">
          <BookOpen className="w-3.5 h-3.5 text-blue-700" aria-hidden="true" />
          <span>Question</span>
        </p>
        <p className="text-sm sm:text-base font-medium text-stone-900 leading-relaxed">
          {activePromptText}
        </p>
      </div>

      {/* Conversation History */}
      {turns.length > 0 && (
        <div
          aria-label="Study conversation"
          className="space-y-3 max-h-[380px] overflow-y-auto pr-1"
        >
          {turns.map((turn) => (
            <div
              key={turn.id}
              className={`rounded-2xl p-4 space-y-1.5 ${
                turn.role === 'user'
                  ? 'border border-blue-200 bg-blue-50/70 ml-4 sm:ml-10'
                  : 'border border-[#DCD4C6] bg-[#FAF7F0] mr-4 sm:mr-10'
              }`}
            >
              <p className="text-xs font-semibold text-stone-600 inline-flex items-center gap-1.5">
                {turn.role === 'user' ? (
                  <span>
                    {learnerName}
                    {turn.inputMethod === 'voice' ? ' (Voice)' : ''}
                  </span>
                ) : (
                  <>
                    <MessageSquare className="w-3.5 h-3.5 text-blue-700" aria-hidden="true" />
                    <span className="text-blue-900">Questament</span>
                  </>
                )}
              </p>
              <div className="text-sm sm:text-base text-stone-800 leading-relaxed whitespace-pre-line">
                {turn.text}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Voice Controls Toolbar (when Voice input selected) */}
      {inputMethod === 'voice' && (
        <div className="rounded-xl border border-blue-200 bg-blue-50/60 p-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-0.5">
            <p className="text-xs font-bold text-blue-950">Voice Input Ready</p>
            <p className="text-xs text-stone-700">
              {isTranscribing
                ? 'Transcribing your recorded audio...'
                : isListening
                  ? 'Listening — speak naturally, then tap Stop when finished.'
                  : 'Speak your thoughts aloud and edit anytime before sending.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => (isListening ? stopVoiceCapture() : void startVoiceCapture())}
            disabled={isTranscribing || isSubmitting}
            className={`min-h-[42px] px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap ${
              isListening
                ? 'bg-red-700 text-white hover:bg-red-800'
                : 'bg-blue-700 text-white hover:bg-blue-800'
            } disabled:opacity-50`}
          >
            {isTranscribing ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                <span>Transcribing...</span>
              </>
            ) : isListening ? (
              <>
                <MicOff className="w-4 h-4" aria-hidden="true" />
                <span>Stop</span>
              </>
            ) : (
              <>
                <Mic className="w-4 h-4" aria-hidden="true" />
                <span>Start Voice Input</span>
              </>
            )}
          </button>
        </div>
      )}

      {/* Answer Form */}
      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label
            htmlFor={`reflection-textarea-${contextKey}`}
            className="block text-xs font-semibold text-stone-700 mb-1.5"
          >
            {turns.length > 0 ? 'Your Response' : 'Your Answer'}
          </label>
          <textarea
            id={`reflection-textarea-${contextKey}`}
            rows={4}
            value={interimTranscript ? `${draft}${draft ? ' ' : ''}${interimTranscript}` : draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder={
              inputMethod === 'voice'
                ? 'Tap "Start Voice Input" above or type directly here...'
                : 'Share your candid answer here...'
            }
            className="w-full rounded-xl border border-[#D6CEC0] bg-[#FAF7F0] p-3.5 text-sm sm:text-base text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-blue-600 leading-relaxed"
          />
          <div className="mt-1.5 flex items-center justify-between text-xs text-stone-500 tabular-nums">
            <span>{wordCount} words</span>
            <span>{inputMethod === 'voice' ? 'Voice + Keyboard editable' : 'Keyboard'}</span>
          </div>
        </div>

        {errorMessage && (
          <div
            role="alert"
            className="rounded-xl border border-amber-300 bg-amber-50 p-3 flex items-start gap-2 text-xs sm:text-sm text-amber-950"
          >
            <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{errorMessage}</span>
          </div>
        )}

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isSubmitting || isTranscribing || draft.trim().length < 4}
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-blue-700 text-white text-sm font-semibold hover:bg-blue-800 disabled:opacity-45 inline-flex items-center gap-2 transition-colors"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                <span>Submitting...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>{turns.length > 0 ? 'Reply' : 'Submit Answer'}</span>
              </>
            )}
          </button>
        </div>
      </form>
    </section>
  );
};
