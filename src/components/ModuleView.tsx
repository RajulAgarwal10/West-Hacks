import { ArrowLeft, CheckCircle2, Circle, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { MODULES } from "@/data/curriculum";
import type { UserProgress } from "@/hooks/useProgress";

interface Props {
  moduleId: string;
  progress: UserProgress;
  onBack: () => void;
  onSelectLesson: (id: string) => void;
  onTakeTest: (moduleId: string) => void;
}

export default function ModuleView({ moduleId, progress, onBack, onSelectLesson, onTakeTest }: Props) {
  const mod = MODULES.find((m) => m.id === moduleId);
  if (!mod) return null;
  const done = mod.lessons.filter((l) => progress.completedLessons.includes(l.id)).length;
  const pct = Math.round((done / mod.lessons.length) * 100);
  const testScore = progress.testScores[moduleId];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 p-4 md:p-8">
      <div className="max-w-3xl mx-auto space-y-6">
        <Button variant="ghost" onClick={onBack} className="gap-2 -ml-2 text-slate-600 dark:text-slate-400"><ArrowLeft className="w-4 h-4" /> Dashboard</Button>
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 rounded-xl flex items-center justify-center text-3xl shadow-sm" style={{ background: mod.accent, border: `1px solid ${mod.border}` }}>{mod.icon}</div>
            <div>
              <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-slate-100">{mod.title}</h1>
              <p className="text-slate-600 dark:text-slate-400 text-sm">{mod.tagline}</p>
            </div>
          </div>
          <div className="space-y-1">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-600 dark:text-slate-400">{done}/{mod.lessons.length} completed</span>
              <span className="font-bold" style={{ color: mod.color }}>{pct}%</span>
            </div>
            <Progress value={pct} className="h-2" />
          </div>
        </div>
        <div className="space-y-3">
          {mod.lessons.map((lesson, idx) => {
            const complete = progress.completedLessons.includes(lesson.id);
            const quizPct = progress.quizScores[lesson.id];
            return (
              <Card key={lesson.id} className="cursor-pointer hover:shadow-md transition-all border-slate-200 dark:border-slate-700" onClick={() => onSelectLesson(lesson.id)}>
                <CardContent className="p-5">
                  <div className="flex items-start gap-4">
                    <div className="mt-0.5 shrink-0">{complete ? <CheckCircle2 className="w-6 h-6 text-emerald-500" /> : <Circle className="w-6 h-6 text-slate-300 dark:text-slate-600" />}</div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300">Lesson {idx + 1}</span>
                        {quizPct !== undefined && <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${quizPct >= 80 ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400" : "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400"}`}>Quiz {quizPct}%</span>}
                      </div>
                      <h3 className="font-bold text-slate-900 dark:text-slate-100">{lesson.title}</h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{lesson.summary}</p>
                    </div>
                    <Button size="sm" variant="outline" className="shrink-0 self-center text-xs">{complete ? "Review" : "Start"}</Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
        <Card className="border-2 border-dashed cursor-pointer hover:shadow-md transition-all" style={{ borderColor: mod.border }} onClick={() => onTakeTest(moduleId)}>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-slate-100 dark:bg-slate-800"><FileText className="w-6 h-6" style={{ color: mod.color }} /></div>
            <div className="flex-1">
              <h3 className="font-bold text-slate-900 dark:text-slate-100">{mod.test.title}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">{mod.test.questions.length} questions &middot; Mix of knowledge checks and real-world scenarios</p>
            </div>
            {testScore !== undefined && <span className={`text-sm font-bold px-3 py-1 rounded-full ${testScore >= 80 ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400" : testScore >= 60 ? "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400" : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"}`}>{testScore}%</span>}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
