import { useState } from "react";
import { Beaker, Settings, Check, HelpCircle } from "lucide-react";
import { DEFAULT_RESIN_PRESETS } from "../data/presets";
import { ResinPreset } from "../types";

interface ResinPresetsProps {
  onSelectPreset: (preset: ResinPreset) => void;
  currentPrice: number;
  currentDensity: number;
  currency: string;
}

export default function ResinPresets({
  onSelectPreset,
  currentPrice,
  currentDensity,
  currency,
}: ResinPresetsProps) {
  const [selectedId, setSelectedId] = useState<string>("std-1-1");

  const handleSelect = (preset: ResinPreset) => {
    setSelectedId(preset.id);
    onSelectPreset(preset);
  };

  return (
    <div className="space-y-3">
      <p className="text-[11px] text-slate-400 dark:text-slate-500 leading-relaxed">
        Selecciona un tipo de resina para auto-configurar el precio promedio por kilo y la densidad técnica recomendada:
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {DEFAULT_RESIN_PRESETS.map((preset) => {
          // Check if this preset roughly matches current density & price
          const isSelected = selectedId === preset.id || 
            (Math.abs(preset.pricePerKg - currentPrice) < 0.1 && Math.abs(preset.density - currentDensity) < 0.01);

          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => handleSelect(preset)}
              className={`p-3.5 text-left rounded-xl border text-xs transition-all relative hover:scale-[1.01] duration-200 ${
                isSelected
                  ? "bg-amber-50/55 dark:bg-[#2E1B15] border-amber-300 dark:border-[#E07A5F]/60 text-amber-950 dark:text-[#E29578] font-bold ring-1 ring-amber-400/20"
                  : "bg-white/40 dark:bg-[#15100E]/40 border-[#EFE9DC] dark:border-[#2A201E]/80 text-slate-600 dark:text-slate-400 hover:bg-[#F5EFE6]/50 dark:hover:bg-[#1C1513]/50"
              }`}
            >
              <div className="flex justify-between items-start mb-1">
                <span className="font-serif font-bold pr-2 line-clamp-1">{preset.name}</span>
                {isSelected && (
                  <span className="flex-shrink-0 p-0.5 rounded-full bg-[#E07A5F] text-white shadow-sm">
                    <Check className="w-2.5 h-2.5" />
                  </span>
                )}
              </div>
              
              <div className="flex justify-between items-center text-[10px] text-slate-400 mt-1 font-normal">
                <span>Relación: {preset.ratio}</span>
                <span className="font-semibold text-slate-700 dark:text-slate-300">
                  {currency}{preset.pricePerKg}/Kg • {preset.density}g/ml
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
