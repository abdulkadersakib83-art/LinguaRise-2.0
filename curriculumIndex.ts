import { LessonMeta, LevelMeta, ModuleMeta } from '../types';
import { LEVELS_0_TO_3 } from './curriculumLevels0to3';
import { LEVELS_4_TO_7 } from './curriculumLevels4to7';

export const MASTER_CURRICULUM: LevelMeta[] = [...LEVELS_0_TO_3, ...LEVELS_4_TO_7];

export interface CurriculumAudit {
  levelCount: number;
  moduleCount: number;
  unitCount: number;
  lessonCount: number;
  subtopicCount: number;
  byLevel: Array<{
    levelId: number;
    code: string;
    title: string;
    modules: number;
    units: number;
    lessons: number;
    subtopics: number;
  }>;
}

export const ALL_MODULES: ModuleMeta[] = MASTER_CURRICULUM.flatMap((lvl) => lvl.modules);

export const ALL_LESSONS: LessonMeta[] = ALL_MODULES.flatMap((mod) =>
  mod.units.flatMap((unit) => unit.lessons)
);

export const LESSON_MAP: Record<string, LessonMeta> = ALL_LESSONS.reduce<Record<string, LessonMeta>>(
  (acc, lesson) => {
    acc[lesson.id] = lesson;
    return acc;
  },
  {}
);

export const MODULE_MAP: Record<string, ModuleMeta> = ALL_MODULES.reduce<Record<string, ModuleMeta>>(
  (acc, mod) => {
    acc[mod.id] = mod;
    return acc;
  },
  {}
);

export const CURRICULUM_AUDIT: CurriculumAudit = (() => {
  const byLevel = MASTER_CURRICULUM.map((lvl) => {
    const modules = lvl.modules.length;
    const units = lvl.modules.reduce((sum, m) => sum + m.units.length, 0);
    const lessons = lvl.modules.reduce(
      (sum, m) => sum + m.units.reduce((us, u) => us + u.lessons.length, 0),
      0
    );
    const subtopics = lvl.modules.reduce(
      (sum, m) =>
        sum +
        m.units.reduce(
          (us, u) => us + u.lessons.reduce((ls, l) => ls + l.subtopics.length, 0),
          0
        ),
      0
    );
    return { levelId: lvl.id, code: lvl.code, title: lvl.title, modules, units, lessons, subtopics };
  });

  return {
    levelCount: MASTER_CURRICULUM.length,
    moduleCount: byLevel.reduce((s, r) => s + r.modules, 0),
    unitCount: byLevel.reduce((s, r) => s + r.units, 0),
    lessonCount: byLevel.reduce((s, r) => s + r.lessons, 0),
    subtopicCount: byLevel.reduce((s, r) => s + r.subtopics, 0),
    byLevel,
  };
})();
