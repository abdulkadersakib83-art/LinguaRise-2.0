import { CheckCircle2, Trash2, BookOpen, ShieldCheck, AlertCircle } from 'lucide-react';
import { useState } from 'react';
import { ALL_LESSONS, CURRICULUM_AUDIT, LESSON_MAP, MASTER_CURRICULUM } from '../data/curriculumIndex';
import { GRAMMAR_REFERENCE } from '../data/grammarReference';
import { DashboardTab, LearningMode, UserState } from '../types';

interface DashboardsViewProps {
  activeTab: DashboardTab;
  onChangeTab: (tab: DashboardTab) => void;
  userState: UserState;
  onOpenLesson: (lessonId: string, mode?: LearningMode) => void;
  onClearMistake: (mistakeId: string) => void;
  onUpdateRubric: (criterion: string, score: number) => void;
  onSaveTeacherNotes: (text: string) => void;
  onSubmitFinalExam: (score: number, passed: boolean) => void;
  onGoToCertificate: () => void;
}

const FINAL_EXAM_QUESTIONS = [
  {
    id: 'fe-1',
    prompt: 'Choose the correct article: "He waited ___ hour for ___ university bus."',
    options: ['a / an', 'an / a', 'an / an', 'a / a'],
    answer: 'an / a',
  },
  {
    id: 'fe-2',
    prompt: 'Select the accurate Present Simple question:',
    options: ['Does she lives in Dhaka?', 'Do she live in Dhaka?', 'Does she live in Dhaka?', 'Is she live in Dhaka?'],
    answer: 'Does she live in Dhaka?',
  },
  {
    id: 'fe-3',
    prompt: 'Identify the correct Third Conditional form:',
    options: [
      'If I studied, I would have passed.',
      'If I had studied, I would have passed.',
      'If I had studied, I will pass.',
      'If I would study, I had passed.',
    ],
    answer: 'If I had studied, I would have passed.',
  },
  {
    id: 'fe-4',
    prompt: 'Which sentence applies Subject–Verb Agreement correctly?',
    options: [
      'Neither the teacher nor the students was ready.',
      'Everyone have completed their notes.',
      'Neither the teacher nor the students were ready.',
      'The number of learners are growing.',
    ],
    answer: 'Neither the teacher nor the students were ready.',
  },
  {
    id: 'fe-5',
    prompt: 'Select the correct Subjunctive Mood sentence:',
    options: [
      'It is essential that he attends the class.',
      'It is essential that he attend the class.',
      'It is essential that he attending the class.',
      'It is essential that he will attend the class.',
    ],
    answer: 'It is essential that he attend the class.',
  },
];

const RUBRIC_CRITERIA = [
  'Grammar Accuracy',
  'Spoken Fluency & Rhythm',
  'Pronunciation & Stress',
  'Listening Comprehension',
  'Reading & Critical Analysis',
  'Writing Structure & Style',
];

