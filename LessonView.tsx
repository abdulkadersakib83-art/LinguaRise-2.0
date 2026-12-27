import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  GraduationCap,
  BookOpen,
  Volume2,
  AlertCircle,
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { ALL_LESSONS, LESSON_MAP, MODULE_MAP } from '../data/curriculumIndex';
import { getFullLesson } from '../data/lessonEngine';
import { LearningMode, MistakeRecord, UserState } from '../types';
import { AccentType, speakText } from '../utils/speech';

interface LessonViewProps {
  lessonId: string;
  mode: LearningMode;
  userState: UserState;
  onChangeMode: (mode: LearningMode) => void;
  onOpenLesson: (lessonId: string) => void;
  onBackToCurriculum: () => void;
  onToggleComplete: (lessonId: string) => void;
  onToggleBookmark: (lessonId: string) => void;
  onSaveNote: (lessonId: string, note: string) => void;
  onRecordQuizResult: (lessonId: string, scorePercent: number, newMistakes: MistakeRecord[]) => void;
}

export function LessonView({
  lessonId,
  mode,
  userState,
  onChangeMode,
  onOpenLesson,
  onBackToCurriculum,
  onToggleComplete,
  onToggleBookmark,
  onSaveNote,
  onRecordQuizResult,
}: LessonViewProps) {
  const meta = LESSON_MAP[lessonId] ?? ALL_LESSONS[0];
  const bundle = getFullLesson(meta);
  const mod = MODULE_MAP[meta.moduleId];
  const currentIdx = ALL_LESSONS.findIndex((l) => l.id === meta.id);
  const prevLesson = currentIdx > 0 ? ALL_LESSONS[currentIdx - 1] : null;
  const nextLesson = currentIdx < ALL_LESSONS.length - 1 ? ALL_LESSONS[currentIdx + 1] : null;

  const [accent, setAccent] = useState<AccentType>('en-GB');
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [noteDraft, setNoteDraft] = useState(userState.notes[meta.id] ?? '');

  useEffect(() => {
    setAnswers({});
    setSubmitted(false);
    setNoteDraft(userState.notes[meta.id] ?? '');
  }, [meta.id]);

  const isCompleted = userState.completedLessonIds.includes(meta.id);
  const isBookmarked = userState.bookmarkedLessonIds.includes(meta.id);

  const handleSubmitQuiz = () => {
    let correct = 0;
    const newMistakes: MistakeRecord[] = [];
    bundle.student.quiz.forEach((q) => {
      const userAns = (answers[q.id] ?? '').trim();
      const normalizedUser = userAns.toLowerCase().replace(/[.’']/g, "'").replace(/\.$/, '');
      const normalizedTarget = q.correctAnswer.toLowerCase().replace(/[.’']/g, "'").replace(/\.$/, '');
      if (normalizedUser === normalizedTarget) {
        correct += 1;
      } else {
        newMistakes.push({
          id: `mk-${Date.now()}-${q.id}`,
          lessonId: meta.id,
          lessonTitle: `${meta.code} ${meta.title}`,
          prompt: q.prompt,
          userAnswer: userAns || '(No answer)',
          correctAnswer: q.correctAnswer,
          explanationBn: q.explanationBn,
          reasonEn: q.reasonEn,
          timestamp: new Date().toLocaleDateString(),
        });
      }
    });
    const pct = bundle.student.quiz.length > 0 ? Math.round((correct / bundle.student.quiz.length) * 100) : 100;
    setSubmitted(true);
    onRecordQuizResult(meta.id, pct, newMistakes);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-20 space-y-8">
      {/* Breadcrumb & Actions */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E4E7EC] pb-5">
        <div className="space-y-1">
          <button
            type="button"
            onClick={onBackToCurriculum}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#475569] hover:text-[#0F766E] cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Curriculum · Module {mod?.code}
          </button>
          <div className="flex flex-wrap items-baseline gap-x-2.5 text-xs font-mono text-[#64748B]">
            <span>Level {meta.levelId}</span>
            <span>·</span>
            <span>Lesson {meta.code}</span>
            <span>·</span>
            <span>{meta.focusSkill}</span>
            <span>·</span>
            <span className="tabular-nums">{meta.estimatedMinutes} min</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A]">
            {meta.title}
          </h1>
          <p className="font-bn text-base text-[#475569]">{meta.titleBn}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onToggleBookmark(meta.id)}
            className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-md border cursor-pointer ${
              isBookmarked
                ? 'bg-[#FFFBEB] border-[#FCD34D] text-[#92400E]'
                : 'bg-white border-[#CBD5E1] text-[#334155] hover:border-[#0F766E]'
            }`}
          >
            <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-[#92400E]' : ''}`} />
            {isBookmarked ? 'Saved' : 'Save'}
          </button>
          <button
            type="button"
            onClick={() => onToggleComplete(meta.id)}
            className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-md cursor-pointer ${
              isCompleted
                ? 'bg-[#F0FDFA] border border-[#0F766E] text-[#0F766E]'
                : 'bg-[#0F766E] text-white hover:bg-[#115E59]'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            {isCompleted ? 'Completed' : 'Mark Complete'}
          </button>
        </div>
      </div>

      {/* Mode Switch + Audio Accent Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white border border-[#E4E7EC] rounded-lg p-3">
        <div className="inline-flex items-center gap-1 p-1 bg-[#F1F5F9] rounded-md">
          <button
            type="button"
            onClick={() => onChangeMode('student')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded transition-colors cursor-pointer ${
              mode === 'student'
                ? 'bg-white text-[#0F766E] shadow-sm'
                : 'text-[#475569] hover:text-[#0F172A]'
            }`}
          >
            <GraduationCap className="w-4 h-4" />
            Student Mode
          </button>
          <button
            type="button"
            onClick={() => onChangeMode('teacher')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded transition-colors cursor-pointer ${
              mode === 'teacher'
                ? 'bg-white text-[#0F766E] shadow-sm'
                : 'text-[#475569] hover:text-[#0F172A]'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            Teacher Mode
          </button>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="text-[#64748B]">Audio Accent:</span>
          <button
            type="button"
            onClick={() => setAccent('en-GB')}
            className={`px-2.5 py-1.5 rounded border font-medium cursor-pointer ${
              accent === 'en-GB'
                ? 'border-[#0F766E] bg-[#F0FDFA] text-[#0F766E]'
                : 'border-[#E4E7EC] text-[#475569]'
            }`}
          >
            British (UK)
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
            American (US)
          </button>
        </div>
      </div>

      {/* STUDENT MODE (12-Part Standard) */}
      {mode === 'student' ? (
        <div className="space-y-8">
          {/* 1–2 Intro & Objectives */}
          <section className="bg-white border border-[#E4E7EC] rounded-xl p-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-[#0F172A]">
              1. Lesson Introduction &amp; Learning Objectives
            </h2>
            <p className="text-sm text-[#334155] leading-relaxed">{bundle.student.introductionEn}</p>
            <p className="font-bn text-sm text-[#475569] leading-relaxed">
              {bundle.student.introductionBn}
            </p>
            <div className="pt-3 border-t border-[#F1F5F9]">
              <h3 className="text-xs font-semibold text-[#64748B] mb-2">
                After this lesson, you will be able to:
              </h3>
              <ul className="space-y-1.5 text-sm text-[#0F172A] list-disc pl-5">
                {bundle.student.objectives.map((obj) => (
                  <li key={obj}>{obj}</li>
                ))}
              </ul>
            </div>
          </section>

          {/* 3 Detailed Bengali Explanation */}
          <section className="bg-white border border-[#E4E7EC] rounded-xl p-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-[#0F172A]">
              2. বাংলা সংজ্ঞা ও বিস্তারিত ব্যাখ্যা
            </h2>
            <p className="font-bn text-sm font-medium text-[#0F766E] bg-[#F0FDFA] p-4 rounded-lg border border-[#CCFBF1] leading-relaxed">
              {bundle.student.definitionBn}
            </p>
            <div className="space-y-2.5 font-bn text-sm text-[#334155] leading-relaxed">
              {bundle.student.detailedExplanationBn.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </section>

          {/* 4 Rules & Formula Breakdown */}
          <section className="bg-white border border-[#E4E7EC] rounded-xl p-6 space-y-5">
            <h2 className="font-display text-lg font-bold text-[#0F172A]">
              3. Rules, Structures &amp; Formula Breakdown
            </h2>
            <div className="divide-y divide-[#F1F5F9] border border-[#E4E7EC] rounded-lg">
              {bundle.student.rules.map((r) => (
                <div key={r.rule} className="p-4 space-y-1.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-semibold text-sm text-[#0F172A]">{r.rule}</span>
                    <code className="font-mono text-xs text-[#0F766E] bg-[#F0FDFA] px-2 py-0.5 rounded">
                      {r.structure}
                    </code>
                  </div>
                  <p className="font-bn text-sm text-[#475569]">{r.explanationBn}</p>
                  {r.exception && (
                    <p className="text-xs text-[#92400E]">Exception: {r.exception}</p>
                  )}
                </div>
              ))}
            </div>

            {bundle.student.formulaBreakdown.length > 0 && (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-[#E4E7EC] text-xs text-[#64748B]">
                      <th className="py-2 pr-4 font-semibold">Part</th>
                      <th className="py-2 pr-4 font-semibold">Role</th>
                      <th className="py-2 pr-4 font-semibold">বাংলা ব্যাখ্যা</th>
                      <th className="py-2 font-semibold">Sample</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F1F5F9]">
                    {bundle.student.formulaBreakdown.map((f, idx) => (
                      <tr key={`${f.part}-${f.role}-${idx}`}>
                        <td className="py-2.5 pr-4 font-mono text-xs font-semibold text-[#0F766E]">
                          {f.part}
                        </td>
                        <td className="py-2.5 pr-4 text-[#0F172A]">{f.role}</td>
                        <td className="py-2.5 pr-4 font-bn text-[#475569]">{f.bn}</td>
                        <td className="py-2.5 text-[#334155] font-mono text-xs">{f.sample}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          {/* 5 Examples with Audio */}
          <section className="bg-white border border-[#E4E7EC] rounded-xl p-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-[#0F172A]">
              4. Examples (Easy → Intermediate → Advanced)
            </h2>
            <div className="divide-y divide-[#E4E7EC]">
              {bundle.student.examples.map((ex, idx) => (
                <div
                  key={idx}
                  className="py-4 first:pt-0 last:pb-0 flex items-start justify-between gap-4"
                >
                  <div className="space-y-1">
                    <span className="text-xs font-mono text-[#64748B]">{ex.level}</span>
                    <p className="text-base font-medium text-[#0F172A]">{ex.en}</p>
                    <p className="font-bn text-sm text-[#475569]">{ex.bn}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => speakText(ex.en, { accent })}
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-[#0F766E] border border-[#0F766E]/30 hover:bg-[#F0FDFA] rounded-md whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    Listen
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* 6–8 Usage, Memory Tricks & Practice */}
          <section className="grid md:grid-cols-2 gap-6">
            <div className="bg-white border border-[#E4E7EC] rounded-xl p-6 space-y-4">
              <h2 className="font-display text-base font-bold text-[#0F172A]">
                5. Real-Life Usage &amp; Memory Tricks
              </h2>
              <ul className="space-y-1.5 text-sm text-[#334155] list-disc pl-5">
                {bundle.student.realLifeUsage.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="pt-3 border-t border-[#F1F5F9] space-y-1.5">
                <h3 className="text-xs font-semibold text-[#0F766E]">Memory Tricks</h3>
                {bundle.student.memoryTricks.map((tip) => (
                  <p key={tip} className="text-sm text-[#475569]">
                    {tip}
                  </p>
                ))}
              </div>
            </div>

            <div className="bg-white border border-[#E4E7EC] rounded-xl p-6 space-y-4">
              <h2 className="font-display text-base font-bold text-[#0F172A]">
                6. Guided &amp; Independent Practice
              </h2>
              <div className="space-y-1.5">
                <h3 className="text-xs font-semibold text-[#64748B]">Guided Practice</h3>
                <ul className="space-y-1.5 text-sm text-[#334155] list-disc pl-5">
                  {bundle.student.guidedPractice.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
              <div className="space-y-1.5 pt-3 border-t border-[#F1F5F9]">
                <h3 className="text-xs font-semibold text-[#64748B]">Independent Practice</h3>
                <ul className="space-y-1.5 text-sm text-[#334155] list-disc pl-5">
                  {bundle.student.independentPractice.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* 9 Four Skills Integration */}
          <section className="bg-white border border-[#E4E7EC] rounded-xl p-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-[#0F172A]">
              7. Four Skills Activity
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Speaking', text: bundle.student.fourSkills.speaking },
                { label: 'Listening', text: bundle.student.fourSkills.listening },
                { label: 'Reading', text: bundle.student.fourSkills.reading },
                { label: 'Writing', text: bundle.student.fourSkills.writing },
              ].map((skill) => (
                <div
                  key={skill.label}
                  className="p-4 rounded-lg bg-[#F8FAFC] border border-[#E4E7EC] space-y-1.5"
                >
                  <div className="text-xs font-semibold text-[#0F766E]">{skill.label}</div>
                  <p className="text-xs text-[#334155] leading-relaxed">{skill.text}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 10 Common Mistakes */}
          <section className="bg-white border border-[#E4E7EC] rounded-xl p-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-[#0F172A]">
              8. Common Mistakes &amp; Fixes
            </h2>
            <div className="space-y-3">
              {bundle.student.commonMistakes.map((m, idx) => (
                <div key={idx} className="p-4 rounded-lg border border-[#E4E7EC] space-y-1.5">
                  <p className="text-sm text-[#B91C1C]">
                    <span className="font-semibold">Wrong:</span> {m.wrong}
                  </p>
                  <p className="text-sm text-[#0F766E]">
                    <span className="font-semibold">Correct:</span> {m.correct}
                  </p>
                  <p className="font-bn text-xs text-[#475569]">{m.reasonBn}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 11 Interactive Quiz */}
          <section className="bg-white border border-[#E4E7EC] rounded-xl p-6 space-y-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-display text-lg font-bold text-[#0F172A]">
                9. Quiz &amp; Instant Assessment
              </h2>
              {userState.lessonScores[meta.id] !== undefined && (
                <span className="font-mono text-xs text-[#0F766E] tabular-nums">
                  Best Score: {userState.lessonScores[meta.id]}%
                </span>
              )}
            </div>

            <div className="space-y-5">
              {bundle.student.quiz.map((q, qIdx) => {
                const userAns = answers[q.id] ?? '';
                const isCorrect =
                  submitted &&
                  userAns.trim().toLowerCase().replace(/[.’']/g, "'").replace(/\.$/, '') ===
                    q.correctAnswer.toLowerCase().replace(/[.’']/g, "'").replace(/\.$/, '');
                return (
                  <div key={q.id} className="p-4 rounded-lg border border-[#E4E7EC] space-y-3">
                    <p className="text-sm font-semibold text-[#0F172A]">
                      {qIdx + 1}. {q.prompt}
                    </p>
                    {q.type === 'mcq' && q.options ? (
                      <div className="grid sm:grid-cols-2 gap-2">
                        {q.options.map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => {
                              setAnswers((prev) => ({ ...prev, [q.id]: opt }));
                              setSubmitted(false);
                            }}
                            className={`text-left px-3.5 py-2.5 text-sm rounded-md border transition-colors cursor-pointer ${
                              userAns === opt
                                ? 'border-[#0F766E] bg-[#F0FDFA] text-[#0F766E] font-medium'
                                : 'border-[#E4E7EC] hover:border-[#94A3B8] text-[#334155]'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    ) : (
                      <input
                        type="text"
                        value={userAns}
                        onChange={(e) => {
                          setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }));
                          setSubmitted(false);
                        }}
                        placeholder="Type the corrected English sentence..."
                        className="w-full px-3.5 py-2.5 text-sm border border-[#CBD5E1] rounded-md focus:border-[#0F766E] focus:outline-none"
                      />
                    )}

                    {submitted && (
                      <div
                        className={`p-3 rounded-md text-xs space-y-1 border ${
                          isCorrect
                            ? 'bg-[#F0FDFA] border-[#99F6E4] text-[#115E59]'
                            : 'bg-[#FEF2F2] border-[#FECACA] text-[#991B1B]'
                        }`}
                      >
                        <div className="flex items-center gap-1.5 font-semibold">
                          {isCorrect ? (
                            <CheckCircle2 className="w-3.5 h-3.5" />
                          ) : (
                            <AlertCircle className="w-3.5 h-3.5" />
                          )}
                          <span>
                            {isCorrect
                              ? 'Correct!'
                              : `Incorrect — Saved to Mistake Notebook. Correct answer: ${q.correctAnswer}`}
                          </span>
                        </div>
                        <p className="text-[#334155]">{q.reasonEn}</p>
                        <p className="font-bn text-[#334155]">{q.explanationBn}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleSubmitQuiz}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] rounded-md cursor-pointer"
              >
                Check Answers
              </button>
              {submitted && (
                <button
                  type="button"
                  onClick={() => {
                    setAnswers({});
                    setSubmitted(false);
                  }}
                  className="px-4 py-2.5 text-sm font-medium text-[#475569] border border-[#CBD5E1] rounded-md cursor-pointer"
                >
                  Retry Quiz
                </button>
              )}
            </div>
          </section>

          {/* 12 Homework, Revision & Personal Notes */}
          <section className="grid md:grid-cols-2 gap-6">
            <div className="bg-white border border-[#E4E7EC] rounded-xl p-6 space-y-4">
              <h2 className="font-display text-base font-bold text-[#0F172A]">
                10. Homework &amp; Revision Notes
              </h2>
              <ul className="space-y-1.5 text-sm text-[#334155] list-disc pl-5">
                {bundle.student.homework.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
              <div className="pt-3 border-t border-[#F1F5F9] space-y-1">
                <h3 className="text-xs font-semibold text-[#0F766E]">Revision Takeaways</h3>
                {bundle.student.revisionNotes.map((r) => (
                  <p key={r} className="text-sm text-[#475569]">
                    {r}
                  </p>
                ))}
              </div>
            </div>

            <div className="bg-white border border-[#E4E7EC] rounded-xl p-6 space-y-3">
              <h2 className="font-display text-base font-bold text-[#0F172A]">
                Personal Lesson Notes
              </h2>
              <textarea
                value={noteDraft}
                onChange={(e) => setNoteDraft(e.target.value)}
                rows={4}
                placeholder="Write your own examples, questions, or reminders here..."
                className="w-full p-3 text-sm border border-[#CBD5E1] rounded-md focus:border-[#0F766E] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => onSaveNote(meta.id, noteDraft)}
                className="px-4 py-2 text-xs font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] rounded-md cursor-pointer"
              >
                Save Note Locally
              </button>
            </div>
          </section>
        </div>
      ) : (
        /* TEACHER MODE (19-Part Standard) */
        <div className="space-y-6">
          <section className="bg-white border border-[#E4E7EC] rounded-xl p-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-[#0F172A]">
              Teaching Objectives, Preparation &amp; Required Materials
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <h3 className="text-xs font-semibold text-[#0F766E] mb-2">Teaching Objectives</h3>
                <ul className="space-y-1.5 text-sm text-[#334155] list-disc pl-4">
                  {bundle.teacher.teachingObjectives.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-xs font-semibold text-[#0F766E] mb-2">Lesson Preparation</h3>
                <ul className="space-y-1.5 text-sm text-[#334155] list-disc pl-4">
                  {bundle.teacher.lessonPreparation.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-xs font-semibold text-[#0F766E] mb-2">Required Materials</h3>
                <ul className="space-y-1.5 text-sm text-[#334155] list-disc pl-4">
                  {bundle.teacher.requiredMaterials.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section className="bg-white border border-[#E4E7EC] rounded-xl p-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-[#0F172A]">
              How to Explain &amp; বিস্তারিত বাংলা Teaching Script
            </h2>
            <ul className="space-y-1.5 text-sm text-[#334155] list-disc pl-5">
              {bundle.teacher.howToExplain.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
            <div className="space-y-2.5 bg-[#F8FAFC] border border-[#E4E7EC] p-4 rounded-lg font-bn text-sm text-[#1E293B] leading-relaxed">
              {bundle.teacher.bengaliScript.map((s, idx) => (
                <p key={idx}>{s}</p>
              ))}
            </div>
          </section>

          <section className="grid md:grid-cols-2 gap-6">
            <div className="bg-white border border-[#E4E7EC] rounded-xl p-6 space-y-3">
              <h2 className="font-display text-base font-bold text-[#0F172A]">
                Board Notes &amp; Formula Explanation
              </h2>
              <div className="bg-[#0F172A] text-[#F8FAFC] font-mono text-xs p-4 rounded-lg space-y-1.5">
                {bundle.teacher.boardNotes.map((line) => (
                  <div key={line}>{line}</div>
                ))}
              </div>
              <p className="text-sm text-[#475569] leading-relaxed">
                {bundle.teacher.formulaExplanation}
              </p>
            </div>

            <div className="bg-white border border-[#E4E7EC] rounded-xl p-6 space-y-3">
              <h2 className="font-display text-base font-bold text-[#0F172A]">
                Teacher–Student Dialogue
              </h2>
              <div className="space-y-2.5">
                {bundle.teacher.teacherStudentDialogue.map((d, idx) => (
                  <div key={idx} className="text-sm border-b border-[#F1F5F9] pb-2 last:border-b-0">
                    <span className="font-semibold text-[#0F766E]">{d.speaker}: </span>
                    <span className="text-[#0F172A]">{d.line}</span>
                    <p className="font-bn text-xs text-[#64748B] mt-0.5">{d.bn}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="bg-white border border-[#E4E7EC] rounded-xl p-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-[#0F172A]">
              Classroom, Pair, Group Activities &amp; Drills
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
              <div className="p-4 rounded-lg bg-[#F8FAFC] border border-[#E4E7EC] space-y-1">
                <div className="text-xs font-semibold text-[#0F766E]">Individual Work</div>
                <p className="text-[#334155] text-xs leading-relaxed">
                  {bundle.teacher.individualWork}
                </p>
              </div>
              <div className="p-4 rounded-lg bg-[#F8FAFC] border border-[#E4E7EC] space-y-1">
                <div className="text-xs font-semibold text-[#0F766E]">Pair Work</div>
                <p className="text-[#334155] text-xs leading-relaxed">{bundle.teacher.pairWork}</p>
              </div>
              <div className="p-4 rounded-lg bg-[#F8FAFC] border border-[#E4E7EC] space-y-1">
                <div className="text-xs font-semibold text-[#0F766E]">Group Work</div>
                <p className="text-[#334155] text-xs leading-relaxed">
                  {bundle.teacher.groupWork}
                </p>
              </div>
              <div className="p-4 rounded-lg bg-[#F8FAFC] border border-[#E4E7EC] space-y-1">
                <div className="text-xs font-semibold text-[#0F766E]">Homework Guidance</div>
                <p className="text-[#334155] text-xs leading-relaxed">
                  {bundle.teacher.homeworkInstructions}
                </p>
              </div>
            </div>
            <div className="grid md:grid-cols-3 gap-5 pt-3 border-t border-[#F1F5F9] text-sm">
              <div>
                <h3 className="text-xs font-semibold text-[#64748B] mb-1.5">Speaking Drills</h3>
                <ul className="list-disc pl-4 space-y-1 text-[#334155] text-xs">
                  {bundle.teacher.speakingDrills.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-xs font-semibold text-[#64748B] mb-1.5">Listening Activities</h3>
                <ul className="list-disc pl-4 space-y-1 text-[#334155] text-xs">
                  {bundle.teacher.listeningActivities.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-xs font-semibold text-[#64748B] mb-1.5">
                  Error Correction Techniques
                </h3>
                <ul className="list-disc pl-4 space-y-1 text-[#334155] text-xs">
                  {bundle.teacher.errorCorrectionTechniques.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section className="grid lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-white border border-[#E4E7EC] rounded-xl p-6 space-y-3 overflow-x-auto">
              <h2 className="font-display text-base font-bold text-[#0F172A]">
                Assessment Rubric
              </h2>
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-[#E4E7EC] text-[#64748B]">
                    <th className="py-2 pr-3 font-semibold">Criterion</th>
                    <th className="py-2 pr-3 font-semibold">Excellent</th>
                    <th className="py-2 pr-3 font-semibold">Developing</th>
                    <th className="py-2 font-semibold">Needs Work</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F1F5F9]">
                  {bundle.teacher.assessmentRubric.map((row) => (
                    <tr key={row.criterion}>
                      <td className="py-2.5 pr-3 font-semibold text-[#0F172A]">{row.criterion}</td>
                      <td className="py-2.5 pr-3 text-[#0F766E]">{row.excellent}</td>
                      <td className="py-2.5 pr-3 text-[#475569]">{row.developing}</td>
                      <td className="py-2.5 text-[#92400E]">{row.needsWork}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="lg:col-span-5 bg-white border border-[#E4E7EC] rounded-xl p-6 space-y-3">
              <h2 className="font-display text-base font-bold text-[#0F172A]">
                Time Management &amp; Evaluation
              </h2>
              <div className="divide-y divide-[#F1F5F9]">
                {bundle.teacher.timeManagement.map((t) => (
                  <div key={t.phase} className="py-2 flex items-baseline justify-between gap-2 text-xs">
                    <div>
                      <span className="font-semibold text-[#0F172A]">{t.phase}</span>
                      <span className="text-[#64748B]"> · {t.focus}</span>
                    </div>
                    <span className="font-mono text-[#0F766E] tabular-nums shrink-0">
                      {t.minutes} min
                    </span>
                  </div>
                ))}
              </div>
              <div className="pt-2 border-t border-[#F1F5F9] space-y-1 text-xs text-[#475569]">
                {bundle.teacher.studentEvaluation.map((ev) => (
                  <p key={ev}>• {ev}</p>
                ))}
              </div>
            </div>
          </section>
        </div>
      )}

      {/* Prev / Next Navigation */}
      <div className="flex items-center justify-between gap-4 pt-6 border-t border-[#E4E7EC]">
        {prevLesson ? (
          <button
            type="button"
            onClick={() => onOpenLesson(prevLesson.id)}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#334155] hover:text-[#0F766E] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="truncate max-w-[200px] sm:max-w-xs">
              {prevLesson.code} {prevLesson.title}
            </span>
          </button>
        ) : (
          <span />
        )}
        {nextLesson && (
          <button
            type="button"
            onClick={() => onOpenLesson(nextLesson.id)}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F766E] hover:text-[#115E59] cursor-pointer"
          >
            <span className="truncate max-w-[200px] sm:max-w-xs">
              {nextLesson.code} {nextLesson.title}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
