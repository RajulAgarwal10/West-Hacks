export type SectionType = "intro" | "concept" | "scenario" | "life" | "key";

export interface LessonSection {
  type: SectionType;
  icon: string;
  heading: string;
  body: string;
  callout?: string;
}

export interface QuizQuestion {
  q: string;
  opts: string[];
  ans: number;
  exp: string;
}

export interface Lesson {
  id: string;
  title: string;
  summary: string;
  sections: LessonSection[];
  quiz: QuizQuestion[];
}

export interface ModuleTest {
  title: string;
  questions: QuizQuestion[];
}

export interface Module {
  id: string;
  icon: string;
  title: string;
  color: string;
  accent: string;
  border: string;
  tagline: string;
  lessons: Lesson[];
  test: ModuleTest;
}

export interface UserProgress {
  completedLessons: string[];
  testScores: Record<string, number>;
  quizScores: Record<string, number>;
}
