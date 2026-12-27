export type LearningMode = 'student' | 'teacher';

export type AppView =
  | 'home'
  | 'curriculum'
  | 'lesson'
  | 'practice'
  | 'dashboards'
  | 'certificate';

export type PracticeTab =
  | 'spoken-patterns'
  | 'grammar-library'
  | 'vocabulary'
  | 'flashcards'
  | 'listening'
  | 'pronunciation'
  | 'daily-challenge';

export type DashboardTab = 'student' | 'teacher' | 'admin';

export interface ExampleSentence {
  level: 'Easy' | 'Intermediate' | 'Advanced';
  en: string;
  bn: string;
  note?: string;
}

export interface FormulaPart {
  part: string;
  role: string;
  bn: string;
  sample: string;
}

export interface QuizQuestion {
  id: string;
  type: 'mcq' | 'fill' | 'correction' | 'translation';
  prompt: string;
  promptBn?: string;
  options?: string[];
  correctAnswer: string;
  reasonEn: string;
  explanationBn: string;
  revisionLessonId?: string;
}

export interface RichStudentContent {
  introductionEn: string;
  introductionBn: string;
  objectives: string[];
  definitionBn: string;
  detailedExplanationBn: string[];
  rules: Array<{ rule: string; structure: string; explanationBn: string; exception?: string }>;
  formulaBreakdown: FormulaPart[];
  examples: ExampleSentence[];
  realLifeUsage: string[];
  memoryTricks: string[];
  guidedPractice: string[];
  independentPractice: string[];
  fourSkills: {
    speaking: string;
    listening: string;
    reading: string;
    writing: string;
  };
  commonMistakes: Array<{ wrong: string; correct: string; reasonBn: string }>;
  quiz: QuizQuestion[];
  homework: string[];
  revisionNotes: string[];
}

export interface RichTeacherContent {
  teachingObjectives: string[];
  lessonPreparation: string[];
  requiredMaterials: string[];
  howToExplain: string[];
  bengaliScript: string[];
  boardNotes: string[];
  formulaExplanation: string;
  teacherStudentDialogue: Array<{ speaker: 'Teacher' | 'Student'; line: string; bn: string }>;
  classroomActivities: string[];
  individualWork: string;
  pairWork: string;
  groupWork: string;
  speakingDrills: string[];
  listeningActivities: string[];
  errorCorrectionTechniques: string[];
  homeworkInstructions: string;
  assessmentRubric: Array<{ criterion: string; excellent: string; developing: string; needsWork: string }>;
  timeManagement: Array<{ phase: string; minutes: number; focus: string }>;
  studentEvaluation: string[];
}

export interface LessonMeta {
  id: string;
  code: string;
  title: string;
  titleBn: string;
  levelId: number;
  moduleId: string;
  unitId: string;
  unitTitle: string;
  estimatedMinutes: number;
  focusSkill: 'Grammar' | 'Speaking' | 'Listening' | 'Reading' | 'Writing' | 'Pronunciation' | 'Vocabulary' | 'Teaching' | 'Assessment';
  subtopics: string[];
  formula?: string;
  isFlagship?: boolean;
}

export interface UnitMeta {
  id: string;
  code: string;
  title: string;
  titleBn: string;
  lessons: LessonMeta[];
}

export interface ModuleMeta {
  id: string;
  code: string;
  levelId: number;
  title: string;
  titleBn: string;
  objective: string;
  objectiveBn: string;
  learningOutcomes: string[];
  note?: string;
  units: UnitMeta[];
}

export interface LevelMeta {
  id: number;
  code: string;
  title: string;
  titleBn: string;
  cefr: string;
  goalBn: string;
  goalEn: string;
  modules: ModuleMeta[];
}

export interface SpokenPattern {
  id: string;
  pattern: string;
  formula: string;
  parts: Array<{ token: string; meaning: string }>;
  meaningBn: string;
  usageEn: string;
  level: string;
  examples: Array<{ en: string; bn: string }>;
  promptTask: string;
}

export interface VocabItem {
  id: string;
  word: string;
  pos: string;
  ipa: string;
  bn: string;
  category: string;
  level: string;
  exampleEn: string;
  exampleBn: string;
  synonym?: string;
  antonym?: string;
}

export interface GrammarReferenceItem {
  id: string;
  number: number;
  title: string;
  titleBn: string;
  levelTag: string;
  moduleRef: string;
  definitionEn: string;
  definitionBn: string;
  types: string[];
  structure: string;
  rules: string[];
  exceptions: string[];
  comparison?: string;
  examples: Array<{ en: string; bn: string }>;
  commonError: { wrong: string; correct: string; whyBn: string };
}

export interface MistakeRecord {
  id: string;
  lessonId: string;
  lessonTitle: string;
  prompt: string;
  userAnswer: string;
  correctAnswer: string;
  explanationBn: string;
  reasonEn: string;
  timestamp: string;
}

export interface FlashcardProgress {
  box: number;
  lastReviewed: string;
  nextReviewDays: number;
}

export interface IssuedCertificate {
  certificateId: string;
  participantName: string;
  role: 'Student' | 'Teacher';
  courseName: string;
  levelCompleted: string;
  issueDateFormatted: string;
  day: string;
  month: string;
  year: string;
  completionPercent: number;
}

export interface CertificateFieldConfig {
  visible: boolean;
  x: number; // percentage 0..100
  y: number; // percentage 0..100
  fontSize: number; // relative px on base 1000px width
  color: string;
  align: 'left' | 'center' | 'right';
  weight: '400' | '600' | '700';
}

export interface CertificateTemplateConfig {
  dataUrl: string | null;
  fileName: string;
  width: number;
  height: number;
  fields: {
    participantName: CertificateFieldConfig;
    role: CertificateFieldConfig;
    courseName: CertificateFieldConfig;
    levelCompleted: CertificateFieldConfig;
    issueDate: CertificateFieldConfig;
    certificateId: CertificateFieldConfig;
  };
}

export interface UserState {
  studentName: string;
  preferredMode: LearningMode;
  completedLessonIds: string[];
  completedModuleQuizIds: string[];
  lessonScores: Record<string, number>;
  bookmarkedLessonIds: string[];
  notes: Record<string, string>;
  mistakes: MistakeRecord[];
  spokenPracticeEntries: Array<{ id: string; patternId: string; pattern: string; sentence: string; createdAt: string }>;
  flashcardProgress: Record<string, FlashcardProgress>;
  revisionHistory: Array<{ lessonId: string; title: string; visitedAt: string }>;
  teacherRubricScores: Record<string, number>;
  teacherAssignmentNotes: string;
  issuedCertificates: IssuedCertificate[];
  certificateTemplate: CertificateTemplateConfig;
  finalExamPassed: boolean;
  finalExamScore: number | null;
  lastLessonId: string;
  dailyChallengeSolvedDate: string | null;
}
