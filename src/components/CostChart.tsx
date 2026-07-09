import { Activity, DollarSign, Percent, Sparkles } from "lucide-react";
import { CalculationResult } from "../types";

interface CostChartProps {
  calculations: CalculationResult;
  currency: string;
}

export default function CostChart({ calculations, currency }: CostChartProps) {
  const {
    resinCost,
    totalMaterialsCost,
    laborCost,
    finalRealCost,
    retailPrice,
    wholesalePrice,
    premiumPrice,
  } = calculations;

  // Calculate percentages of final real cost
  const resinPct = finalRealCost > 0 ? (resinCost / finalRealCost) * 100 : 0;
  // Other materials = total materials - resin cost
  const otherMaterialsCost = Math.max(0, totalMaterialsCost - resinCost);
  const otherMatPct = finalRealCost > 0 ? (otherMaterialsCost / finalRealCost) * 100 : 0;
  
  const laborPct = finalRealCost > 0 ? (laborCost / finalRealCost) * 100 : 0;
  
  // Overhead cost = final real cost - total materials - labor
  const overheadCost = Math.max(0, finalRealCost - totalMaterialsCost - laborCost);
  const overheadPct = finalRealCost > 0 ? (overheadCost / finalRealCost) * 100 : 0;

  // Let's also compute profit margins based on standard retail price
  const retailProfit = Math.max(0, retailPrice - finalRealCost);
  const retailProfitPct = retailPrice > 0 ? (retailProfit / retailPrice) * 100 : 0;

  const wholesaleProfit = Math.max(0, wholesalePrice - finalRealCost);
  const wholesaleProfitPct = wholesalePrice > 0 ? (wholesaleProfit / wholesalePrice) * 100 : 0;

  const premiumProfit = Math.max(0, premiumPrice - finalRealCost);
  const premiumProfitPct = premiumPrice > 0 ? (premiumProfit / premiumPrice) * 100 : 0;

  return (
    <div className="bg-white/60 dark:bg-[#15100E]/40 border border-[#EFE9DC]/60 dark:border-[#2A201E]/60 rounded-2xl p-5 shadow-sm space-y-5">
      <h3 className="text-sm font-serif font-bold text-slate-800 dark:text-white flex items-center gap-2">
        <Activity className="w-4 h-4 text-[#E07A5F]" />
        <span>Estructura de Costos y Rentabilidad</span>
      </h3>

      {/* Visual Proportional Bar Chart */}
      <div className="space-y-2">
        <div className="flex justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
          <span>Distribución del Costo de Fabricación</span>
          <span className="font-bold text-[#D35400] dark:text-[#E29578]">
            Total: {currency}{finalRealCost.toFixed(2)}
          </span>
        </div>

        {/* Progress bar container */}
        <div className="h-4.5 w-full rounded-full bg-slate-100/50 dark:bg-[#1C1513] flex overflow-hidden shadow-inner border border-slate-200/10">
          {resinPct > 0 && (
            <div
              style={{ width: `${resinPct}%` }}
              className="bg-[#C70039] transition-all duration-500 cursor-pointer hover:opacity-90"
              title={`Resina Epóxica: ${resinPct.toFixed(1)}%`}
            />
          )}
          {otherMatPct > 0 && (
            <div
              style={{ width: `${otherMatPct}%` }}
              className="bg-[#FF5733] transition-all duration-500 cursor-pointer hover:opacity-90"
              title={`Otros Materiales & Empaque: ${otherMatPct.toFixed(1)}%`}
            />
          )}
          {laborPct > 0 && (
            <div
              style={{ width: `${laborPct}%` }}
              className="bg-[#FFC300] transition-all duration-500 cursor-pointer hover:opacity-90"
              title={`Mano de Obra Artística: ${laborPct.toFixed(1)}%`}
            />
          )}
          {overheadPct > 0 && (
            <div
              style={{ width: `${overheadPct}%` }}
              className="bg-[#900C3F] transition-all duration-500 cursor-pointer hover:opacity-90"
              title={`Consumibles, Merma y Energía: ${overheadPct.toFixed(1)}%`}
            />
          )}
        </div>

        {/* Custom Legend */}
        <div className="grid grid-cols-2 gap-2.5 pt-1.5">
          <div className="flex items-center gap-1.5 text-[11px]">
            <span className="w-2.5 h-2.5 rounded-full bg-[#C70039] shrink-0"></span>
            <span className="text-slate-500 dark:text-slate-400">Resina Epóxica</span>
            <span className="font-bold text-slate-800 dark:text-slate-200 ml-auto">
              {currency}{resinCost.toFixed(1)} ({resinPct.toFixed(0)}%)
            </span>
          </div>

          <div className="flex items-center gap-1.5 text-[11px]">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF5733] shrink-0"></span>
            <span className="text-slate-500 dark:text-slate-400">Accesorios/Empaque</span>
            <span className="font-bold text-slate-800 dark:text-slate-200 ml-auto">
              {currency}{otherMaterialsCost.toFixed(1)} ({otherMatPct.toFixed(0)}%)
            </span>
          </div>

          <div className="flex items-center gap-1.5 text-[11px]">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FFC300] shrink-0"></span>
            <span className="text-slate-500 dark:text-slate-400">Mano de Obra</span>
            <span className="font-bold text-slate-800 dark:text-slate-200 ml-auto">
              {currency}{laborCost.toFixed(1)} ({laborPct.toFixed(0)}%)
            </span>
          </div>

          <div className="flex items-center gap-1.5 text-[11px]">
            <span className="w-2.5 h-2.5 rounded-full bg-[#900C3F] shrink-0"></span>
            <span className="text-slate-500 dark:text-slate-400">Merma & Operativo</span>
            <span className="font-bold text-slate-800 dark:text-slate-200 ml-auto">
              {currency}{overheadCost.toFixed(1)} ({overheadPct.toFixed(0)}%)
            </span>
          </div>
        </div>
      </div>

      {/* Profit Margin Analysis */}
      <div className="border-t border-[#EFE9DC] dark:border-[#2A201E]/80 pt-4 space-y-3">
        <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">
          Análisis de Retorno de Inversión (ROI)
        </span>

        <div className="grid grid-cols-1 gap-2.5">
          {/* Wholesale Margin bar */}
          <div className="bg-white/40 dark:bg-[#15100E]/45 p-2.5 rounded-xl border border-[#EFE9DC]/60 dark:border-[#2A201E]/60 flex items-center justify-between text-xs">
            <div>
              <span className="font-bold text-slate-700 dark:text-slate-300 block">Venta Mayorista</span>
              <span className="text-[10px] text-slate-400">Ganancia neta por pieza</span>
            </div>
            <div className="text-right">
              <span className="font-bold text-slate-900 dark:text-white block">
                +{currency}{wholesaleProfit.toFixed(2)}
              </span>
              <span className="text-[10px] text-[#E07A5F] font-bold bg-[#FAF0E6] dark:bg-[#2A1E1C] px-1.5 py-0.5 rounded">
                Margen: {wholesaleProfitPct.toFixed(0)}%
              </span>
            </div>
          </div>

          {/* Retail Margin bar */}
          <div className="bg-emerald-500/5 dark:bg-emerald-500/10 p-2.5 rounded-xl border border-emerald-500/20 flex items-center justify-between text-xs">
            <div>
              <span className="font-bold text-emerald-800 dark:text-emerald-400 block">Venta Directa (Recomendado)</span>
              <span className="text-[10px] text-emerald-500 dark:text-emerald-500">Duplica tu inversión total</span>
            </div>
            <div className="text-right">
              <span className="font-extrabold text-emerald-700 dark:text-emerald-300 block">
                +{currency}{retailProfit.toFixed(2)}
              </span>
              <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-500/10 dark:bg-emerald-500/20 px-1.5 py-0.5 rounded">
                Margen: {retailProfitPct.toFixed(0)}%
              </span>
            </div>
          </div>

          {/* Premium Margin bar */}
          <div className="bg-[#FF5733]/5 dark:bg-[#FF5733]/10 p-2.5 rounded-xl border border-[#FF5733]/20 flex items-center justify-between text-xs">
            <div>
              <span className="font-bold text-orange-800 dark:text-orange-400 block">Galería / Obra de Autor</span>
              <span className="text-[10px] text-orange-500 dark:text-orange-500">Pieza única de alto valor percibido</span>
            </div>
            <div className="text-right">
              <span className="font-bold text-orange-700 dark:text-[#E29578] block">
                +{currency}{premiumProfit.toFixed(2)}
              </span>
              <span className="text-[10px] text-orange-600 dark:text-[#E07A5F] font-bold bg-[#FF5733]/10 dark:bg-[#FF5733]/20 px-1.5 py-0.5 rounded">
                Margen: {premiumProfitPct.toFixed(0)}%
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
