import { CertificateTemplateConfig, UserState } from '../types';

const STORAGE_KEY = 'linguarise_state_v1';

export const DEFAULT_TEMPLATE_CONFIG: CertificateTemplateConfig = {
  dataUrl: null,
  fileName: '',
  width: 1600,
  height: 1131,
  fields: {
    participantName: { visible: true, x: 50, y: 47, fontSize: 42, color: '#0F172A', align: 'center', weight: '700' },
    role: { visible: true, x: 50, y: 55, fontSize: 18, color: '#0F766E', align: 'center', weight: '600' },
    courseName: { visible: true, x: 50, y: 63, fontSize: 20, color: '#1E293B', align: 'center', weight: '600' },
    levelCompleted: { visible: true, x: 50, y: 69, fontSize: 16, color: '#475569', align: 'center', weight: '400' },
    issueDate: { visible: true, x: 28, y: 81, fontSize: 16, color: '#0F172A', align: 'center', weight: '600' },
    certificateId: { visible: true, x: 72, y: 81, fontSize: 14, color: '#475569', align: 'center', weight: '600' },
  },
};

export const DEFAULT_USER_STATE: UserState = {
  studentName: '',
  preferredMode: 'student',
  completedLessonIds: [],
  completedModuleQuizIds: [],
  lessonScores: {},
  bookmarkedLessonIds: [],
  notes: {},
  mistakes: [],
  spokenPracticeEntries: [],
  flashcardProgress: {},
  revisionHistory: [],
  teacherRubricScores: {},
  teacherAssignmentNotes: '',
  issuedCertificates: [],
  certificateTemplate: DEFAULT_TEMPLATE_CONFIG,
  finalExamPassed: false,
  finalExamScore: null,
  lastLessonId: 'l-m-0-1-1-1',
  dailyChallengeSolvedDate: null,
};

export function loadUserState(): UserState {
  if (typeof window === 'undefined') return DEFAULT_USER_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_USER_STATE;
    const parsed = JSON.parse(raw) as Partial<UserState>;
    return {
      ...DEFAULT_USER_STATE,
      ...parsed,
      certificateTemplate: {
        ...DEFAULT_TEMPLATE_CONFIG,
        ...(parsed.certificateTemplate || {}),
        fields: {
          ...DEFAULT_TEMPLATE_CONFIG.fields,
          ...(parsed.certificateTemplate?.fields || {}),
        },
      },
    };
  } catch {
    return DEFAULT_USER_STATE;
  }
}

export function saveUserState(state: UserState): { ok: boolean; error?: string } {
  if (typeof window === 'undefined') return { ok: true };
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return { ok: true };
  } catch {
    return {
      ok: false,
      error: 'Browser storage is full (often caused by a very large certificate template image). Try a compressed PNG/JPG under 2MB.',
    };
  }
}

export function formatSystemDate(date: Date = new Date()) {
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ];
  const day = String(date.getDate());
  const month = months[date.getMonth()];
  const year = String(date.getFullYear());
  return {
    day,
    month,
    year,
    formatted: `${day} ${month} ${year}`,
  };
}

export function generateCertificateId(role: 'Student' | 'Teacher'): string {
  const year = new Date().getFullYear();
  const prefix = role === 'Teacher' ? 'LR-T' : 'LR-S';
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let rand = '';
  for (let i = 0; i < 6; i++) {
    rand += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `${prefix}-${year}-${rand}`;
}
