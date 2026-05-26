import { useState, useCallback } from "react";

const STORAGE_KEY = "mlu_progress_v2";

export interface UserProgress {
  completedLessons: string[];
  testScores: Record<string, number>;
  quizScores: Record<string, number>;
}

export function useProgress() {
  const [progress, setProgress] = useState<UserProgress>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch { /* empty */ }
    return { completedLessons: [], testScores: {}, quizScores: {} };
  });

  const save = useCallback((next: UserProgress) => {
    setProgress(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }, []);

  const markLessonComplete = useCallback(
    (lessonId: string) => {
      const next = { ...progress };
      if (!next.completedLessons.includes(lessonId)) {
        next.completedLessons = [...next.completedLessons, lessonId];
      }
      save(next);
    },
    [progress, save]
  );

  const recordQuizScore = useCallback(
    (lessonId: string, pct: number) => {
      const next = { ...progress };
      next.quizScores = { ...next.quizScores, [lessonId]: pct };
      save(next);
    },
    [progress, save]
  );

  const recordTestScore = useCallback(
    (moduleId: string, pct: number) => {
      const next = { ...progress };
      next.testScores = { ...next.testScores, [moduleId]: pct };
      save(next);
    },
    [progress, save]
  );

  return { progress, markLessonComplete, recordQuizScore, recordTestScore };
}
