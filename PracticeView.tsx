import { Volume2, Mic, Square, Play, RotateCw, CheckCircle2, Search } from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
import { GRAMMAR_REFERENCE } from '../data/grammarReference';
import { SPOKEN_PATTERNS } from '../data/spokenPatterns';
import { IPA_CHART, LISTENING_TRACKS, VOCABULARY_ITEMS } from '../data/vocabularyData';
import { PracticeTab, UserState } from '../types';
import { AccentType, speakText, stopSpeaking } from '../utils/speech';

interface PracticeViewProps {
  activeTab: PracticeTab;
  onChangeTab: (tab: PracticeTab) => void;
  userState: UserState;
  onSaveSpokenEntry: (patternId: string, pattern: string, sentence: string) => void;
  onRateFlashcard: (vocabId: string, quality: 'again' | 'good' | 'easy') => void;
  onSolveDailyChallenge: () => void;
}

const PRACTICE_TABS: Array<{ id: PracticeTab; label: string }> = [
  { id: 'spoken-patterns', label: 'Spoken Patterns (32)' },
  { id: 'grammar-library', label: 'Grammar Reference (25)' },
  { id: 'vocabulary', label: 'Vocabulary' },
  { id: 'flashcards', label: 'Flashcards' },
  { id: 'listening', label: 'Listening Studio' },
  { id: 'pronunciation', label: 'Pronunciation & IPA' },
  { id: 'daily-challenge', label: 'Daily Challenge' },
];

