import { ArrowRight, BookOpen, Headphones, GraduationCap, Award, CheckCircle2 } from 'lucide-react';
import { CURRICULUM_AUDIT, MASTER_CURRICULUM } from '../data/curriculumIndex';
import { AppView, LearningMode, PracticeTab, UserState } from '../types';

interface HomeViewProps {
  userState: UserState;
  onNavigate: (view: AppView) => void;
  onSelectLevel: (levelId: number) => void;
  onOpenPractice: (tab: PracticeTab) => void;
  onOpenLessonWithMode: (lessonId: string, mode: LearningMode) => void;
}

const HERO_IMG = '/src/assets/images/hero_linguistics_desk_1798392495838.jpg';
const TEACHER_IMG = '/src/assets/images/teacher_classroom_guide_1798392496224.jpg';
const LISTENING_IMG = '/src/assets/images/listening_studio_session_1798392498275.jpg';

export function HomeView({
  userState,
  onNavigate,
  onSelectLevel,
  onOpenPractice,
  onOpenLessonWithMode,
}: HomeViewProps) {
  const completedCount = userState.completedLessonIds.length;
  const totalLessons = CURRICULUM_AUDIT.lessonCount;
  const overallPercent = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

  return (
    <div className="space-y-16 lg:space-y-20 pb-20">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 lg:pt-14">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-2 space-y-6">
            <div className="space-y-4">
              <p className="text-sm font-medium text-[#0F766E]">
                A Complete English Learning &amp; Teaching Platform
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#0F172A] leading-[1.12]">
                Learn. Practice. Communicate. Teach.
              </h1>
              <p className="text-base sm:text-lg text-[#475569] leading-relaxed max-w-xl">
                One structured English Learning Management System taking you from the alphabet at
                Level 0 all the way to fluent communication and classroom teaching at Level 7—with
                bilingual Bengali guidance in every lesson.
              </p>
              <p className="font-bn text-sm sm:text-base text-[#334155] leading-relaxed max-w-xl">
                একটি পূর্ণাঙ্গ শিক্ষাক্রম—শূন্য থেকে দক্ষ ইংরেজি ব্যবহারকারী ও ভবিষ্যৎ শিক্ষক হয়ে ওঠার সম্পূর্ণ যাত্রা।
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => onOpenLessonWithMode(userState.lastLessonId, 'student')}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Start Learning Free
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onOpenLessonWithMode(userState.lastLessonId, 'teacher')}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#0F172A] bg-white border border-[#CBD5E1] hover:border-[#0F766E] hover:text-[#0F766E] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Explore Teacher Mode
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[300px] lg:min-h-[420px] rounded-xl overflow-hidden border border-[#E4E7EC] bg-[#E2E8F0]">
              <img
                src={HERO_IMG}
                alt="Sunlit English study desk with open grammar books, notebook, fountain pen, and headphones"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Verified Master Structure Audit Strip */}
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 border border-[#E4E7EC] rounded-xl bg-white divide-y sm:divide-y-0 sm:divide-x divide-[#E4E7EC]">
          {[
            { label: 'Master Levels', value: CURRICULUM_AUDIT.levelCount, sub: 'Pre-A1 to C1+ Educator' },
            { label: 'Core Modules', value: CURRICULUM_AUDIT.moduleCount, sub: 'Verified syllabus sum' },
            { label: 'Structured Units', value: CURRICULUM_AUDIT.unitCount, sub: 'Zero missing topics' },
            { label: 'Guided Lessons', value: CURRICULUM_AUDIT.lessonCount, sub: 'Student & Teacher modes' },
            { label: 'Your Progress', value: `${overallPercent}%`, sub: `${completedCount} of ${totalLessons} done` },
          ].map((stat) => (
            <div key={stat.label} className="p-5 sm:p-6">
              <div className="font-mono text-2xl sm:text-3xl font-semibold text-[#0F172A] tabular-nums">
                {stat.value}
              </div>
              <div className="mt-1 text-sm font-semibold text-[#1E293B]">{stat.label}</div>
              <div className="text-xs text-[#64748B] mt-0.5">{stat.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Dual Mode Feature Split */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 rounded-xl overflow-hidden border border-[#E4E7EC] bg-[#E2E8F0] min-h-[280px]">
            <img
              src={TEACHER_IMG}
              alt="English teacher explaining a tense timeline to adult learners around a table"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A]">
                Every lesson works in both Student Mode and Teacher Mode
              </h2>
              <p className="mt-2 text-[#475569] leading-relaxed">
                Whether you are learning from scratch or preparing to lead your own classroom, switch
                between modes with one click inside every single lesson.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 gap-6 border-t border-[#E4E7EC] pt-6">
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#0F172A]">
                  <GraduationCap className="w-4 h-4 text-[#0F766E]" />
                  <span>Student Mode (12-Part Standard)</span>
                </div>
                <p className="text-sm text-[#475569] leading-relaxed">
                  Bengali definitions, formula breakdowns, Easy to Advanced examples with audio,
                  four-skills activities, common mistakes, quizzes with instant explanations, and
                  revision notes.
                </p>
              </div>
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#0F172A]">
                  <BookOpen className="w-4 h-4 text-[#0F766E]" />
                  <span>Teacher Mode (19-Part Guide)</span>
                </div>
                <p className="text-sm text-[#475569] leading-relaxed">
                  Classroom objectives, Bengali teaching scripts, board notes, teacher–student
                  dialogues, pair/group activities, speaking drills, error correction tips, rubrics,
                  and minute-by-minute timing.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8-Level Master Curriculum Roadmap */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E4E7EC] pb-4">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A]">
              Master 8-Level Curriculum
            </h2>
            <p className="mt-1 text-sm text-[#475569]">
              Grammar, Spoken English Grammar, Listening, Speaking, Reading, Writing, Pronunciation,
              Vocabulary, Business English, and ELT Methodology.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('curriculum')}
            className="text-sm font-semibold text-[#0F766E] hover:text-[#115E59] whitespace-nowrap shrink-0 cursor-pointer"
          >
            View full syllabus →
          </button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {MASTER_CURRICULUM.map((lvl) => {
            const levelLessons = lvl.modules.flatMap((m) => m.units.flatMap((u) => u.lessons));
            const done = levelLessons.filter((l) => userState.completedLessonIds.includes(l.id)).length;
            const unitCount = lvl.modules.reduce((s, m) => s + m.units.length, 0);
            const pct = levelLessons.length > 0 ? Math.round((done / levelLessons.length) * 100) : 0;

            return (
              <button
                key={lvl.id}
                type="button"
                onClick={() => onSelectLevel(lvl.id)}
                className="group text-left bg-white border border-[#E4E7EC] hover:border-[#0F766E] rounded-lg p-5 transition-colors flex flex-col justify-between gap-4 cursor-pointer"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-[#64748B] font-mono tabular-nums">
                    <span>{lvl.code}</span>
                    <span>{lvl.cefr}</span>
                  </div>
                  <h3 className="font-display text-base font-bold text-[#0F172A] group-hover:text-[#0F766E] transition-colors">
                    {lvl.title}
                  </h3>
                  <p className="font-bn text-xs text-[#475569] leading-relaxed">{lvl.titleBn}</p>
                </div>

                <div className="space-y-2 pt-3 border-t border-[#F1F5F9]">
                  <div className="flex items-center justify-between text-xs text-[#64748B] tabular-nums">
                    <span>
                      {lvl.modules.length} Modules · {unitCount} Units · {levelLessons.length} Lessons
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-[#F1F5F9] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#0F766E] transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-xs text-[#475569] tabular-nums">
                    <span>{done > 0 ? `${done} completed` : 'Ready to start'}</span>
                    <span>{pct}%</span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Practice Studio & Certificate Highlight */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 bg-white border border-[#E4E7EC] rounded-xl p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm font-medium text-[#0F766E]">
                <Headphones className="w-4 h-4" />
                <span>Integrated Four-Skills Practice Lab</span>
              </div>
              <h2 className="font-display text-2xl font-bold text-[#0F172A]">
                Train Speaking, Listening, Pronunciation &amp; Vocabulary daily
              </h2>
              <p className="text-sm text-[#475569] leading-relaxed max-w-2xl">
                Build real fluency beyond memorization with our 32 Spoken Sentence Patterns,
                searchable 25-topic Grammar Reference, spaced-repetition Flashcards, UK/US audio
                listening studio, and browser microphone recording practice.
              </p>
            </div>
            <div className="grid sm:grid-cols-3 gap-3">
              {[
                { label: '32 Spoken Patterns', sub: 'Build original sentences', tab: 'spoken-patterns' as PracticeTab },
                { label: 'Listening Studio', sub: 'UK/US speed control', tab: 'listening' as PracticeTab },
                { label: '25 Grammar Guides', sub: 'Rules & common errors', tab: 'grammar-library' as PracticeTab },
              ].map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => onOpenPractice(item.tab)}
                  className="text-left p-4 rounded-lg border border-[#E4E7EC] hover:border-[#0F766E] hover:bg-[#F0FDFA]/50 transition-colors cursor-pointer"
                >
                  <div className="text-sm font-semibold text-[#0F172A]">{item.label}</div>
                  <div className="text-xs text-[#64748B] mt-0.5">{item.sub}</div>
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="rounded-xl overflow-hidden border border-[#E4E7EC] h-48 bg-[#E2E8F0]">
              <img
                src={LISTENING_IMG}
                alt="Over-ear studio headphones beside an open study notebook on a pale desk"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 bg-white border border-[#E4E7EC] rounded-xl p-6 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm font-medium text-[#0F766E]">
                  <Award className="w-4 h-4" />
                  <span>Verified One-Page PDF Certification</span>
                </div>
                <p className="text-sm text-[#475569] leading-relaxed">
                  Upload your own official certificate template to keep borders, logos, and
                  signatures untouched. Certificates unlock strictly after completion verification.
                </p>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-[#F1F5F9]">
                <span className="inline-flex items-center gap-1.5 text-xs text-[#475569]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#0F766E]" />
                  PDF Page Count = 1
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('certificate')}
                  className="text-sm font-semibold text-[#0F766E] hover:text-[#115E59] whitespace-nowrap cursor-pointer"
                >
                  Open Certificate Desk →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
