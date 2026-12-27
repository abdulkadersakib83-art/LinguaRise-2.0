import { useEffect, useState } from 'react';
import { CertificateView } from './components/CertificateView';
import { CurriculumView } from './components/CurriculumView';
import { DashboardsView } from './components/DashboardsView';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { LessonView } from './components/LessonView';
import { PracticeView } from './components/PracticeView';
import { LESSON_MAP } from './data/curriculumIndex';
import {
  AppView,
  CertificateTemplateConfig,
  DashboardTab,
  IssuedCertificate,
  LearningMode,
  MistakeRecord,
  PracticeTab,
  UserState,
} from './types';
import { loadUserState, saveUserState } from './utils/storage';

export default function App() {
  const [userState, setUserState] = useState<UserState>(() => loadUserState());
  const [view, setView] = useState<AppView>('home');
  const [selectedLevelId, setSelectedLevelId] = useState<number | 'all'>('all');
  const [activeLessonId, setActiveLessonId] = useState<string>(userState.lastLessonId || 'l-m-0-1-1-1');
  const [mode, setMode] = useState<LearningMode>(userState.preferredMode || 'student');
  const [practiceTab, setPracticeTab] = useState<PracticeTab>('spoken-patterns');
  const [dashboardTab, setDashboardTab] = useState<DashboardTab>('student');
  const [storageWarning, setStorageWarning] = useState<string | null>(null);

  useEffect(() => {
    const res = saveUserState(userState);
    if (!res.ok && res.error) {
      setStorageWarning(res.error);
    } else if (storageWarning) {
      setStorageWarning(null);
    }
  }, [userState]);

  useEffect(() => {
    if ('serviceWorker' in navigator && import.meta.env.PROD) {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    }
  }, []);

  const navigate = (next: AppView) => {
    setView(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openLesson = (lessonId: string, overrideMode?: LearningMode) => {
    const nextMode = overrideMode ?? mode;
    setActiveLessonId(lessonId);
    setMode(nextMode);
    const meta = LESSON_MAP[lessonId];
    setUserState((prev) => ({
      ...prev,
      lastLessonId: lessonId,
      preferredMode: nextMode,
      revisionHistory: meta
        ? [
            {
              lessonId,
              title: `${meta.code} ${meta.title}`,
              visitedAt: new Date().toLocaleDateString(),
            },
            ...prev.revisionHistory.filter((h) => h.lessonId !== lessonId),
          ].slice(0, 15)
        : prev.revisionHistory,
    }));
    navigate('lesson');
  };

  const toggleComplete = (lessonId: string) => {
    setUserState((prev) => {
      const exists = prev.completedLessonIds.includes(lessonId);
      return {
        ...prev,
        completedLessonIds: exists
          ? prev.completedLessonIds.filter((id) => id !== lessonId)
          : [...prev.completedLessonIds, lessonId],
      };
    });
  };

  const toggleBookmark = (lessonId: string) => {
    setUserState((prev) => {
      const exists = prev.bookmarkedLessonIds.includes(lessonId);
      return {
        ...prev,
        bookmarkedLessonIds: exists
          ? prev.bookmarkedLessonIds.filter((id) => id !== lessonId)
          : [...prev.bookmarkedLessonIds, lessonId],
      };
    });
  };

  const saveNote = (lessonId: string, note: string) => {
    setUserState((prev) => ({
      ...prev,
      notes: { ...prev.notes, [lessonId]: note },
    }));
  };

  const recordQuizResult = (
    lessonId: string,
    scorePercent: number,
    newMistakes: MistakeRecord[]
  ) => {
    setUserState((prev) => {
      const best = Math.max(prev.lessonScores[lessonId] ?? 0, scorePercent);
      const shouldComplete = scorePercent >= 70 && !prev.completedLessonIds.includes(lessonId);
      return {
        ...prev,
        lessonScores: { ...prev.lessonScores, [lessonId]: best },
        completedLessonIds: shouldComplete
          ? [...prev.completedLessonIds, lessonId]
          : prev.completedLessonIds,
        mistakes: [...newMistakes, ...prev.mistakes].slice(0, 50),
      };
    });
  };

  const saveSpokenEntry = (patternId: string, pattern: string, sentence: string) => {
    setUserState((prev) => ({
      ...prev,
      spokenPracticeEntries: [
        {
          id: `spe-${Date.now()}`,
          patternId,
          pattern,
          sentence,
          createdAt: new Date().toISOString(),
        },
        ...prev.spokenPracticeEntries,
      ],
    }));
  };

  const rateFlashcard = (vocabId: string, quality: 'again' | 'good' | 'easy') => {
    setUserState((prev) => {
      const current = prev.flashcardProgress[vocabId]?.box ?? 1;
      const nextBox = quality === 'again' ? 1 : quality === 'good' ? Math.min(current + 1, 5) : Math.min(current + 2, 5);
      const daysMap = [0, 1, 3, 7, 14, 30];
      return {
        ...prev,
        flashcardProgress: {
          ...prev.flashcardProgress,
          [vocabId]: {
            box: nextBox,
            lastReviewed: new Date().toISOString().slice(0, 10),
            nextReviewDays: daysMap[nextBox],
          },
        },
      };
    });
  };

  const updateTemplate = (cfg: CertificateTemplateConfig) => {
    setUserState((prev) => ({ ...prev, certificateTemplate: cfg }));
  };

  const issueCertificate = (cert: IssuedCertificate) => {
    setUserState((prev) => ({
      ...prev,
      studentName: cert.participantName,
      issuedCertificates: [
        cert,
        ...prev.issuedCertificates.filter((c) => c.certificateId !== cert.certificateId),
      ],
    }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8FA] text-[#0F172A]">
      <Header
        currentView={view}
        onNavigate={navigate}
        onContinue={() => openLesson(userState.lastLessonId || 'l-m-0-1-1-1')}
      />

      {storageWarning && (
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-4">
          <div className="p-3 text-xs rounded-md bg-[#FFFBEB] border border-[#FDE68A] text-[#92400E]">
            {storageWarning}
          </div>
        </div>
      )}

      <main className="flex-1">
        {view === 'home' && (
          <HomeView
            userState={userState}
            onNavigate={navigate}
            onSelectLevel={(lvlId) => {
              setSelectedLevelId(lvlId);
              navigate('curriculum');
            }}
            onOpenPractice={(tab) => {
              setPracticeTab(tab);
              navigate('practice');
            }}
            onOpenLessonWithMode={openLesson}
          />
        )}

        {view === 'curriculum' && (
          <CurriculumView
            selectedLevelId={selectedLevelId}
            onChangeLevel={setSelectedLevelId}
            userState={userState}
            onOpenLesson={openLesson}
          />
        )}

        {view === 'lesson' && (
          <LessonView
            lessonId={activeLessonId}
            mode={mode}
            userState={userState}
            onChangeMode={(m) => {
              setMode(m);
              setUserState((prev) => ({ ...prev, preferredMode: m }));
            }}
            onOpenLesson={openLesson}
            onBackToCurriculum={() => navigate('curriculum')}
            onToggleComplete={toggleComplete}
            onToggleBookmark={toggleBookmark}
            onSaveNote={saveNote}
            onRecordQuizResult={recordQuizResult}
          />
        )}

        {view === 'practice' && (
          <PracticeView
            activeTab={practiceTab}
            onChangeTab={setPracticeTab}
            userState={userState}
            onSaveSpokenEntry={saveSpokenEntry}
            onRateFlashcard={rateFlashcard}
            onSolveDailyChallenge={() =>
              setUserState((prev) => ({
                ...prev,
                dailyChallengeSolvedDate: new Date().toISOString().slice(0, 10),
              }))
            }
          />
        )}

        {view === 'dashboards' && (
          <DashboardsView
            activeTab={dashboardTab}
            onChangeTab={setDashboardTab}
            userState={userState}
            onOpenLesson={openLesson}
            onClearMistake={(id) =>
              setUserState((prev) => ({
                ...prev,
                mistakes: prev.mistakes.filter((m) => m.id !== id),
              }))
            }
            onUpdateRubric={(criterion, score) =>
              setUserState((prev) => ({
                ...prev,
                teacherRubricScores: { ...prev.teacherRubricScores, [criterion]: score },
              }))
            }
            onSaveTeacherNotes={(text) =>
              setUserState((prev) => ({ ...prev, teacherAssignmentNotes: text }))
            }
            onSubmitFinalExam={(score, passed) =>
              setUserState((prev) => ({
                ...prev,
                finalExamScore: score,
                finalExamPassed: passed || prev.finalExamPassed,
              }))
            }
            onGoToCertificate={() => navigate('certificate')}
          />
        )}

        {view === 'certificate' && (
          <CertificateView
            userState={userState}
            onUpdateTemplate={updateTemplate}
            onIssueCertificate={issueCertificate}
            onGoToExam={() => {
              setDashboardTab('student');
              navigate('dashboards');
            }}
          />
        )}
      </main>

      <footer className="border-t border-[#E4E7EC] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#64748B]">
          <div>
            <span className="font-semibold text-[#0F172A]">LinguaRise</span> · Learn. Practice.
            Communicate. Teach.
          </div>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => navigate('curriculum')}
              className="hover:text-[#0F766E] cursor-pointer"
            >
              Curriculum
            </button>
            <button
              type="button"
              onClick={() => {
                setDashboardTab('admin');
                navigate('dashboards');
              }}
              className="hover:text-[#0F766E] cursor-pointer"
            >
              Curriculum Audit
            </button>
            <button
              type="button"
              onClick={() => navigate('certificate')}
              className="hover:text-[#0F766E] cursor-pointer"
            >
              Certificates
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
