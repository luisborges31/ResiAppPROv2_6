import { useState } from "react";
import { Ruler, Sparkles, Check, HelpCircle, RefreshCw } from "lucide-react";
import { calculateRectangularVolume, calculateCylindricalVolume } from "../utils/calculations";

interface MoldCalculatorProps {
  onApplyVolume: (volume: number) => void;
  currentVolume: number;
}

type ShapeType = "rect" | "circle" | "preset";

const PRESETS = [
  { name: "Llavero de Inicial Estándar", volume: 15, desc: "Aprox. 4 x 4 x 0.8 cm" },
  { name: "Posavasos Circular (Coaster)", volume: 55, desc: "Diámetro 9 cm, grosor 0.8 cm" },
  { name: "Marcapáginas (Bookmark)", volume: 18, desc: "Aprox. 14 x 3 x 0.4 cm" },
  { name: "Bandeja de Servicio Mediana", volume: 450, desc: "Aprox. 30 x 15 x 1 cm" },
  { name: "Mesa de Río Pequeña", volume: 1500, desc: "Área de madera y río aproximada" },
  { name: "Pirámide Decorativa Pequeña", volume: 42, desc: "Base 5x5 cm, altura 5 cm" }
];

export default function MoldCalculator({ onApplyVolume, currentVolume }: MoldCalculatorProps) {
  const [activeTab, setActiveTab] = useState<ShapeType>("rect");
  
  // Rectangular states
  const [length, setLength] = useState<number>(10);
  const [width, setWidth] = useState<number>(10);
  const [depthRect, setDepthRect] = useState<number>(1);

  // Circular states
  const [diameter, setDiameter] = useState<number>(9);
  const [depthCircle, setDepthCircle] = useState<number>(0.8);

  // Preset state
  const [selectedPreset, setSelectedPreset] = useState<number>(15);

  const calculatedVolume = () => {
    if (activeTab === "rect") {
      return Math.round(calculateRectangularVolume(length, width, depthRect));
    } else if (activeTab === "circle") {
      return Math.round(calculateCylindricalVolume(diameter, depthCircle));
    } else {
      return selectedPreset;
    }
  };

  const currentCalc = calculatedVolume();

  return (
    <div className="space-y-4">
      {/* Tabs */}
      <div className="grid grid-cols-3 gap-1 bg-slate-100 dark:bg-slate-950 p-1 rounded-xl">
        <button
          type="button"
          onClick={() => setActiveTab("rect")}
          className={`py-1.5 text-xs font-bold rounded-lg transition-all ${
            activeTab === "rect"
              ? "bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm"
              : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
          }`}
        >
          Rectángulo / Cubo
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("circle")}
          className={`py-1.5 text-xs font-bold rounded-lg transition-all ${
            activeTab === "circle"
              ? "bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm"
              : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
          }`}
        >
          Círculo / Cilindro
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("preset")}
          className={`py-1.5 text-xs font-bold rounded-lg transition-all ${
            activeTab === "preset"
              ? "bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm"
              : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
          }`}
        >
          Moldes Comunes
        </button>
      </div>

      {/* Inputs according to shape */}
      <div className="space-y-4">
        {activeTab === "rect" && (
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase mb-1">
                Largo (cm)
              </label>
              <input
                type="number"
                step="0.5"
                value={length || ""}
                onChange={(e) => setLength(Math.max(0, parseFloat(e.target.value) || 0))}
                className="w-full bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-purple-500/50"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase mb-1">
                Ancho (cm)
              </label>
              <input
                type="number"
                step="0.5"
                value={width || ""}
                onChange={(e) => setWidth(Math.max(0, parseFloat(e.target.value) || 0))}
                className="w-full bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-purple-500/50"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase mb-1">
                Grosor (cm)
              </label>
              <input
                type="number"
                step="0.1"
                value={depthRect || ""}
                onChange={(e) => setDepthRect(Math.max(0, parseFloat(e.target.value) || 0))}
                className="w-full bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-purple-500/50"
              />
            </div>
          </div>
        )}

        {activeTab === "circle" && (
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase mb-1">
                Diámetro (cm)
              </label>
              <input
                type="number"
                step="0.5"
                value={diameter || ""}
                onChange={(e) => setDiameter(Math.max(0, parseFloat(e.target.value) || 0))}
                className="w-full bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-purple-500/50"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase mb-1">
                Grosor/Profundidad (cm)
              </label>
              <input
                type="number"
                step="0.1"
                value={depthCircle || ""}
                onChange={(e) => setDepthCircle(Math.max(0, parseFloat(e.target.value) || 0))}
                className="w-full bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-purple-500/50"
              />
            </div>
          </div>
        )}

        {activeTab === "preset" && (
          <div className="grid grid-cols-1 gap-2 max-h-36 overflow-y-auto pr-1">
            {PRESETS.map((p) => (
              <button
                key={p.name}
                type="button"
                onClick={() => setSelectedPreset(p.volume)}
                className={`flex justify-between items-center p-2 rounded-xl text-left border text-xs transition-all ${
                  selectedPreset === p.volume
                    ? "bg-purple-50 dark:bg-purple-950/30 border-purple-300 dark:border-purple-800 text-purple-900 dark:text-purple-300 font-bold"
                    : "bg-slate-50 dark:bg-slate-950/40 border-slate-200 dark:border-slate-800/80 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                }`}
              >
                <div>
                  <span className="block font-semibold">{p.name}</span>
                  <span className="text-[10px] text-slate-400 dark:text-slate-500 font-normal">{p.desc}</span>
                </div>
                <span className="text-xs font-extrabold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-0.5">
                  {p.volume} ml
                </span>
              </button>
            ))}
          </div>
        )}

        {/* Calculation Summary Block */}
        <div className="bg-slate-50 dark:bg-slate-950/40 border border-slate-100 dark:border-slate-800/80 rounded-2xl p-3 flex items-center justify-between mt-2">
          <div>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Volumen Calculado</span>
            <div className="flex items-baseline gap-1">
              <span className="text-xl font-extrabold text-purple-600 dark:text-purple-400">{currentCalc}</span>
              <span className="text-xs font-bold text-slate-500">ml</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onApplyVolume(currentCalc)}
            disabled={currentCalc <= 0}
            className={`flex items-center gap-1 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              currentVolume === currentCalc
                ? "bg-emerald-500 text-white shadow-md shadow-emerald-500/15"
                : "bg-indigo-600 hover:bg-indigo-500 text-white shadow-md shadow-indigo-500/10 active:scale-95 disabled:opacity-50"
            }`}
          >
            {currentVolume === currentCalc ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Aplicado</span>
              </>
            ) : (
              <>
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Aplicar a Cotización</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
