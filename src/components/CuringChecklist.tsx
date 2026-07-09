import { useState } from "react";
import { CheckSquare, Square, ClipboardCheck, Sparkles, AlertCircle } from "lucide-react";
import { DEFAULT_CURING_STEPS } from "../data/presets";

interface CuringChecklistProps {
  checklistState: Record<string, boolean>;
  onChangeChecklist: (state: Record<string, boolean>) => void;
}

export default function CuringChecklist({
  checklistState,
  onChangeChecklist,
}: CuringChecklistProps) {
  const [showWarning, setShowWarning] = useState<boolean>(true);

  const toggleStep = (id: string) => {
    const nextState = { ...checklistState, [id]: !checklistState[id] };
    onChangeChecklist(nextState);
  };

  const completedCount = Object.values(checklistState).filter(Boolean).length;
  const totalCount = DEFAULT_CURING_STEPS.length;
  const progressPct = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

  return (
    <div className="space-y-4">
      {/* Progress Bar */}
      <div className="space-y-1">
        <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
          <div
            style={{ width: `${progressPct}%` }}
            className="h-full bg-gradient-to-r from-amber-400 via-orange-500 to-[#E07A5F] transition-all duration-300"
          />
        </div>
      </div>

      {/* Safety Alert */}
      {showWarning && (
        <div className="bg-amber-50/50 dark:bg-[#2E1D1A]/60 border border-amber-200/50 dark:border-[#3D2622]/40 rounded-xl p-3 flex items-start gap-2.5 relative">
          <AlertCircle className="w-4 h-4 text-orange-600 dark:text-orange-400 shrink-0 mt-0.5" />
          <div className="text-[11px] text-[#8C3F2B] dark:text-[#E29578] leading-relaxed pr-6">
            <strong>Consejo de Taller:</strong> La temperatura ideal de curado es de 21°C a 24°C. Una temperatura muy baja provocará burbujas atrapadas y un acabado flexible o chicloso. ¡No descuides tu espacio!
          </div>
          <button
            onClick={() => setShowWarning(false)}
            className="absolute top-2.5 right-2.5 text-orange-500 dark:text-orange-400 hover:text-orange-700 dark:hover:text-amber-200 text-xs font-bold font-sans"
          >
            ×
          </button>
        </div>
      )}

      {/* Steps List */}
      <div className="grid grid-cols-1 gap-1.5 max-h-64 overflow-y-auto pr-1">
        {DEFAULT_CURING_STEPS.map((step) => {
          const isDone = !!checklistState[step.id];
          return (
            <button
              key={step.id}
              onClick={() => toggleStep(step.id)}
              className={`flex items-start text-left p-2.5 rounded-xl text-xs transition-all border ${
                isDone
                  ? "bg-amber-50/20 dark:bg-[#1E1513]/30 border-[#EFE9DC]/30 dark:border-[#2A201E]/30 text-slate-400 dark:text-slate-500 line-through"
                  : "bg-[#FFFDF9]/60 dark:bg-[#1C1513]/40 border-[#EFE9DC]/60 dark:border-[#2A201E]/60 text-slate-700 dark:text-slate-300 hover:bg-[#FAF7F2] dark:hover:bg-[#221A18]"
              }`}
            >
              <span className="shrink-0 mr-2.5 mt-0.5">
                {isDone ? (
                  <CheckSquare className="w-4 h-4 text-[#E07A5F] dark:text-[#E29578]" />
                ) : (
                  <Square className="w-4 h-4 text-slate-300 dark:text-slate-600" />
                )}
              </span>
              <span>{step.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
