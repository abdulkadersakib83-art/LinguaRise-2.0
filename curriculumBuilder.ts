import { LessonMeta, ModuleMeta, UnitMeta } from '../types';

export interface LessonSeed {
  title: string;
  titleBn: string;
  focusSkill: LessonMeta['focusSkill'];
  subtopics: string[];
  formula?: string;
  estimatedMinutes?: number;
  isFlagship?: boolean;
}

export interface UnitSeed {
  title: string;
  titleBn: string;
  lessons: LessonSeed[];
}

export interface ModuleSeed {
  id: string;
  code: string;
  levelId: number;
  title: string;
  titleBn: string;
  objective: string;
  objectiveBn: string;
  learningOutcomes: string[];
  note?: string;
  units: UnitSeed[];
}

export function buildModules(seeds: ModuleSeed[]): ModuleMeta[] {
  return seeds.map((m) => {
    const units: UnitMeta[] = m.units.map((u, uIdx) => {
      const unitCode = `${m.code}.${uIdx + 1}`;
      const unitId = `u-${m.id}-${uIdx + 1}`;
      const lessons: LessonMeta[] = u.lessons.map((l, lIdx) => {
        const lessonCode = `${unitCode}.${lIdx + 1}`;
        const lessonId = `l-${m.id}-${uIdx + 1}-${lIdx + 1}`;
        return {
          id: lessonId,
          code: lessonCode,
          title: l.title,
          titleBn: l.titleBn,
          levelId: m.levelId,
          moduleId: m.id,
          unitId,
          unitTitle: u.title,
          estimatedMinutes: l.estimatedMinutes ?? 25,
          focusSkill: l.focusSkill,
          subtopics: l.subtopics,
          formula: l.formula,
          isFlagship: l.isFlagship,
        };
      });
      return {
        id: unitId,
        code: unitCode,
        title: u.title,
        titleBn: u.titleBn,
        lessons,
      };
    });

    return {
      id: m.id,
      code: m.code,
      levelId: m.levelId,
      title: m.title,
      titleBn: m.titleBn,
      objective: m.objective,
      objectiveBn: m.objectiveBn,
      learningOutcomes: m.learningOutcomes,
      note: m.note,
      units,
    };
  });
}
