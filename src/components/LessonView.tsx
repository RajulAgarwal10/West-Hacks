import { ArrowLeft, CheckCircle2, BookOpen, Lightbulb, Rocket, Sprout, Star, GraduationCap } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { MODULES } from "@/data/curriculum";
import { fixNewlines } from "@/lib/utils";

interface Props {
  lessonId: string;
  onBack: () => void;
  onComplete: (id: string) => void;
  onQuiz: (id: string) => void;
  isComplete: boolean;
}

const iconMap: Record<string, ReactNode> = {
  intro: <Rocket className="w-5 h-5 text-sky-500" />,
  concept: <Lightbulb className="w-5 h-5 text-amber-500" />,
  scenario: <BookOpen className="w-5 h-5 text-emerald-500" />,
  life: <Sprout className="w-5 h-5 text-teal-500" />,
  key: <Star className="w-5 h-5 text-violet-500" />,
};

const sectionStyles: Record<string, string> = {
  intro: "border-l-4 border-sky-400 bg-sky-50/50 dark:bg-sky-900/10",
  concept: "border-l-4 border-amber-400 bg-amber-50/50 dark:bg-amber-900/10",
  scenario: "border-l-4 border-emerald-400 bg-emerald-50/50 dark:bg-emerald-900/10",
  life: "border-l-4 border-teal-400 bg-teal-50/50 dark:bg-teal-900/10",
  key: "border-l-4 border-violet-400 bg-violet-50/50 dark:bg-violet-900/10",
};

const inlinePattern =
  /(\$[\d,]+(?:\.\d+)?(?:[kKmM])?(?:\/[a-zA-Z]+)?|\b\d+(?:\.\d+)?%|\b\d+(?:-\d+)?\s?(?:months?|years?|days?|hours?|weeks?)\b|\b\d+\/\d+\b|\b\d+[kKmM]\b|'[^']{2,80}'|"[^"]{2,80}"|\b(?:NEEDS|WANTS|SAVINGS & DEBT|LOWEST|VERY)\b)/g;

function renderInline(text: string): ReactNode[] {
  const labelMatch = text.match(/^([^:]{2,48}):\s+(.*)$/);
  const nodes: ReactNode[] = [];
  const source = labelMatch ? labelMatch[2] : text;

  if (labelMatch) {
    nodes.push(
      <strong
        key="label"
        className="font-extrabold text-slate-950 underline decoration-slate-300 decoration-2 underline-offset-4 dark:text-slate-50 dark:decoration-slate-600"
      >
        {labelMatch[1]}
      </strong>,
      <span key="label-space">: </span>,
    );
  }

  let lastIndex = 0;
  for (const match of source.matchAll(inlinePattern)) {
    const value = match[0];
    const index = match.index ?? 0;
    if (index > lastIndex) nodes.push(source.slice(lastIndex, index));

    const isQuote = value.startsWith("'") || value.startsWith('"');
    const isCaps = value === value.toUpperCase() && /[A-Z]/.test(value);
    nodes.push(
      isQuote ? (
        <em key={`${value}-${index}`} className="font-medium text-slate-800 dark:text-slate-200">
          {value}
        </em>
      ) : (
        <strong
          key={`${value}-${index}`}
          className={isCaps ? "font-extrabold text-slate-950 dark:text-slate-50" : "font-bold text-slate-950 dark:text-slate-50"}
        >
          {value}
        </strong>
      ),
    );
    lastIndex = index + value.length;
  }

  if (lastIndex < source.length) nodes.push(source.slice(lastIndex));
  return nodes;
}

