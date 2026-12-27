import { Bookmark, CheckCircle2, ChevronDown, ChevronRight, Search, Info } from 'lucide-react';
import { useMemo, useState } from 'react';
import { CURRICULUM_AUDIT, MASTER_CURRICULUM } from '../data/curriculumIndex';
import { LearningMode, UserState } from '../types';

interface CurriculumViewProps {
  selectedLevelId: number | 'all';
  onChangeLevel: (levelId: number | 'all') => void;
  userState: UserState;
  onOpenLesson: (lessonId: string, mode?: LearningMode) => void;
}

export function CurriculumView({
  selectedLevelId,
  onChangeLevel,
  userState,
  onOpenLesson,
}: CurriculumViewProps) {
  const [query, setQuery] = useState('');
  const [skillFilter, setSkillFilter] = useState<string>('all');
  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>({
    'm-0-1': true,
    'm-1-4': true,
  });

  const toggleModule = (modId: string) => {
    setExpandedModules((prev) => ({ ...prev, [modId]: !prev[modId] }));
  };

  const filteredLevels = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MASTER_CURRICULUM.filter((lvl) =>
      selectedLevelId === 'all' ? true : lvl.id === selectedLevelId
    )
      .map((lvl) => {
        const modules = lvl.modules
          .map((mod) => {
            const units = mod.units
              .map((unit) => {
                const lessons = unit.lessons.filter((lesson) => {
                  const matchesSkill = skillFilter === 'all' || lesson.focusSkill === skillFilter;
                  if (!matchesSkill) return false;
                  if (!q) return true;
                  return (
                    lesson.title.toLowerCase().includes(q) ||
                    lesson.titleBn.toLowerCase().includes(q) ||
                    lesson.code.toLowerCase().includes(q) ||
                    lesson.subtopics.some((s) => s.toLowerCase().includes(q)) ||
                    mod.title.toLowerCase().includes(q)
                  );
                });
                return { ...unit, lessons };
              })
              .filter((u) => u.lessons.length > 0);
            return { ...mod, units };
          })
          .filter((m) => m.units.length > 0);
        return { ...lvl, modules };
      })
      .filter((lvl) => lvl.modules.length > 0);
  }, [selectedLevelId, query, skillFilter]);

  const totalVisibleLessons = filteredLevels.reduce(
    (sum, l) =>
      sum + l.modules.reduce((ms, m) => ms + m.units.reduce((us, u) => us + u.lessons.length, 0), 0),
    0
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#E4E7EC] pb-6">
        <div className="space-y-1.5">
          <p className="text-xs font-mono text-[#64748B] tabular-nums">
            {CURRICULUM_AUDIT.levelCount} Levels · {CURRICULUM_AUDIT.moduleCount} Core Modules ·{' '}
            {CURRICULUM_AUDIT.unitCount} Units · {CURRICULUM_AUDIT.lessonCount} Lessons
          </p>
          <h1 className="font-display text-3xl font-bold text-[#0F172A]">
            Master Course Curriculum
          </h1>
          <p className="text-sm text-[#475569] max-w-2xl">
            Search any grammar rule, tense, spoken skill, business topic, or teaching method. Click
            any lesson to open Student Mode or Teacher Mode.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search lessons or subtopics..."
              className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-[#CBD5E1] rounded-md focus:border-[#0F766E] focus:outline-none"
            />
          </div>
          <select
            value={skillFilter}
            onChange={(e) => setSkillFilter(e.target.value)}
            aria-label="Filter by skill"
            className="px-3 py-2 text-sm bg-white border border-[#CBD5E1] rounded-md focus:border-[#0F766E] focus:outline-none"
          >
            <option value="all">All Skills</option>
            <option value="Grammar">Grammar</option>
            <option value="Speaking">Speaking</option>
            <option value="Listening">Listening</option>
            <option value="Reading">Reading</option>
            <option value="Writing">Writing</option>
            <option value="Pronunciation">Pronunciation</option>
            <option value="Vocabulary">Vocabulary</option>
            <option value="Teaching">Teaching</option>
            <option value="Assessment">Assessment</option>
          </select>
        </div>
      </div>

      {/* Interactive Level Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2">
        <button
          type="button"
          onClick={() => onChangeLevel('all')}
          className={`px-3.5 py-2 text-xs font-semibold rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
            selectedLevelId === 'all'
              ? 'bg-[#0F766E] text-white'
              : 'bg-white border border-[#E4E7EC] text-[#334155] hover:border-[#0F766E]'
          }`}
        >
          All 8 Levels
        </button>
        {MASTER_CURRICULUM.map((lvl) => (
          <button
            key={lvl.id}
            type="button"
            onClick={() => onChangeLevel(lvl.id)}
            className={`px-3.5 py-2 text-xs font-semibold rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              selectedLevelId === lvl.id
                ? 'bg-[#0F766E] text-white'
                : 'bg-white border border-[#E4E7EC] text-[#334155] hover:border-[#0F766E]'
            }`}
          >
            {lvl.code}: {lvl.title}
          </button>
        ))}
      </div>

      <p className="text-xs text-[#64748B] tabular-nums">
        Showing {totalVisibleLessons} matching lesson{totalVisibleLessons === 1 ? '' : 's'}
      </p>

      {/* Level & Module Accordions */}
      <div className="space-y-10">
        {filteredLevels.length === 0 ? (
          <div className="bg-white border border-[#E4E7EC] rounded-xl p-10 text-center space-y-2">
            <p className="font-semibold text-[#0F172A]">No matching lessons found</p>
            <p className="text-sm text-[#64748B]">
              Try clearing your search term or switching skill filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSkillFilter('all');
                onChangeLevel('all');
              }}
              className="mt-2 px-4 py-2 text-xs font-semibold bg-[#0F766E] text-white rounded-md cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          filteredLevels.map((lvl) => (
            <div key={lvl.id} className="space-y-4">
              <div className="border-b border-[#CBD5E1] pb-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                <div>
                  <h2 className="font-display text-xl font-bold text-[#0F172A]">
                    {lvl.code} — {lvl.title}
                  </h2>
                  <p className="font-bn text-sm text-[#475569] mt-0.5">{lvl.goalBn}</p>
                </div>
                <span className="text-xs font-mono text-[#64748B] whitespace-nowrap">
                  CEFR {lvl.cefr} · {lvl.modules.length} Modules
                </span>
              </div>

              <div className="space-y-3">
                {lvl.modules.map((mod) => {
                  const isExpanded =
                    query.trim().length > 0 ||
                    skillFilter !== 'all' ||
                    Boolean(expandedModules[mod.id]);
                  const modLessons = mod.units.flatMap((u) => u.lessons);
                  const modDone = modLessons.filter((l) =>
                    userState.completedLessonIds.includes(l.id)
                  ).length;

                  return (
                    <div
                      key={mod.id}
                      className="bg-white border border-[#E4E7EC] rounded-lg overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => toggleModule(mod.id)}
                        className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 hover:bg-[#F8FAFC] transition-colors cursor-pointer"
                      >
                        <div className="flex items-start gap-3 min-w-0">
                          {isExpanded ? (
                            <ChevronDown className="w-4 h-4 text-[#0F766E] mt-1 shrink-0" />
                          ) : (
                            <ChevronRight className="w-4 h-4 text-[#64748B] mt-1 shrink-0" />
                          )}
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                              <span className="font-mono text-xs font-semibold text-[#0F766E]">
                                Module {mod.code}
                              </span>
                              <span className="font-display text-base font-semibold text-[#0F172A]">
                                {mod.title}
                              </span>
                              <span className="font-bn text-xs text-[#64748B]">
                                {mod.titleBn}
                              </span>
                            </div>
                            <p className="text-xs text-[#475569] mt-1 line-clamp-2">
                              {mod.objective}
                            </p>
                          </div>
                        </div>
                        <div className="text-right shrink-0 font-mono text-xs text-[#475569] tabular-nums">
                          {modDone}/{modLessons.length} done
                        </div>
                      </button>

                      {isExpanded && (
                        <div className="border-t border-[#E4E7EC] px-5 py-4 space-y-5 bg-[#FCFDFF]">
                          {mod.note && (
                            <div className="flex items-start gap-2.5 p-3 rounded-md bg-[#FFFBEB] border border-[#FDE68A] text-xs text-[#92400E]">
                              <Info className="w-4 h-4 shrink-0 mt-0.5" />
                              <span>{mod.note}</span>
                            </div>
                          )}

                          {mod.units.map((unit) => (
                            <div key={unit.id} className="space-y-2">
                              <div className="flex flex-wrap items-baseline gap-x-2 text-xs font-semibold text-[#334155]">
                                <span className="font-mono text-[#64748B]">Unit {unit.code}</span>
                                <span>{unit.title}</span>
                                <span className="font-bn font-normal text-[#64748B]">
                                  · {unit.titleBn}
                                </span>
                              </div>
                              <div className="divide-y divide-[#F1F5F9] border border-[#E4E7EC] rounded-md bg-white">
                                {unit.lessons.map((lesson) => {
                                  const isDone = userState.completedLessonIds.includes(lesson.id);
                                  const isBookmarked = userState.bookmarkedLessonIds.includes(
                                    lesson.id
                                  );
                                  return (
                                    <div
                                      key={lesson.id}
                                      className="px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#F8FAFC] transition-colors"
                                    >
                                      <button
                                        type="button"
                                        onClick={() => onOpenLesson(lesson.id)}
                                        className="text-left flex-1 min-w-0 space-y-0.5 cursor-pointer"
                                      >
                                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm">
                                          {isDone && (
                                            <CheckCircle2
                                              className="w-4 h-4 text-[#0F766E] shrink-0"
                                              aria-label="Completed"
                                            />
                                          )}
                                          <span className="font-mono text-xs text-[#64748B]">
                                            {lesson.code}
                                          </span>
                                          <span className="font-medium text-[#0F172A] hover:text-[#0F766E]">
                                            {lesson.title}
                                          </span>
                                          {isBookmarked && (
                                            <Bookmark className="w-3.5 h-3.5 text-[#B45309] fill-[#B45309]" />
                                          )}
                                        </div>
                                        <div className="text-xs text-[#64748B] flex flex-wrap items-center gap-x-2">
                                          <span className="font-bn">{lesson.titleBn}</span>
                                          <span>·</span>
                                          <span>{lesson.focusSkill}</span>
                                          <span>·</span>
                                          <span className="tabular-nums">
                                            {lesson.estimatedMinutes} min
                                          </span>
                                          {lesson.isFlagship && (
                                            <>
                                              <span>·</span>
                                              <span className="text-[#0F766E] font-medium">
                                                Flagship deep lesson
                                              </span>
                                            </>
                                          )}
                                        </div>
                                      </button>
                                      <div className="flex items-center gap-2 shrink-0">
                                        <button
                                          type="button"
                                          onClick={() => onOpenLesson(lesson.id, 'student')}
                                          className="px-3 py-1.5 text-xs font-medium text-[#0F766E] border border-[#0F766E]/30 hover:bg-[#F0FDFA] rounded-md whitespace-nowrap cursor-pointer"
                                        >
                                          Student
                                        </button>
                                        <button
                                          type="button"
                                          onClick={() => onOpenLesson(lesson.id, 'teacher')}
                                          className="px-3 py-1.5 text-xs font-medium text-[#334155] border border-[#CBD5E1] hover:bg-[#F1F5F9] rounded-md whitespace-nowrap cursor-pointer"
                                        >
                                          Teacher
                                        </button>
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
