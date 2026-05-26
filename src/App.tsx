import { useState } from "react";
import type { ReactNode } from "react";
import { useProgress } from "@/hooks/useProgress";
import { MODULES } from "@/data/curriculum";
import Dashboard from "@/components/Dashboard";
import ModuleView from "@/components/ModuleView";
import LessonView from "@/components/LessonView";
import QuizView from "@/components/QuizView";
import ModuleTest from "@/components/ModuleTest";

type View =
  | { type: "dashboard" }
  | { type: "module"; moduleId: string }
  | { type: "lesson"; lessonId: string }
  | { type: "quiz"; lessonId: string }
  | { type: "test"; moduleId: string };

function App() {
  const [view, setView] = useState<View>({ type: "dashboard" });
  const { progress, markLessonComplete, recordQuizScore, recordTestScore } = useProgress();

  const navigate = (v: View) => { setView(v); window.scrollTo(0, 0); };
  const handleSelectModule = (id: string) => navigate({ type: "module", moduleId: id });
  const handleSelectLesson = (id: string) => navigate({ type: "lesson", lessonId: id });
  const handleQuiz = (id: string) => navigate({ type: "quiz", lessonId: id });
  const handleTakeTest = (id: string) => navigate({ type: "test", moduleId: id });
  const handleBackToDashboard = () => navigate({ type: "dashboard" });

  const handleBackToModule = () => {
    if (view.type === "test") {
      navigate({ type: "module", moduleId: view.moduleId });
      return;
    }

    if (view.type === "lesson" || view.type === "quiz") {
      for (const m of MODULES) {
        if (m.lessons.find((l) => l.id === view.lessonId)) {
          navigate({ type: "module", moduleId: m.id });
          return;
        }
      }
    }
    navigate({ type: "dashboard" });
  };

  const handleBackToLesson = () => {
    if (view.type === "quiz") navigate({ type: "lesson", lessonId: view.lessonId });
  };

  const handleContinue = () => {
    for (const m of MODULES) {
      for (const l of m.lessons) {
        if (!progress.completedLessons.includes(l.id)) {
          navigate({ type: "lesson", lessonId: l.id });
          return;
        }
      }
    }
  };

  let content: ReactNode;
  switch (view.type) {
    case "dashboard":
      content = <Dashboard progress={progress} onSelectModule={handleSelectModule} onContinue={handleContinue} />;
      break;
    case "module":
      content = <ModuleView moduleId={view.moduleId} progress={progress} onBack={handleBackToDashboard} onSelectLesson={handleSelectLesson} onTakeTest={handleTakeTest} />;
      break;
    case "lesson":
      content = <LessonView lessonId={view.lessonId} onBack={handleBackToModule} onComplete={markLessonComplete} onQuiz={handleQuiz} isComplete={progress.completedLessons.includes(view.lessonId)} />;
      break;
    case "quiz":
      content = <QuizView lessonId={view.lessonId} onBack={handleBackToLesson} onSubmitScore={recordQuizScore} />;
      break;
    case "test":
      content = <ModuleTest moduleId={view.moduleId} onBack={handleBackToModule} onSubmitScore={recordTestScore} />;
      break;
  }

  return <div className="font-sans antialiased">{content}</div>;
}

export default App;