function LessonText({ text }: { text: string }) {
  const blocks = fixNewlines(text)
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .filter(Boolean);

  return (
    <div className="space-y-4">
      {blocks.map((block, blockIdx) => {
        const lines = block.split("\n").map((line) => line.trim()).filter(Boolean);
        const isOrderedList = lines.length > 1 && lines.every((line) => /^\d+\.\s+/.test(line));
        const isGroupedList = lines.length > 1 && lines.every((line) => /^→\s+/.test(line) || /[:=]/.test(line));

        if (isOrderedList) {
          return (
            <ol key={blockIdx} className="space-y-2.5 pl-5 list-decimal marker:text-slate-400 marker:font-bold">
              {lines.map((line, lineIdx) => (
                <li key={lineIdx} className="pl-1 leading-7">
                  {renderInline(line.replace(/^\d+\.\s+/, ""))}
                </li>
              ))}
            </ol>
          );
        }

        if (isGroupedList) {
          return (
            <ul key={blockIdx} className="space-y-2.5">
              {lines.map((line, lineIdx) => (
                <li key={lineIdx} className="flex gap-3 leading-7">
                  <span className="mt-3 h-1.5 w-1.5 rounded-full bg-slate-400 dark:bg-slate-500 shrink-0" />
                  <span>{renderInline(line.replace(/^→\s+/, ""))}</span>
                </li>
              ))}
            </ul>
          );
        }

        return (
          <p key={blockIdx} className={`${blockIdx === 0 ? "text-base md:text-[17px]" : "text-[15px] md:text-base"} leading-7 text-pretty`}>
            {renderInline(block)}
          </p>
        );
      })}
    </div>
  );
}

export default function LessonView({ lessonId, onBack, onComplete, onQuiz, isComplete }: Props) {
  let lesson: typeof MODULES[0]["lessons"][0] | undefined;
  let mod: typeof MODULES[0] | undefined;
  for (const m of MODULES) {
    const l = m.lessons.find((x) => x.id === lessonId);
    if (l) { lesson = l; mod = m; break; }
  }
  if (!lesson || !mod) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      <div className="max-w-3xl mx-auto p-4 md:p-8 space-y-6">
        <Button variant="ghost" onClick={onBack} className="gap-2 -ml-2 text-slate-600 dark:text-slate-400">
          <ArrowLeft className="w-4 h-4" /> Back
        </Button>

        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
            <span>{mod.icon}</span>
            <span>{mod.title}</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-slate-100">{lesson.title}</h1>
          <p className="text-slate-600 dark:text-slate-400">{lesson.summary}</p>
        </div>

        <div className="space-y-5">
          {lesson.sections.map((sec, idx) => (
            <div key={idx} className={`rounded-lg p-5 md:p-6 shadow-sm ring-1 ring-black/5 dark:ring-white/10 ${sectionStyles[sec.type] || "border-l-4 border-slate-300 bg-white dark:bg-slate-800/50"}`}>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 rounded-lg bg-white dark:bg-slate-700 flex items-center justify-center shadow-sm shrink-0">
                  {iconMap[sec.type] || <Star className="w-5 h-5 text-slate-400" />}
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">{sec.heading}</h3>
              </div>
              {sec.callout && (
                <div className="rounded-lg px-4 py-3 text-sm md:text-base font-extrabold text-slate-900 dark:text-slate-100 border mb-4 leading-relaxed" style={{ background: mod.accent, borderColor: mod.border }}>
                  {fixNewlines(sec.callout)}
                </div>
              )}
              <div className="text-slate-700 dark:text-slate-300">
                <LessonText text={sec.body} />
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-4 pb-12">
          <div className="text-sm">
            {isComplete ? (
              <span className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-semibold">
                <CheckCircle2 className="w-5 h-5" /> Lesson completed
              </span>
            ) : (
              <span className="text-slate-500 dark:text-slate-400 flex items-center gap-2">
                <GraduationCap className="w-4 h-4" /> Read through the sections above
              </span>
            )}
          </div>
          <div className="flex gap-3">
            {!isComplete && (
              <Button onClick={() => onComplete(lessonId)} className="gap-2">
                <CheckCircle2 className="w-4 h-4" /> Mark Complete
              </Button>
            )}
            <Button variant="outline" onClick={() => onQuiz(lessonId)} className="gap-2">
              Take Quiz
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
