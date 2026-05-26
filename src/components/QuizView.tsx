import { useState } from "react";
import { ArrowLeft, CheckCircle2, XCircle, RotateCcw, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MODULES } from "@/data/curriculum";
import { fixNewlines } from "@/lib/utils";

interface Props {
  lessonId: string;
  onBack: () => void;
  onSubmitScore: (lessonId: string, pct: number) => void;
}

export default function QuizView({ lessonId, onBack, onSubmitScore }: Props) {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  let lesson: typeof MODULES[0]["lessons"][0] | undefined;
  let mod: typeof MODULES[0] | undefined;
  for (const m of MODULES) {
    const l = m.lessons.find((x) => x.id === lessonId);
    if (l) { lesson = l; mod = m; break; }
  }
  if (!lesson || !mod) return null;

  const handleSelect = (qIdx: number, optIdx: number) => { if (submitted) return; setAnswers((prev) => ({ ...prev, [qIdx]: optIdx })); };
  const handleSubmit = () => {
    if (submitted) return;
    let score = 0;
    for (let i = 0; i < lesson!.quiz.length; i++) if (answers[i] === lesson!.quiz[i].ans) score++;
    const pct = Math.round((score / lesson!.quiz.length) * 100);
    setSubmitted(true);
    onSubmitScore(lessonId, pct);
  };
  const allAnswered = Object.keys(answers).length === lesson.quiz.length;
  const score = lesson.quiz.reduce((acc, q, i) => (answers[i] === q.ans ? acc + 1 : acc), 0);
  const pct = submitted ? Math.round((score / lesson.quiz.length) * 100) : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      <div className="max-w-3xl mx-auto p-4 md:p-8 space-y-6">
        <Button variant="ghost" onClick={onBack} className="gap-2 -ml-2 text-slate-600 dark:text-slate-400"><ArrowLeft className="w-4 h-4" /> Back to Lesson</Button>
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400"><span>{mod.icon}</span><span>{mod.title}</span></div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-slate-100">Quiz: {lesson.title}</h1>
        </div>
        {submitted && (
          <Card className={`border-2 ${pct >= 80 ? "border-emerald-300 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-900/20" : pct >= 60 ? "border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-900/20" : "border-red-300 dark:border-red-700 bg-red-50 dark:bg-red-900/20"}`}>
            <CardContent className="p-6 flex items-center gap-4">
              <Trophy className={`w-10 h-10 ${pct >= 80 ? "text-emerald-500" : pct >= 60 ? "text-amber-500" : "text-red-500"}`} />
              <div>
                <p className="text-lg font-bold text-slate-900 dark:text-slate-100">You scored {score}/{lesson.quiz.length} ({pct}%)</p>
                <p className="text-sm text-slate-600 dark:text-slate-400">{pct >= 80 ? "Nice work. You know this section." : pct >= 60 ? "Pretty close. Review the misses and try again." : "Give the lesson another pass, then retake it."}</p>
              </div>
            </CardContent>
          </Card>
        )}
        <div className="space-y-4">
          {lesson.quiz.map((q, qIdx) => {
            const selected = answers[qIdx];
            const showResult = submitted && selected !== undefined;
            return (
              <Card key={qIdx} className="border-slate-200 dark:border-slate-700 shadow-sm">
                <CardContent className="p-5 md:p-6 space-y-4">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 w-7 h-7 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-xs font-bold text-slate-700 dark:text-slate-300 shrink-0">{qIdx + 1}</span>
                    <p className="text-base md:text-lg font-semibold leading-7 text-slate-900 dark:text-slate-100">{fixNewlines(q.q)}</p>
                  </div>
                  <div className="space-y-2 pl-10">
                    {q.opts.map((opt, oIdx) => {
                      const isSelected = selected === oIdx;
                      const isAnswer = q.ans === oIdx;
                      const state = showResult ? (isAnswer ? "correct" : isSelected ? "wrong" : "neutral") : (isSelected ? "selected" : "neutral");
                      return (
                        <button key={oIdx} disabled={submitted} onClick={() => handleSelect(qIdx, oIdx)}
                          className={`w-full text-left px-4 py-3 rounded-lg border text-sm transition-colors ${state === "correct" ? "border-emerald-300 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-800 dark:text-emerald-300" : state === "wrong" ? "border-red-300 bg-red-50 dark:bg-red-900/20 text-red-800 dark:text-red-300" : state === "selected" ? "border-slate-400 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100" : "border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300"}`}>
                          <div className="flex items-center gap-3">
                            {showResult ? (state === "correct" ? <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" /> : state === "wrong" ? <XCircle className="w-5 h-5 text-red-500 shrink-0" /> : <div className="w-5 h-5 rounded-full border-2 border-slate-300 dark:border-slate-600 shrink-0" />) : (<div className={`w-5 h-5 rounded-full border-2 shrink-0 ${isSelected ? "border-slate-500 dark:border-slate-400 bg-slate-500 dark:bg-slate-400" : "border-slate-300 dark:border-slate-600"}`} />)}
                            {fixNewlines(opt)}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                  {showResult && <div className="pl-10 text-sm text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/50 rounded-lg p-4"><span className="font-semibold text-slate-800 dark:text-slate-200">Why: </span>{fixNewlines(q.exp)}</div>}
                </CardContent>
              </Card>
            );
          })}
        </div>
        <div className="flex items-center justify-between pt-2 pb-8">
          {!submitted ? <Button onClick={handleSubmit} disabled={!allAnswered}>Submit Quiz</Button> : <Button variant="outline" onClick={() => { setAnswers({}); setSubmitted(false); }} className="gap-2"><RotateCcw className="w-4 h-4" /> Retake</Button>}
          <span className="text-sm text-slate-500 dark:text-slate-400">{Object.keys(answers).length}/{lesson.quiz.length} answered</span>
        </div>
      </div>
    </div>
  );
}
