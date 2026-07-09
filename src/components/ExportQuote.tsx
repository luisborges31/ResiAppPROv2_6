import { useState } from "react";
import { Share2, Copy, Check, FileText, Printer } from "lucide-react";
import { CalculationResult } from "../types";

interface ExportQuoteProps {
  projectName: string;
  calculations: CalculationResult;
  currency: string;
  inputs: {
    resinVolume: number;
    resinPricePerKg: number;
    workHours: number;
    hourlyRate: number;
  };
}

export default function ExportQuote({
  projectName,
  calculations,
  currency,
  inputs,
}: ExportQuoteProps) {
  const [copied, setCopied] = useState<boolean>(false);

  const getQuoteText = () => {
    return `✨ Ficha Técnica y Cotización: ${projectName} ✨
-----------------------------------------
💧 Volumen de Resina: ${inputs.resinVolume} ml (Aprox. ${calculations.resinWeightGrams}g)
💰 Costo de Resina: ${currency}${calculations.resinCost.toFixed(2)}
⏰ Tiempo de Trabajo: ${inputs.workHours} hrs (${currency}${inputs.hourlyRate}/hr)

📦 Costo de Materiales y Empaque: ${currency}${calculations.totalMaterialsCost.toFixed(2)}
⚡ Costos Operativos y de Taller: ${currency}${calculations.consumablesCost.toFixed(2)}

🔥 COSTO REAL DE PRODUCCIÓN: ${currency}${calculations.finalRealCost.toFixed(2)}
-----------------------------------------
🛒 PRECIOS DE VENTA SUGERIDOS (PVP):
🟢 Mayorista (Margen 33%): ${currency}${calculations.wholesalePrice.toFixed(2)}
🔵 Minorista Recomendado: ${currency}${calculations.retailPrice.toFixed(2)}
🔴 Obra de Autor (Premium): ${currency}${calculations.premiumPrice.toFixed(2)}

Generado con ResinPrice Pro v2.1 🌸`;
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(getQuoteText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy", err);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-4">
      <p className="text-[11px] text-slate-400 dark:text-slate-500 leading-relaxed">
        Copia la cotización detallada en formato limpio para enviarla por WhatsApp, Instagram, correo, o guardarla en tu bitácora de ventas.
      </p>

      {/* Quote Preview */}
      <div className="bg-white/60 dark:bg-[#15100E]/40 border border-[#EFE9DC]/60 dark:border-[#2A201E]/60 rounded-xl p-3.5 font-mono text-[10px] text-slate-600 dark:text-slate-400 max-h-40 overflow-y-auto whitespace-pre-line leading-relaxed scrollbar-thin">
        {getQuoteText()}
      </div>

      <div className="grid grid-cols-2 gap-3.5">
        <button
          type="button"
          onClick={handleCopy}
          className={`flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-bold transition-all border active:scale-[0.98] cursor-pointer ${
            copied
              ? "bg-emerald-600 border-emerald-600 text-white shadow-md shadow-emerald-600/10"
              : "bg-white dark:bg-[#1C1513] border-[#EFE9DC] dark:border-[#2A201E] text-slate-700 dark:text-slate-200 hover:bg-[#FAF7F2] dark:hover:bg-[#251A18]"
          }`}
        >
          {copied ? (
            <>
              <Check className="w-4 h-4" />
              <span>Copiado</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4 text-[#E07A5F]" />
              <span>Copiar al Portapapeles</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={handlePrint}
          className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-bold transition-all bg-[#E07A5F] hover:bg-[#D35400] text-white shadow-md shadow-orange-500/15 active:scale-[0.98] cursor-pointer"
        >
          <Printer className="w-4 h-4" />
          <span>Imprimir Ficha</span>
        </button>
      </div>
    </div>
  );
}