export function PracticeView({
  activeTab,
  onChangeTab,
  userState,
  onSaveSpokenEntry,
  onRateFlashcard,
  onSolveDailyChallenge,
}: PracticeViewProps) {
  const [accent, setAccent] = useState<AccentType>('en-GB');
  const [rate, setRate] = useState<number>(0.95);
  const [searchQuery, setSearchQuery] = useState('');
  const [vocabCat, setVocabCat] = useState('All');

  // Spoken pattern builder
  const [patternDrafts, setPatternDrafts] = useState<Record<string, string>>({});

  // Flashcards
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  // Listening Studio
  const [trackIdx, setTrackIdx] = useState(0);
  const [showTranscript, setShowTranscript] = useState(false);
  const [listeningChoice, setListeningChoice] = useState<string>('');

  // Recording Studio
  const [isRecording, setIsRecording] = useState(false);
  const [recordedUrl, setRecordedUrl] = useState<string | null>(null);
  const [micError, setMicError] = useState<string | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  // Daily Challenge
  const todayKey = new Date().toISOString().slice(0, 10);
  const dailyIndex = useMemo(() => {
    const dayNum = Math.floor(Date.now() / 86400000);
    return dayNum % GRAMMAR_REFERENCE.length;
  }, []);
  const dailyGrammar = GRAMMAR_REFERENCE[dailyIndex];
  const dailyVocab = VOCABULARY_ITEMS[dailyIndex % VOCABULARY_ITEMS.length];
  const [dailyInput, setDailyInput] = useState('');
  const [dailyChecked, setDailyChecked] = useState<'idle' | 'correct' | 'retry'>('idle');

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(VOCABULARY_ITEMS.map((v) => v.category)))],
    []
  );

  const filteredVocab = VOCABULARY_ITEMS.filter((v) => {
    const matchCat = vocabCat === 'All' || v.category === vocabCat;
    const q = searchQuery.trim().toLowerCase();
    const matchQ =
      !q ||
      v.word.toLowerCase().includes(q) ||
      v.bn.toLowerCase().includes(q) ||
      v.category.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  const filteredGrammar = GRAMMAR_REFERENCE.filter((g) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      g.title.toLowerCase().includes(q) ||
      g.titleBn.toLowerCase().includes(q) ||
      g.definitionEn.toLowerCase().includes(q)
    );
  });

  const startRecording = async () => {
    setMicError(null);
    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
      setMicError('Audio recording is not supported in this browser environment.');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mr = new MediaRecorder(stream);
      chunksRef.current = [];
      mr.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunksRef.current.push(ev.data);
      };
      mr.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        if (recordedUrl) URL.revokeObjectURL(recordedUrl);
        setRecordedUrl(URL.createObjectURL(blob));
        stream.getTracks().forEach((t) => t.stop());
      };
      recorderRef.current = mr;
      mr.start();
      setIsRecording(true);
    } catch {
      setMicError('Microphone permission was denied. Allow mic access to record self-checks.');
    }
  };

  const stopRecording = () => {
    recorderRef.current?.stop();
    setIsRecording(false);
  };

  const currentTrack = LISTENING_TRACKS[trackIdx];
  const currentCard = VOCABULARY_ITEMS[cardIdx % VOCABULARY_ITEMS.length];
  const cardState = userState.flashcardProgress[currentCard.id];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-20 space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#E4E7EC] pb-6">
        <div className="space-y-1">
          <h1 className="font-display text-3xl font-bold text-[#0F172A]">
            Practice &amp; Reference Studio
          </h1>
          <p className="text-sm text-[#475569]">
            All 32 Spoken Sentence Patterns, 25 Grammar Guides, Vocabulary, Flashcards, UK/US
            Listening Audio, IPA Pronunciation, and Daily Challenges.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="text-[#64748B]">Voice:</span>
          <button
            type="button"
            onClick={() => setAccent('en-GB')}
            className={`px-2.5 py-1.5 rounded border font-medium cursor-pointer ${
              accent === 'en-GB'
                ? 'border-[#0F766E] bg-[#F0FDFA] text-[#0F766E]'
                : 'border-[#E4E7EC] text-[#475569]'
            }`}
          >
            UK
          </button>
          <button
            type="button"
            onClick={() => setAccent('en-US')}
            className={`px-2.5 py-1.5 rounded border font-medium cursor-pointer ${
              accent === 'en-US'
                ? 'border-[#0F766E] bg-[#F0FDFA] text-[#0F766E]'
                : 'border-[#E4E7EC] text-[#475569]'
            }`}
          >
            US
          </button>
          <select
            value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
            aria-label="Audio playback speed"
            className="px-2.5 py-1.5 rounded border border-[#E4E7EC] bg-white text-[#334155]"
          >
            <option value={0.75}>0.75x Slow</option>
            <option value={0.95}>1.0x Normal</option>
            <option value={1.2}>1.2x Fast</option>
          </select>
        </div>
      </div>

      {/* Practice Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2">
        {PRACTICE_TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => {
              onChangeTab(t.id);
              setSearchQuery('');
            }}
            className={`px-3.5 py-2 text-xs font-semibold rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              activeTab === t.id
                ? 'bg-[#0F766E] text-white'
                : 'bg-white border border-[#E4E7EC] text-[#334155] hover:border-[#0F766E]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* TAB 1: 32 Spoken Sentence Patterns */}
      {activeTab === 'spoken-patterns' && (
        <div className="space-y-6">
          <div className="grid md:grid-cols-2 gap-5">
            {SPOKEN_PATTERNS.map((sp) => (
              <div
                key={sp.id}
                className="bg-white border border-[#E4E7EC] rounded-xl p-5 space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-lg font-bold text-[#0F172A]">
                      {sp.pattern}
                    </h3>
                    <span className="font-mono text-xs text-[#64748B]">{sp.level}</span>
                  </div>
                  <code className="block font-mono text-xs text-[#0F766E] bg-[#F0FDFA] px-2.5 py-1.5 rounded">
                    {sp.formula}
                  </code>
                  <p className="font-bn text-sm text-[#334155]">{sp.meaningBn}</p>
                  <p className="text-xs text-[#64748B]">{sp.usageEn}</p>

                  <div className="pt-2 space-y-2 border-t border-[#F1F5F9]">
                    {sp.examples.map((ex) => (
                      <div
                        key={ex.en}
                        className="flex items-start justify-between gap-2 text-xs"
                      >
                        <div>
                          <p className="font-medium text-[#0F172A]">{ex.en}</p>
                          <p className="font-bn text-[#64748B]">{ex.bn}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => speakText(ex.en, { accent, rate })}
                          aria-label={`Listen to ${ex.en}`}
                          className="p-1.5 text-[#0F766E] hover:bg-[#F0FDFA] rounded cursor-pointer shrink-0"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-[#F1F5F9] space-y-2">
                  <p className="text-xs text-[#475569]">{sp.promptTask}</p>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={patternDrafts[sp.id] ?? ''}
                      onChange={(e) =>
                        setPatternDrafts((p) => ({ ...p, [sp.id]: e.target.value }))
                      }
                      placeholder={`Write your own "${sp.pattern.replace('...', '')}..." sentence`}
                      className="flex-1 min-w-0 px-3 py-1.5 text-xs border border-[#CBD5E1] rounded-md focus:border-[#0F766E] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const text = (patternDrafts[sp.id] ?? '').trim();
                        if (!text) return;
                        onSaveSpokenEntry(sp.id, sp.pattern, text);
                        setPatternDrafts((p) => ({ ...p, [sp.id]: '' }));
                      }}
                      className="px-3 py-1.5 text-xs font-semibold text-white bg-[#0F766E] rounded-md whitespace-nowrap cursor-pointer"
                    >
                      Save
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {userState.spokenPracticeEntries.length > 0 && (
            <div className="bg-white border border-[#E4E7EC] rounded-xl p-6 space-y-3">
              <h3 className="font-display text-base font-bold text-[#0F172A]">
                Your Saved Spoken Sentences ({userState.spokenPracticeEntries.length})
              </h3>
              <div className="divide-y divide-[#F1F5F9]">
                {userState.spokenPracticeEntries.slice(0, 12).map((entry) => (
                  <div key={entry.id} className="py-2.5 flex items-center justify-between gap-4 text-sm">
                    <div>
                      <span className="font-mono text-xs text-[#0F766E] mr-2">
                        {entry.pattern}
                      </span>
                      <span className="text-[#0F172A]">{entry.sentence}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => speakText(entry.sentence, { accent, rate })}
                      className="text-xs text-[#0F766E] hover:underline whitespace-nowrap cursor-pointer"
                    >
                      Listen
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: 25 Grammar Reference Library */}
      {activeTab === 'grammar-library' && (
        <div className="space-y-5">
          <div className="relative max-w-md">
            <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search grammar topics (Tense, Voice, Subjunctive...)"
              className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-[#CBD5E1] rounded-md focus:border-[#0F766E] focus:outline-none"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {filteredGrammar.map((g) => (
              <div
                key={g.id}
                className="bg-white border border-[#E4E7EC] rounded-xl p-5 space-y-3"
              >
                <div className="flex items-baseline justify-between gap-2 text-xs font-mono text-[#64748B]">
                  <span>Topic {g.number} · {g.levelTag}</span>
                  <span>Modules {g.moduleRef}</span>
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-[#0F172A]">{g.title}</h3>
                  <p className="font-bn text-xs text-[#475569] mt-0.5">{g.titleBn}</p>
                </div>
                <p className="text-sm text-[#334155] leading-relaxed">{g.definitionEn}</p>
                <p className="font-bn text-xs text-[#475569] leading-relaxed">{g.definitionBn}</p>
                <code className="block font-mono text-xs text-[#0F766E] bg-[#F0FDFA] px-2.5 py-1.5 rounded">
                  {g.structure}
                </code>
                <div className="text-xs text-[#475569] space-y-1">
                  <p>
                    <span className="font-semibold text-[#0F172A]">Types:</span>{' '}
                    {g.types.join(' · ')}
                  </p>
                  <p>
                    <span className="font-semibold text-[#0F172A]">Example:</span>{' '}
                    {g.examples[0]?.en}
                  </p>
                </div>
                <div className="pt-2.5 border-t border-[#F1F5F9] text-xs space-y-0.5">
                  <p className="text-[#B91C1C]">Common error: {g.commonError.wrong}</p>
                  <p className="text-[#0F766E]">Correct: {g.commonError.correct}</p>
                  <p className="font-bn text-[#64748B]">{g.commonError.whyBn}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: Vocabulary Library */}
      {activeTab === 'vocabulary' && (
        <div className="space-y-5">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search English or Bengali meaning..."
                className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-[#CBD5E1] rounded-md"
              />
            </div>
            <div className="flex items-center gap-1.5 overflow-x-auto">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setVocabCat(cat)}
                  className={`px-3 py-2 text-xs font-medium rounded-md whitespace-nowrap cursor-pointer ${
                    vocabCat === cat
                      ? 'bg-[#0F172A] text-white'
                      : 'bg-white border border-[#E4E7EC] text-[#475569]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredVocab.map((v) => (
              <div
                key={v.id}
                className="bg-white border border-[#E4E7EC] rounded-lg p-4 space-y-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="font-display text-base font-bold text-[#0F172A]">{v.word}</div>
                    <div className="font-mono text-xs text-[#64748B]">
                      {v.ipa} · {v.pos} · {v.category}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => speakText(v.word, { accent, rate })}
                    className="p-2 text-[#0F766E] hover:bg-[#F0FDFA] rounded-md cursor-pointer"
                    aria-label={`Pronounce ${v.word}`}
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
                <p className="font-bn text-sm font-medium text-[#0F766E]">{v.bn}</p>
                <p className="text-xs text-[#334155]">{v.exampleEn}</p>
                <p className="font-bn text-xs text-[#64748B]">{v.exampleBn}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: Spaced Repetition Flashcards */}
      {activeTab === 'flashcards' && (
        <div className="max-w-xl mx-auto space-y-5">
          <div className="flex items-center justify-between text-xs text-[#64748B] tabular-nums">
            <span>
              Card {(cardIdx % VOCABULARY_ITEMS.length) + 1} of {VOCABULARY_ITEMS.length}
            </span>
            <span>
              {cardState ? `Box ${cardState.box} · Next review in ${cardState.nextReviewDays}d` : 'New card'}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setFlipped((f) => !f)}
            className="w-full min-h-[260px] bg-white border border-[#E4E7EC] hover:border-[#0F766E] rounded-xl p-8 flex flex-col items-center justify-center text-center gap-4 transition-colors cursor-pointer"
          >
            {!flipped ? (
              <>
                <span className="text-xs font-mono text-[#64748B]">
                  {currentCard.category} · {currentCard.level}
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F172A]">
                  {currentCard.word}
                </h2>
                <span className="font-mono text-sm text-[#0F766E]">{currentCard.ipa}</span>
                <span className="text-xs text-[#94A3B8] inline-flex items-center gap-1 pt-4">
                  <RotateCw className="w-3.5 h-3.5" />
                  Click card to reveal Bengali meaning &amp; example
                </span>
              </>
            ) : (
              <>
                <p className="font-bn text-2xl font-bold text-[#0F766E]">{currentCard.bn}</p>
                <p className="text-sm text-[#0F172A] max-w-md">{currentCard.exampleEn}</p>
                <p className="font-bn text-xs text-[#475569] max-w-md">{currentCard.exampleBn}</p>
                {currentCard.synonym && (
                  <p className="text-xs text-[#64748B]">
                    Synonym: {currentCard.synonym}
                    {currentCard.antonym ? ` · Antonym: ${currentCard.antonym}` : ''}
                  </p>
                )}
              </>
            )}
          </button>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => speakText(`${currentCard.word}. ${currentCard.exampleEn}`, { accent, rate })}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#0F766E] border border-[#0F766E]/30 rounded-md cursor-pointer"
            >
              <Volume2 className="w-4 h-4" />
              Listen
            </button>
            <div className="flex items-center gap-2">
              {(['again', 'good', 'easy'] as const).map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => {
                    onRateFlashcard(currentCard.id, q);
                    setFlipped(false);
                    setCardIdx((i) => i + 1);
                  }}
                  className={`px-4 py-2 text-xs font-semibold rounded-md capitalize cursor-pointer ${
                    q === 'again'
                      ? 'bg-[#FEF2F2] text-[#991B1B] border border-[#FECACA]'
                      : q === 'good'
                      ? 'bg-[#F0FDFA] text-[#0F766E] border border-[#99F6E4]'
                      : 'bg-[#0F766E] text-white'
                  }`}
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: Listening Audio Library */}
      {activeTab === 'listening' && (
        <div className="grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4 space-y-2.5">
            {LISTENING_TRACKS.map((track, idx) => (
              <button
                key={track.id}
                type="button"
                onClick={() => {
                  stopSpeaking();
                  setTrackIdx(idx);
                  setShowTranscript(false);
                  setListeningChoice('');
                }}
                className={`w-full text-left p-4 rounded-lg border transition-colors cursor-pointer ${
                  idx === trackIdx
                    ? 'bg-[#F0FDFA] border-[#0F766E]'
                    : 'bg-white border-[#E4E7EC] hover:border-[#94A3B8]'
                }`}
              >
                <div className="text-xs font-mono text-[#64748B]">
                  {track.level} · {track.category} · {track.durationLabel}
                </div>
                <div className="font-semibold text-sm text-[#0F172A] mt-0.5">{track.title}</div>
                <div className="font-bn text-xs text-[#475569]">{track.titleBn}</div>
              </button>
            ))}
          </div>

          <div className="lg:col-span-8 bg-white border border-[#E4E7EC] rounded-xl p-6 space-y-5">
            <div className="space-y-1">
              <div className="text-xs font-mono text-[#64748B]">
                {currentTrack.level} · {currentTrack.category}
              </div>
              <h2 className="font-display text-xl font-bold text-[#0F172A]">
                {currentTrack.title}
              </h2>
              <p className="font-bn text-sm text-[#475569]">{currentTrack.titleBn}</p>
            </div>

            <div className="flex flex-wrap items-center gap-3 p-4 rounded-lg bg-[#F8FAFC] border border-[#E4E7EC]">
              <button
                type="button"
                onClick={() => speakText(currentTrack.script, { accent, rate })}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] rounded-md cursor-pointer"
              >
                <Play className="w-4 h-4" />
                Play Audio ({accent === 'en-GB' ? 'UK' : 'US'} · {rate}x)
              </button>
              <button
                type="button"
                onClick={stopSpeaking}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium border border-[#CBD5E1] rounded-md text-[#334155] cursor-pointer"
              >
                <Square className="w-3.5 h-3.5" />
                Stop
              </button>
              <button
                type="button"
                onClick={() => setShowTranscript((v) => !v)}
                className="px-4 py-2.5 text-sm font-medium text-[#0F766E] hover:underline cursor-pointer"
              >
                {showTranscript ? 'Hide Transcript' : 'Show Transcript'}
              </button>
            </div>

            {showTranscript && (
              <div className="space-y-2 p-4 rounded-lg border border-[#E4E7EC] text-sm">
                <p className="text-[#0F172A] leading-relaxed">{currentTrack.script}</p>
                <p className="font-bn text-xs text-[#475569] leading-relaxed pt-2 border-t border-[#F1F5F9]">
                  {currentTrack.translationBn}
                </p>
              </div>
            )}

            <div className="space-y-3 pt-2 border-t border-[#F1F5F9]">
              <h3 className="text-sm font-semibold text-[#0F172A]">
                Comprehension Check: {currentTrack.question.prompt}
              </h3>
              <div className="grid sm:grid-cols-2 gap-2">
                {currentTrack.question.options.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setListeningChoice(opt)}
                    className={`text-left px-3.5 py-2.5 text-sm rounded-md border cursor-pointer ${
                      listeningChoice === opt
                        ? 'border-[#0F766E] bg-[#F0FDFA] text-[#0F766E] font-medium'
                        : 'border-[#E4E7EC] text-[#334155]'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
              {listeningChoice && (
                <p
                  className={`text-xs p-3 rounded-md border ${
                    listeningChoice === currentTrack.question.correctAnswer
                      ? 'bg-[#F0FDFA] border-[#99F6E4] text-[#115E59]'
                      : 'bg-[#FEF2F2] border-[#FECACA] text-[#991B1B]'
                  }`}
                >
                  {listeningChoice === currentTrack.question.correctAnswer
                    ? `Correct! ${currentTrack.question.explanationBn}`
                    : `Not quite. Correct answer: ${currentTrack.question.correctAnswer}. ${currentTrack.question.explanationBn}`}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 6: Pronunciation & IPA + Voice Recorder */}
      {activeTab === 'pronunciation' && (
        <div className="space-y-8">
          <div className="bg-white border border-[#E4E7EC] rounded-xl p-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-[#0F172A]">
              Voice Recording &amp; Self-Correction Studio
            </h2>
            <p className="text-sm text-[#475569]">
              Read a sentence aloud, record your voice using your browser microphone, and play it
              back immediately to inspect word stress, clarity, and rhythm. Recordings stay strictly
              in your local browser memory.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              {!isRecording ? (
                <button
                  type="button"
                  onClick={startRecording}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] rounded-md cursor-pointer"
                >
                  <Mic className="w-4 h-4" />
                  Start Recording
                </button>
              ) : (
                <button
                  type="button"
                  onClick={stopRecording}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#B91C1C] rounded-md cursor-pointer"
                >
                  <Square className="w-4 h-4" />
                  Stop Recording
                </button>
              )}
              {recordedUrl && (
                <audio controls src={recordedUrl} className="h-10 max-w-full" />
              )}
            </div>
            {micError && <p className="text-xs text-[#B91C1C]">{micError}</p>}
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {IPA_CHART.map((grp) => (
              <div
                key={grp.group}
                className="bg-white border border-[#E4E7EC] rounded-xl p-5 space-y-3"
              >
                <h3 className="font-display text-base font-bold text-[#0F172A]">{grp.group}</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {grp.items.map((item) => (
                    <button
                      key={item.symbol}
                      type="button"
                      onClick={() => speakText(item.word, { accent, rate: 0.85 })}
                      className="p-3 rounded-lg border border-[#E4E7EC] hover:border-[#0F766E] text-left cursor-pointer"
                    >
                      <div className="font-mono text-lg font-semibold text-[#0F766E]">
                        {item.symbol}
                      </div>
                      <div className="text-xs font-medium text-[#0F172A]">{item.word}</div>
                      <div className="font-bn text-[11px] text-[#64748B]">{item.bn}</div>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 7: Daily Grammar & Vocabulary Challenge */}
      {activeTab === 'daily-challenge' && (
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white border border-[#E4E7EC] rounded-xl p-6 space-y-4">
            <div className="flex items-center justify-between text-xs font-mono text-[#64748B]">
              <span>Daily Vocabulary</span>
              <span>{todayKey}</span>
            </div>
            <h2 className="font-display text-2xl font-bold text-[#0F172A]">{dailyVocab.word}</h2>
            <p className="font-mono text-xs text-[#0F766E]">
              {dailyVocab.ipa} · {dailyVocab.pos}
            </p>
            <p className="font-bn text-base font-medium text-[#334155]">{dailyVocab.bn}</p>
            <p className="text-sm text-[#475569]">{dailyVocab.exampleEn}</p>
            <button
              type="button"
              onClick={() => speakText(`${dailyVocab.word}. ${dailyVocab.exampleEn}`, { accent, rate })}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#0F766E] border border-[#0F766E]/30 rounded-md cursor-pointer"
            >
              <Volume2 className="w-4 h-4" />
              Listen to Word &amp; Example
            </button>
          </div>

          <div className="bg-white border border-[#E4E7EC] rounded-xl p-6 space-y-4">
            <div className="flex items-center justify-between text-xs font-mono text-[#64748B]">
              <span>Daily Grammar Challenge</span>
              {userState.dailyChallengeSolvedDate === todayKey && (
                <span className="inline-flex items-center gap-1 text-[#0F766E] font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Completed today
                </span>
              )}
            </div>
            <p className="text-sm font-semibold text-[#0F172A]">
              Fix this sentence ({dailyGrammar.title}):
            </p>
            <p className="p-3 rounded-md bg-[#FEF2F2] text-sm text-[#991B1B]">
              {dailyGrammar.commonError.wrong}
            </p>
            <input
              type="text"
              value={dailyInput}
              onChange={(e) => {
                setDailyInput(e.target.value);
                setDailyChecked('idle');
              }}
              placeholder="Write the corrected sentence..."
              className="w-full px-3.5 py-2.5 text-sm border border-[#CBD5E1] rounded-md"
            />
            <button
              type="button"
              onClick={() => {
                const norm = (s: string) =>
                  s.trim().toLowerCase().replace(/[.’']/g, "'").replace(/\.$/, '');
                if (norm(dailyInput) === norm(dailyGrammar.commonError.correct)) {
                  setDailyChecked('correct');
                  onSolveDailyChallenge();
                } else {
                  setDailyChecked('retry');
                }
              }}
              className="px-4 py-2 text-xs font-semibold text-white bg-[#0F766E] rounded-md cursor-pointer"
            >
              Check Fix
            </button>
            {dailyChecked === 'correct' && (
              <p className="text-xs text-[#0F766E] font-bn">
                চমৎকার! সঠিক উত্তর: {dailyGrammar.commonError.correct} — {dailyGrammar.commonError.whyBn}
              </p>
            )}
            {dailyChecked === 'retry' && (
              <p className="text-xs text-[#991B1B] font-bn">
                আরেকবার চেষ্টা করুন। ইঙ্গিত: {dailyGrammar.commonError.whyBn}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
