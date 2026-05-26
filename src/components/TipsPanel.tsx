import { useRef, useState, useEffect } from "react";
import { Lightbulb } from "lucide-react";
import { TIPS } from "@/data/curriculum";

export default function TipsPanel() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el || isHovered) return;
    let animId: number;
    let pos = el.scrollLeft;
    const speed = 0.6;
    const tick = () => {
      if (!isHovered) {
        pos += speed;
        if (pos >= el.scrollWidth / 2) pos = 0;
        el.scrollLeft = pos;
      }
      animId = requestAnimationFrame(tick);
    };
    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, [isHovered]);

  const allTips = [...TIPS, ...TIPS];

  return (
    <div className="w-full bg-slate-900 py-5 overflow-hidden">
      <div className="flex items-center gap-2 px-4 mb-3">
        <Lightbulb className="w-4 h-4 text-amber-400" />
        <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Financial Tips</span>
      </div>
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto px-4 pb-1"
        style={{ scrollbarWidth: "thin", scrollbarColor: "#475569 transparent" }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {allTips.map((tip, idx) => (
          <div
            key={idx}
            className="flex-shrink-0 w-[320px] md:w-[380px] bg-slate-800/80 border border-slate-700 rounded-xl p-5 hover:border-amber-500/40 transition-colors cursor-default select-none"
          >
            <div className="flex items-center gap-2 mb-3">
              <span className="text-lg">{tip.icon}</span>
              <h4 className="font-bold text-slate-100 text-sm">{tip.title}</h4>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">{tip.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