export function DashboardsView({
  activeTab,
  onChangeTab,
  userState,
  onOpenLesson,
  onClearMistake,
  onUpdateRubric,
  onSaveTeacherNotes,
  onSubmitFinalExam,
  onGoToCertificate,
}: DashboardsViewProps) {
  const [examAnswers, setExamAnswers] = useState<Record<string, string>>({});
  const [examSubmitted, setExamSubmitted] = useState(false);
  const [teacherDraft, setTeacherDraft] = useState(userState.teacherAssignmentNotes);

  const totalLessons = CURRICULUM_AUDIT.lessonCount;
  const completedCount = userState.completedLessonIds.length;
  const pendingCount = totalLessons - completedCount;
  const overallPct = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

  const scoreValues = Object.values(userState.lessonScores);
  const avgScore =
    scoreValues.length > 0
      ? Math.round(scoreValues.reduce((s, n) => s + n, 0) / scoreValues.length)
      : 0;

  const weakLessons = Object.entries(userState.lessonScores)
    .filter(([, score]) => score < 75)
    .map(([id, score]) => ({ id, score, title: LESSON_MAP[id]?.title ?? id, code: LESSON_MAP[id]?.code ?? '' }));

  const rubricTotal = RUBRIC_CRITERIA.reduce(
    (sum, c) => sum + (userState.teacherRubricScores[c] ?? 0),
    0
  );

  const handleGradeExam = () => {
    let correct = 0;
    FINAL_EXAM_QUESTIONS.forEach((q) => {
      if (examAnswers[q.id] === q.answer) correct += 1;
    });
    const pct = Math.round((correct / FINAL_EXAM_QUESTIONS.length) * 100);
    setExamSubmitted(true);
    onSubmitFinalExam(pct, pct >= 80);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-20 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E4E7EC] pb-6">
        <div className="space-y-1">
          <h1 className="font-display text-3xl font-bold text-[#0F172A]">Dashboards &amp; Audit</h1>
          <p className="text-sm text-[#475569]">
            Track personal progress, manage classroom evaluations, and verify the exact master
            curriculum structure.
          </p>
        </div>

        <div className="inline-flex items-center gap-1 p-1 bg-[#F1F5F9] rounded-md self-start sm:self-auto">
          {(
            [
              { id: 'student', label: 'Student' },
              { id: 'teacher', label: 'Teacher' },
              { id: 'admin', label: 'Curriculum Audit' },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => onChangeTab(t.id)}
              className={`px-4 py-2 text-xs font-semibold rounded whitespace-nowrap cursor-pointer ${
                activeTab === t.id
                  ? 'bg-white text-[#0F766E] shadow-sm'
                  : 'text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* STUDENT DASHBOARD */}
      {activeTab === 'student' && (
        <div className="space-y-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 border border-[#E4E7EC] rounded-xl bg-white divide-y lg:divide-y-0 lg:divide-x divide-[#E4E7EC]">
            <div className="p-5">
              <div className="font-mono text-2xl font-bold text-[#0F172A] tabular-nums">
                {overallPct}%
              </div>
              <div className="text-xs font-semibold text-[#475569] mt-1">Total Course Progress</div>
            </div>
            <div className="p-5">
              <div className="font-mono text-2xl font-bold text-[#0F766E] tabular-nums">
                {completedCount}
              </div>
              <div className="text-xs font-semibold text-[#475569] mt-1">Completed Lessons</div>
            </div>
            <div className="p-5">
              <div className="font-mono text-2xl font-bold text-[#334155] tabular-nums">
                {pendingCount}
              </div>
              <div className="text-xs font-semibold text-[#475569] mt-1">Pending Lessons</div>
            </div>
            <div className="p-5">
              <div className="font-mono text-2xl font-bold text-[#0F172A] tabular-nums">
                {scoreValues.length > 0 ? `${avgScore}%` : '—'}
              </div>
              <div className="text-xs font-semibold text-[#475569] mt-1">
                Average Quiz Score ({scoreValues.length} taken)
              </div>
            </div>
          </div>

          {/* Level Completion Breakdown */}
          <div className="bg-white border border-[#E4E7EC] rounded-xl p-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-[#0F172A]">Level Completion</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {MASTER_CURRICULUM.map((lvl) => {
                const lessons = lvl.modules.flatMap((m) => m.units.flatMap((u) => u.lessons));
                const done = lessons.filter((l) => userState.completedLessonIds.includes(l.id)).length;
                const pct = lessons.length > 0 ? Math.round((done / lessons.length) * 100) : 0;
                return (
                  <div key={lvl.id} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-[#0F172A]">
                        {lvl.code}: {lvl.title}
                      </span>
                      <span className="font-mono text-[#64748B] tabular-nums">{pct}%</span>
                    </div>
                    <div className="w-full h-2 bg-[#F1F5F9] rounded-full overflow-hidden">
                      <div className="h-full bg-[#0F766E]" style={{ width: `${pct}%` }} />
                    </div>
                    <div className="text-[11px] text-[#64748B] tabular-nums">
                      {done} / {lessons.length} lessons completed
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Mistake Notebook + Bookmarks & Weak Areas */}
          <div className="grid lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-white border border-[#E4E7EC] rounded-xl p-6 space-y-4">
              <div className="flex items-baseline justify-between">
                <h2 className="font-display text-lg font-bold text-[#0F172A]">
                  Mistake Notebook ({userState.mistakes.length})
                </h2>
                <span className="text-xs text-[#64748B]">Auto-captured from quizzes</span>
              </div>
              {userState.mistakes.length === 0 ? (
                <p className="text-sm text-[#64748B] py-6">
                  No quiz mistakes logged yet. Complete any lesson quiz and incorrect answers will
                  appear here with Bengali explanations for targeted revision.
                </p>
              ) : (
                <div className="divide-y divide-[#F1F5F9]">
                  {userState.mistakes.map((mk) => (
                    <div key={mk.id} className="py-3.5 space-y-1.5">
                      <div className="flex items-start justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => onOpenLesson(mk.lessonId, 'student')}
                          className="text-xs font-mono text-[#0F766E] hover:underline cursor-pointer"
                        >
                          {mk.lessonTitle}
                        </button>
                        <button
                          type="button"
                          onClick={() => onClearMistake(mk.id)}
                          aria-label="Remove mistake record"
                          className="text-[#94A3B8] hover:text-[#B91C1C] cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-sm font-medium text-[#0F172A]">{mk.prompt}</p>
                      <p className="text-xs text-[#B91C1C]">Your answer: {mk.userAnswer}</p>
                      <p className="text-xs text-[#0F766E]">Correct: {mk.correctAnswer}</p>
                      <p className="font-bn text-xs text-[#475569]">{mk.explanationBn}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white border border-[#E4E7EC] rounded-xl p-6 space-y-3">
                <h2 className="font-display text-base font-bold text-[#0F172A]">
                  Bookmarked Lessons ({userState.bookmarkedLessonIds.length})
                </h2>
                {userState.bookmarkedLessonIds.length === 0 ? (
                  <p className="text-xs text-[#64748B]">
                    Save lessons inside the Curriculum or Lesson view to build your revision list.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {userState.bookmarkedLessonIds.map((id) => {
                      const l = LESSON_MAP[id];
                      if (!l) return null;
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => onOpenLesson(id, 'student')}
                          className="w-full text-left px-3 py-2 text-xs rounded-md border border-[#E4E7EC] hover:border-[#0F766E] cursor-pointer"
                        >
                          <span className="font-mono text-[#0F766E] mr-2">{l.code}</span>
                          <span className="font-medium text-[#0F172A]">{l.title}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="bg-white border border-[#E4E7EC] rounded-xl p-6 space-y-3">
                <h2 className="font-display text-base font-bold text-[#0F172A]">
                  Weak Areas &amp; Revision History
                </h2>
                {weakLessons.length > 0 ? (
                  <div className="space-y-1.5">
                    {weakLessons.map((w) => (
                      <button
                        key={w.id}
                        type="button"
                        onClick={() => onOpenLesson(w.id, 'student')}
                        className="w-full flex items-center justify-between text-xs px-3 py-2 rounded bg-[#FFFBEB] text-[#92400E] cursor-pointer"
                      >
                        <span className="truncate">
                          {w.code} {w.title}
                        </span>
                        <span className="font-mono tabular-nums">{w.score}%</span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-[#64748B]">
                    No weak quiz scores flagged (threshold &lt; 75%).
                  </p>
                )}

                {userState.revisionHistory.length > 0 && (
                  <div className="pt-3 border-t border-[#F1F5F9] space-y-1 text-xs text-[#475569]">
                    <div className="font-semibold text-[#0F172A] mb-1">Recent Visits</div>
                    {userState.revisionHistory.slice(0, 5).map((h, i) => (
                      <div key={`${h.lessonId}-${i}`} className="flex justify-between gap-2">
                        <span className="truncate">{h.title}</span>
                        <span className="font-mono text-[11px] text-[#94A3B8] shrink-0">
                          {h.visitedAt}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Final Graduation Examination */}
          <div className="bg-white border border-[#E4E7EC] rounded-xl p-6 space-y-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <h2 className="font-display text-lg font-bold text-[#0F172A]">
                  Final Course Assessment (Graduation Exam)
                </h2>
                <p className="text-xs text-[#475569]">
                  Pass with 80%+ to satisfy the final exam requirement for official certification.
                </p>
              </div>
              {userState.finalExamScore !== null && (
                <span
                  className={`font-mono text-xs font-semibold tabular-nums ${
                    userState.finalExamPassed ? 'text-[#0F766E]' : 'text-[#991B1B]'
                  }`}
                >
                  Latest Score: {userState.finalExamScore}% (
                  {userState.finalExamPassed ? 'Passed' : 'Retry needed'})
                </span>
              )}
            </div>

            <div className="space-y-4">
              {FINAL_EXAM_QUESTIONS.map((q, idx) => (
                <div key={q.id} className="space-y-2 border-t border-[#F1F5F9] pt-4 first:border-t-0 first:pt-0">
                  <p className="text-sm font-semibold text-[#0F172A]">
                    {idx + 1}. {q.prompt}
                  </p>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {q.options.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => {
                          setExamAnswers((p) => ({ ...p, [q.id]: opt }));
                          setExamSubmitted(false);
                        }}
                        className={`text-left px-3.5 py-2 text-xs rounded-md border cursor-pointer ${
                          examAnswers[q.id] === opt
                            ? 'border-[#0F766E] bg-[#F0FDFA] text-[#0F766E] font-medium'
                            : 'border-[#E4E7EC] text-[#334155]'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleGradeExam}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] rounded-md cursor-pointer"
              >
                Submit Final Exam
              </button>
              {examSubmitted && userState.finalExamPassed && (
                <button
                  type="button"
                  onClick={onGoToCertificate}
                  className="text-sm font-semibold text-[#0F766E] hover:underline cursor-pointer"
                >
                  Open Certificate Status →
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TEACHER DASHBOARD */}
      {activeTab === 'teacher' && (
        <div className="grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-white border border-[#E4E7EC] rounded-xl p-6 space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-display text-lg font-bold text-[#0F172A]">
                  Interactive Student Assessment Rubric
                </h2>
                <p className="text-xs text-[#475569]">
                  Rate a learner from 1 (Needs Work) to 5 (Mastery) across the 6 LinguaRise pillars.
                </p>
              </div>
              <div className="font-mono text-lg font-bold text-[#0F766E] tabular-nums">
                {rubricTotal} / {RUBRIC_CRITERIA.length * 5}
              </div>
            </div>

            <div className="divide-y divide-[#F1F5F9]">
              {RUBRIC_CRITERIA.map((criterion) => {
                const current = userState.teacherRubricScores[criterion] ?? 0;
                return (
                  <div
                    key={criterion}
                    className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <span className="text-sm font-medium text-[#0F172A]">{criterion}</span>
                    <div className="flex items-center gap-1.5">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <button
                          key={n}
                          type="button"
                          onClick={() => onUpdateRubric(criterion, n)}
                          className={`w-8 h-8 rounded text-xs font-mono font-semibold border cursor-pointer ${
                            current === n
                              ? 'bg-[#0F766E] border-[#0F766E] text-white'
                              : 'bg-white border-[#CBD5E1] text-[#334155] hover:border-[#0F766E]'
                          }`}
                        >
                          {n}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#E4E7EC] rounded-xl p-6 space-y-3">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#0F766E]" />
                <h2 className="font-display text-base font-bold text-[#0F172A]">
                  Quick Teacher Mode Launch
                </h2>
              </div>
              <p className="text-xs text-[#475569]">
                Jump directly into full classroom lesson plans, board notes, and Bengali scripts.
              </p>
              <div className="space-y-2">
                {ALL_LESSONS.filter((l) => l.isFlagship)
                  .slice(0, 6)
                  .map((l) => (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => onOpenLesson(l.id, 'teacher')}
                      className="w-full text-left px-3 py-2 text-xs rounded-md border border-[#E4E7EC] hover:border-[#0F766E] cursor-pointer"
                    >
                      <span className="font-mono text-[#0F766E] mr-2">{l.code}</span>
                      <span className="font-medium text-[#0F172A]">{l.title}</span>
                    </button>
                  ))}
              </div>
            </div>

            <div className="bg-white border border-[#E4E7EC] rounded-xl p-6 space-y-3">
              <h2 className="font-display text-base font-bold text-[#0F172A]">
                Class &amp; Assignment Notes
              </h2>
              <textarea
                value={teacherDraft}
                onChange={(e) => setTeacherDraft(e.target.value)}
                rows={4}
                placeholder="Track batch homework, weak topics, or demo class reflections..."
                className="w-full p-3 text-xs border border-[#CBD5E1] rounded-md"
              />
              <button
                type="button"
                onClick={() => onSaveTeacherNotes(teacherDraft)}
                className="px-4 py-2 text-xs font-semibold text-white bg-[#0F766E] rounded-md cursor-pointer"
              >
                Save Teacher Notes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ADMIN / CURRICULUM AUDIT DASHBOARD */}
      {activeTab === 'admin' && (
        <div className="space-y-8">
          <div className="bg-white border border-[#E4E7EC] rounded-xl p-6 space-y-4 overflow-x-auto">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#0F766E]" />
              <h2 className="font-display text-lg font-bold text-[#0F172A]">
                Verified Master Curriculum Audit (Exact Live Sums)
              </h2>
            </div>
            <p className="text-xs text-[#475569]">
              Every total below is calculated dynamically from the actual syllabus modules inside
              this application—no rounded estimates or hardcoded claims.
            </p>
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-[#E4E7EC] text-xs text-[#64748B]">
                  <th className="py-2.5 pr-4 font-semibold">Level</th>
                  <th className="py-2.5 pr-4 font-semibold">Title</th>
                  <th className="py-2.5 pr-4 font-semibold text-right">Modules</th>
                  <th className="py-2.5 pr-4 font-semibold text-right">Units</th>
                  <th className="py-2.5 pr-4 font-semibold text-right">Lessons</th>
                  <th className="py-2.5 font-semibold text-right">Subtopics</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F5F9]">
                {CURRICULUM_AUDIT.byLevel.map((row) => (
                  <tr key={row.levelId}>
                    <td className="py-2.5 pr-4 font-mono text-xs text-[#0F766E]">{row.code}</td>
                    <td className="py-2.5 pr-4 font-medium text-[#0F172A]">{row.title}</td>
                    <td className="py-2.5 pr-4 font-mono text-right tabular-nums">{row.modules}</td>
                    <td className="py-2.5 pr-4 font-mono text-right tabular-nums">{row.units}</td>
                    <td className="py-2.5 pr-4 font-mono text-right tabular-nums">{row.lessons}</td>
                    <td className="py-2.5 font-mono text-right tabular-nums">{row.subtopics}</td>
                  </tr>
                ))}
                <tr className="border-t-2 border-[#0F172A] font-semibold bg-[#F8FAFC]">
                  <td className="py-3 pr-4 font-mono text-xs" colSpan={2}>
                    Total Verified ({CURRICULUM_AUDIT.levelCount} Levels)
                  </td>
                  <td className="py-3 pr-4 font-mono text-right tabular-nums">
                    {CURRICULUM_AUDIT.moduleCount}
                  </td>
                  <td className="py-3 pr-4 font-mono text-right tabular-nums">
                    {CURRICULUM_AUDIT.unitCount}
                  </td>
                  <td className="py-3 pr-4 font-mono text-right tabular-nums">
                    {CURRICULUM_AUDIT.lessonCount}
                  </td>
                  <td className="py-3 font-mono text-right tabular-nums">
                    {CURRICULUM_AUDIT.subtopicCount}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white border border-[#E4E7EC] rounded-xl p-6 space-y-3">
              <h3 className="font-display text-base font-bold text-[#0F172A]">
                25-Point Grammar Coverage Verification
              </h3>
              <div className="space-y-1.5 max-h-72 overflow-y-auto pr-2">
                {GRAMMAR_REFERENCE.map((g) => (
                  <div
                    key={g.id}
                    className="flex items-center justify-between gap-2 text-xs py-1 border-b border-[#F1F5F9]"
                  >
                    <span className="inline-flex items-center gap-1.5 text-[#0F172A]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#0F766E] shrink-0" />
                      {g.number}. {g.title}
                    </span>
                    <span className="font-mono text-[#64748B] shrink-0">{g.moduleRef}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white border border-[#E4E7EC] rounded-xl p-6 space-y-3">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-[#B45309]" />
                <h3 className="font-display text-base font-bold text-[#0F172A]">
                  Architecture &amp; Persistence Transparency
                </h3>
              </div>
              <ul className="space-y-2 text-xs text-[#334155] leading-relaxed list-disc pl-4">
                <li>
                  <strong>Local Browser Storage:</strong> Progress, notes, bookmarks, mistake
                  notebook, spoken sentences, rubric scores, uploaded certificate template, and
                  issued certificates are saved in this browser via{' '}
                  <code className="font-mono">localStorage</code> (NOT a remote server database).
                </li>
                <li>
                  <strong>Offline Support:</strong> A service worker caches the application shell
                  for offline reading inside this browser. Cross-device progress sync requires
                  adding a hosted backend database and user authentication.
                </li>
                <li>
                  <strong>Audio &amp; Recording:</strong> Listening playback uses your browser’s
                  built-in Web Speech API (UK/US voices), and self-recording uses local MediaRecorder
                  storage with no server upload.
                </li>
                <li>
                  <strong>Optional AI Tutor Features:</strong> Real-time AI tutoring, conversation
                  partner, and automated essay grading are intentionally not mocked without a live
                  server-side API integration. Connect a backend LLM endpoint if you want to enable
                  live AI features.
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
