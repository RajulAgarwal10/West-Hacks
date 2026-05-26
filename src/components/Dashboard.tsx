import { ArrowRight, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { MODULES } from "@/data/curriculum";
import TipsPanel from "./TipsPanel";
import type { UserProgress } from "@/hooks/useProgress";

interface Props {
  progress: UserProgress;
  onSelectModule: (id: string) => void;
  onContinue: () => void;
}

export default function Dashboard({ progress, onSelectModule, onContinue }: Props) {
  const totalLessons = MODULES.reduce((a, m) => a + m.lessons.length, 0);
  const pct = Math.round((progress.completedLessons.length / totalLessons) * 100) || 0;

  let nextLesson: { moduleId: string; lessonId: string } | null = null;
  for (const m of MODULES) {
    for (const l of m.lessons) {
      if (!progress.completedLessons.includes(l.id)) {
        nextLesson = { moduleId: m.id, lessonId: l.id };
        break;
      }
    }
    if (nextLesson) break;
  }
  const contModule = nextLesson ? MODULES.find((m) => m.id === nextLesson!.moduleId) : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      <div className="max-w-5xl mx-auto px-4 md:px-8 py-8 space-y-8">
        <div className="space-y-2">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
            MoneyForU
          </h1>
          <p className="text-slate-600 dark:text-slate-400 max-w-xl">
            A plain-English money course for budgeting, saving, credit, debt, investing, and the real-life choices that tie them together.
          </p>
        </div>

        <Card className="border-slate-200 dark:border-slate-700 shadow-sm">
          <CardContent className="p-6 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">Your Progress</span>
              <span className="text-sm font-bold text-slate-900 dark:text-slate-100">{pct}%</span>
            </div>
            <Progress value={pct} className="h-2.5" />
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {progress.completedLessons.length} of {totalLessons} lessons completed
            </p>
          </CardContent>
        </Card>

        {contModule && nextLesson && (
          <div className="flex items-center justify-between bg-white dark:bg-slate-800 rounded-xl p-5 border border-slate-200 dark:border-slate-700 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shadow-sm" style={{ background: contModule.accent, border: `1px solid ${contModule.border}` }}>
                {contModule.icon}
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wide font-semibold">Continue Learning</p>
                <p className="font-bold text-slate-900 dark:text-slate-100">{contModule.title}</p>
              </div>
            </div>
            <Button onClick={onContinue} className="gap-2 shrink-0">Continue <ArrowRight className="w-4 h-4" /></Button>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {MODULES.map((mod) => {
            const done = mod.lessons.filter((l) => progress.completedLessons.includes(l.id)).length;
            const p = Math.round((done / mod.lessons.length) * 100) || 0;
            return (
              <Card key={mod.id} className="cursor-pointer hover:shadow-lg transition-all border-slate-200 dark:border-slate-700 group" onClick={() => onSelectModule(mod.id)}>
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shadow-sm group-hover:scale-105 transition-transform" style={{ background: mod.accent, border: `1px solid ${mod.border}` }}>
                        {mod.icon}
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-900 dark:text-slate-100">{mod.title}</h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400">{mod.tagline}</p>
                      </div>
                    </div>
                    <BookOpen className="w-5 h-5 text-slate-400 group-hover:text-slate-600 transition-colors" />
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-600 dark:text-slate-400">{done}/{mod.lessons.length} lessons</span>
                      <span className="font-bold" style={{ color: mod.color }}>{p}%</span>
                    </div>
                    <Progress value={p} className="h-2" />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
      <TipsPanel />
    </div>
  );
}
