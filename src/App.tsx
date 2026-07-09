import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Sparkles, 
  AlertCircle, 
  Calculator, 
  DollarSign, 
  Clock, 
  Layers, 
  ShieldAlert, 
  Bookmark,
  Award,
  Check,
  RotateCcw,
  BookOpen,
  Ruler,
  Beaker,
  ClipboardCheck,
  Share2,
  History,
  FileText,
  BarChart2,
  Archive
} from "lucide-react";

import Header from "./components/Header";
import MoldCalculator from "./components/MoldCalculator";
import ResinPresets from "./components/ResinPresets";
import CostChart from "./components/CostChart";
import SavedProjects from "./components/SavedProjects";
import ExportQuote from "./components/ExportQuote";
import CuringChecklist from "./components/CuringChecklist";
import CollapsiblePanel from "./components/CollapsiblePanel";
import resinBackground from "./assets/images/resin_background_1783515819366.jpg";

import { SavedProject, ResinPreset } from "./types";
import { calculateProjectCosts } from "./utils/calculations";
import { COMPLEXITY_FACTORS, DEFAULT_CURING_STEPS, CURRENCIES } from "./data/presets";

function PageCurrencySelector({ currency, setCurrency }: { currency: string; setCurrency: (curr: string) => void }) {
  return (
    <div className="flex justify-end items-center gap-2 mb-2 font-sans">
      <div className="flex items-center gap-2 bg-white/70 dark:bg-[#1C1513]/70 border border-[#EFE9DC] dark:border-[#2A201E]/80 rounded-2xl px-3 py-1.5 shadow-sm backdrop-blur-sm">
        <DollarSign className="w-4 h-4 text-[#E07A5F]" />
        <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">Moneda:</span>
        <select
          value={currency}
          onChange={(e) => setCurrency(e.target.value)}
          className="bg-transparent border-none p-0 pr-1 text-xs font-bold text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-0 cursor-pointer outline-none"
        >
          {CURRENCIES.map((curr) => (
            <option key={curr.symbol} value={curr.symbol} className="bg-white dark:bg-[#1C1513] text-slate-800 dark:text-slate-250">
              {curr.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}


export default function App() {
  // Theme & Settings
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem("resin_price_dark_mode");
    return saved ? JSON.parse(saved) : false;
  });

  const [currency, setCurrency] = useState<string>("$");
  const [showHelp, setShowHelp] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<string>("price");

  // Sync dark mode class
  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("resin_price_dark_mode", JSON.stringify(darkMode));
  }, [darkMode]);

  // Main Form Inputs
  const [projectName, setProjectName] = useState<string>("Llavero de Inicial Personalizado");
  const [resinVolume, setResinVolume] = useState<number>(45);
  const [resinPricePerKg, setResinPricePerKg] = useState<number>(32);
  const [resinDensity, setResinDensity] = useState<number>(1.1);

  // Accessories & materials
  const [hardwareCost, setHardwareCost] = useState<number>(1.50);
  const [inclusionsCost, setInclusionsCost] = useState<number>(0.80);
  const [packagingCost, setPackagingCost] = useState<number>(1.20);

  // Effort & Rates
  const [workHours, setWorkHours] = useState<number>(2.5);
  const [hourlyRate, setHourlyRate] = useState<number>(12.00);

  // Operational Params
  const [consumablesPercent, setConsumablesPercent] = useState<number>(8);
  const [electricityCost, setElectricityCost] = useState<number>(0.50);
  const [defectRate, setDefectRate] = useState<number>(5);
  const [complexityFactor, setComplexityFactor] = useState<number>(1.15);

  // Custom checklist state & notes
  const [checklistState, setChecklistState] = useState<Record<string, boolean>>({});
  const [projectNotes, setProjectNotes] = useState<string>("");

  // Collapsible panels state
  const [openPanels, setOpenPanels] = useState<Record<string, boolean>>({
    moldCalc: true,
    resinPresets: true,
    materials: true,
    labor: true,
    hiddenCosts: false,
    notes: false,
    chart: true,
    checklist: false,
    export: false,
    savedProjects: false,
  });

  const togglePanel = (panelId: string) => {
    setOpenPanels(prev => ({ ...prev, [panelId]: !prev[panelId] }));
  };

  const handleToggleAll = (open: boolean) => {
    setOpenPanels({
      moldCalc: open,
      resinPresets: open,
      materials: open,
      labor: open,
      hiddenCosts: open,
      notes: open,
      chart: open,
      checklist: open,
      export: open,
      savedProjects: open,
    });
  };

  // Saved Projects History (LocalStorage)
  const [history, setHistory] = useState<SavedProject[]>(() => {
    const saved = localStorage.getItem("resin_price_history");
    return saved ? JSON.parse(saved) : [
      {
        id: "demo-1",
        projectName: "Llavero de Inicial Personalizado",
        date: "2026-07-08",
        currency: "$",
        resinVolume: 45,
        resinPricePerKg: 32,
        resinDensity: 1.1,
        hardwareCost: 1.5,
        inclusionsCost: 0.8,
        packagingCost: 1.2,
        workHours: 2.5,
        hourlyRate: 12.0,
        consumablesPercent: 8,
        electricityCost: 0.5,
        defectRate: 5,
        complexityFactor: 1.15,
        finalRealCost: 35.85,
        wholesalePrice: 53.78,
        retailPrice: 71.70,
        premiumPrice: 107.55,
        notes: "Llavero transparente con pan de oro y flor de cerezo preservada.",
        checklistState: { "step-1": true, "step-2": true, "step-3": true }
      },
      {
        id: "demo-2",
        projectName: "Bandeja Geoda de Lujo con Pan de Oro",
        date: "2026-07-05",
        currency: "$",
        resinVolume: 350,
        resinPricePerKg: 38,
        resinDensity: 1.08,
        hardwareCost: 15.0,
        inclusionsCost: 8.5,
        packagingCost: 4.5,
        workHours: 6.0,
        hourlyRate: 15.0,
        consumablesPercent: 10,
        electricityCost: 1.5,
        defectRate: 8,
        complexityFactor: 1.3,
        finalRealCost: 112.40,
        wholesalePrice: 168.60,
        retailPrice: 224.80,
        premiumPrice: 337.20,
        notes: "Bandeja decorativa de mesa imitación cristal de amatista.",
        checklistState: { "step-1": true, "step-2": true, "step-3": true, "step-4": true }
      }
    ];
  });

  // Sync history
  useEffect(() => {
    localStorage.setItem("resin_price_history", JSON.stringify(history));
  }, [history]);

  // Handle Resin Preset Selection
  const handleSelectPreset = (preset: ResinPreset) => {
    setResinPricePerKg(preset.pricePerKg);
    setResinDensity(preset.density);
  };

  // Perform Calculations
  const calculations = useMemo(() => {
    return calculateProjectCosts({
      resinVolume,
      resinPricePerKg,
      resinDensity,
      hardwareCost,
      inclusionsCost,
      packagingCost,
      workHours,
      hourlyRate,
      consumablesPercent,
      electricityCost,
      defectRate,
      complexityFactor
    });
  }, [
    resinVolume,
    resinPricePerKg,
    resinDensity,
    hardwareCost,
    inclusionsCost,
    packagingCost,
    workHours,
    hourlyRate,
    consumablesPercent,
    electricityCost,
    defectRate,
    complexityFactor
  ]);

  // Save Project Action
  const handleSaveProject = () => {
    if (!projectName.trim()) return;

    const newProject: SavedProject = {
      id: Date.now().toString(),
      projectName: projectName.trim(),
      date: new Date().toISOString().split("T")[0],
      currency,
      resinVolume,
      resinPricePerKg,
      resinDensity,
      hardwareCost,
      inclusionsCost,
      packagingCost,
      workHours,
      hourlyRate,
      consumablesPercent,
      electricityCost,
      defectRate,
      complexityFactor,
      finalRealCost: calculations.finalRealCost,
      wholesalePrice: calculations.wholesalePrice,
      retailPrice: calculations.retailPrice,
      premiumPrice: calculations.premiumPrice,
      notes: projectNotes.trim(),
      checklistState
    };

    setHistory([newProject, ...history]);
  };

  // Delete Project Action
  const handleDeleteProject = (id: string) => {
    setHistory(history.filter((item) => item.id !== id));
  };

  // Load Saved Project fully to Inputs State
  const handleLoadProject = (project: SavedProject) => {
    setProjectName(project.projectName);
    setCurrency(project.currency || "$");
    setResinVolume(project.resinVolume);
    setResinPricePerKg(project.resinPricePerKg);
    setResinDensity(project.resinDensity);
    setHardwareCost(project.hardwareCost);
    setInclusionsCost(project.inclusionsCost);
    setPackagingCost(project.packagingCost);
    setWorkHours(project.workHours);
    setHourlyRate(project.hourlyRate);
    setConsumablesPercent(project.consumablesPercent);
    setElectricityCost(project.electricityCost);
    setDefectRate(project.defectRate);
    setComplexityFactor(project.complexityFactor);
    setProjectNotes(project.notes || "");
    setChecklistState(project.checklistState || {});

    // Scroll to top of forms smoothly
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Reset all states
  const handleResetInputs = () => {
    setProjectName("Nueva Creación de Resina");
    setResinVolume(50);
    setResinPricePerKg(32);
    setResinDensity(1.1);
    setHardwareCost(1.50);
    setInclusionsCost(1.00);
    setPackagingCost(1.00);
    setWorkHours(2);
    setHourlyRate(10);
    setConsumablesPercent(8);
    setElectricityCost(0.50);
    setDefectRate(5);
    setComplexityFactor(1.15);
    setProjectNotes("");
    setChecklistState({});
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-slate-800 dark:bg-[#120D0C] dark:text-[#FDFBF7] transition-colors duration-500 relative pb-12 font-sans">
      
      {/* Immersive Resin-Themed Background Image with Smooth Sunset Gradients & Blur overlay */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {/* Full-bleed background image */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-[0.04] dark:opacity-[0.07] mix-blend-luminosity dark:mix-blend-overlay transition-opacity duration-500"
          style={{ backgroundImage: `url(${resinBackground})` }}
        />
        {/* Warm sunset color overlays */}
        <div className="absolute top-10 -left-20 w-96 h-96 rounded-full bg-gradient-to-tr from-[#FF5733]/15 to-[#FFC300]/15 blur-[90px]" />
        <div className="absolute bottom-20 -right-20 w-[450px] h-[450px] rounded-full bg-gradient-to-br from-[#E07A5F]/15 to-[#900C3F]/15 blur-[90px]" />
        <div className="absolute top-[35%] left-[25%] w-80 h-80 rounded-full bg-gradient-to-r from-[#FFC300]/10 to-[#E07A5F]/10 blur-[90px]" />
      </div>

      {/* BRAND STICKY NAVIGATION HEADER */}
      <Header 
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">

        {/* DETAILED USER HELP MANUAL */}
        {showHelp && (
          <section className="mb-8 p-6 bg-[#FFFDF9]/90 dark:bg-[#1A1311]/90 border border-[#EFE9DC] dark:border-[#2A201E]/70 rounded-3xl shadow-inner animate-fade-in backdrop-blur-md">
            <h3 className="text-sm font-serif font-bold text-[#D35400] dark:text-[#E29578] mb-3 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#E07A5F]" />
              <span>Manual de Viabilidad Financiera para Resina Epóxica</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
              <div>
                <h4 className="font-bold text-slate-800 dark:text-slate-200 mb-1">1. Densidad Técnica Corregida</h4>
                <p>
                  No todos los líquidos pesan igual. La resina epóxica estándar tiene una densidad de 1.1 g/cm³. Nuestro sistema automáticamente traduce tus mililitros (ml) en gramos exactos para que tus mermas se calculen con base en el peso que compraste por kilo.
                </p>
              </div>
              <div>
                <h4 className="font-bold text-slate-800 dark:text-slate-200 mb-1">2. Tarifa Horaria del Creador</h4>
                <p>
                  ¡Tu tiempo vale! Muchos artesanos cometen el error de no pagarse a sí mismos. Tu mano de obra incluye el diseño, la mezcla, el vertido lento, el pulido minucioso y el empaque. Establece una tarifa por hora justa.
                </p>
              </div>
              <div>
                <h4 className="font-bold text-slate-800 dark:text-slate-200 mb-1">3. Margen de Venta de Autor</h4>
                <p>
                  El precio de coste final debe absorber las mermas (piezas con burbujas no deseadas). A partir de ahí, sugerimos un precio de Venta Minorista que duplica el costo para asegurar que tu negocio prospere y cubra marketing.
                </p>
              </div>
            </div>
          </section>
        )}

        {/* WORKSPACE CONTENT AREA WITH TABS */}
        <AnimatePresence mode="wait">
          {activeTab === "calc" && (
            <motion.div
              key="calc"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="space-y-6"
            >
              <PageCurrencySelector currency={currency} setCurrency={setCurrency} />
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Left column: Mold Calculations */}
                <div className="lg:col-span-7">
                  <div className="bg-white/80 dark:bg-[#1A1311]/90 border border-[#EFE9DC] dark:border-[#2A201E]/80 rounded-3xl p-6 shadow-sm backdrop-blur-md">
                    <div className="mb-4">
                      <h3 className="text-base font-serif font-bold text-[#D35400] dark:text-[#E29578] flex items-center gap-2">
                        <Ruler className="w-5 h-5 text-[#E07A5F]" />
                        <span>Calculadora de Volumen de Molde de Precisión</span>
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                        Determina de forma matemática la resina líquida exacta en mililitros (ml) que requiere tu pieza.
                      </p>
                    </div>
                    <MoldCalculator 
                      onApplyVolume={(vol) => setResinVolume(vol)}
                      currentVolume={resinVolume}
                    />
                  </div>
                </div>

                {/* Right column: Explanations and visual card */}
                <div className="lg:col-span-5">
                  <div className="bg-gradient-to-br from-[#E07A5F] to-[#B83E1F] text-white rounded-3xl p-6 shadow-xl relative overflow-hidden flex flex-col justify-between min-h-[320px] border border-[#FF5733]/10">
                    {/* Glow effect */}
                    <div className="absolute -right-16 -top-16 w-40 h-40 rounded-full bg-white/10 blur-2xl pointer-events-none" />
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-orange-100 block font-sans">
                        Volumen Sincronizado
                      </span>
                      <div className="text-5xl font-serif font-bold mt-2 flex items-baseline gap-1">
                        {resinVolume} <span className="text-lg font-sans font-medium text-orange-200">ml</span>
                      </div>
                      <p className="text-xs text-orange-50/90 mt-4 leading-relaxed font-sans">
                        Este volumen calculado se sincroniza en tiempo real con tu cotizador en la pestaña <strong>Precios</strong>. Traduce el volumen en peso exacto (gramos) utilizando la densidad técnica de tu tipo de resina.
                      </p>
                    </div>

                    <div className="mt-6 p-4 bg-white/10 rounded-2xl border border-white/10 font-sans">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-orange-100 mb-2">Relación de Conversión Rápida</h4>
                      <div className="text-[11px] space-y-1.5">
                        <div className="flex justify-between">
                          <span className="opacity-80">Volumen en ml:</span>
                          <span className="font-bold">{resinVolume} ml</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="opacity-80">Peso Estimado (g):</span>
                          <span className="font-bold">{(resinVolume * resinDensity).toFixed(1)} g</span>
                        </div>
                        <div className="flex justify-between border-t border-white/10 pt-1.5 mt-1.5 text-xs font-semibold">
                          <span>Costo de Resina Epoxi:</span>
                          <span>{currency}{calculations.resinCost.toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Distinctive Sunset Footer Band */}
              <div className="w-full h-2.5 rounded-full bg-gradient-to-r from-[#FFC300] via-[#FF5733] via-[#C70039] to-[#900C3F] shadow-md mt-12" />
            </motion.div>
          )}

          {activeTab === "price" && (
            <motion.div
              key="price"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="space-y-6"
            >
              <PageCurrencySelector currency={currency} setCurrency={setCurrency} />
              {/* Identificador del Proyecto */}
              <div className="bg-white/80 dark:bg-[#1A1311]/90 border border-[#EFE9DC] dark:border-[#2A201E]/80 rounded-2xl p-5 shadow-sm flex flex-col sm:flex-row items-center gap-4 justify-between backdrop-blur-md">
                <div className="w-full">
                  <label className="block text-[10px] font-bold text-[#E07A5F] dark:text-[#E29578] uppercase tracking-wider mb-1.5">
                    Identificador del Proyecto / Catálogo de Autor
                  </label>
                  <input
                    type="text"
                    value={projectName}
                    onChange={(e) => setProjectName(e.target.value)}
                    placeholder="Ej. Mesa de Río, Llavero con Flores..."
                    className="w-full text-base font-serif font-bold bg-[#FAF7F2]/50 dark:bg-[#120D0C]/60 border border-[#EFE9DC] dark:border-[#2A201E] rounded-xl px-4 py-2.5 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#E07A5F]/40"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-2 sm:self-end mt-2 sm:mt-0 font-sans shrink-0">
                  <button
                    type="button"
                    onClick={() => handleToggleAll(true)}
                    className="text-[10px] font-bold text-[#D35400] dark:text-[#E29578] hover:text-white hover:bg-[#E07A5F] bg-[#FAF0E6] dark:bg-[#2A1E1C] px-2.5 py-1.5 rounded-xl transition-all hover:scale-[1.02] cursor-pointer"
                  >
                    Expandir Secciones
                  </button>
                  <button
                    type="button"
                    onClick={() => handleToggleAll(false)}
                    className="text-[10px] font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800 bg-slate-100 dark:bg-slate-800/60 px-2.5 py-1.5 rounded-xl transition-all hover:scale-[1.02] cursor-pointer"
                  >
                    Colapsar Secciones
                  </button>
                  <button
                    type="button"
                    onClick={handleResetInputs}
                    className="shrink-0 flex items-center gap-1 text-xs font-bold text-slate-400 dark:text-slate-500 hover:text-[#E07A5F] hover:bg-[#FAF0E6] p-2.5 rounded-xl transition-all cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Reiniciar</span>
                  </button>
                </div>
              </div>

              {/* Main Workspace grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 font-sans">
                
                {/* Column Left (Inputs) */}
                <div className="lg:col-span-7 space-y-6">
                  {/* Costos directos de materiales */}
                  <CollapsiblePanel
                    id="materials"
                    isOpen={openPanels.materials}
                    onToggle={() => togglePanel("materials")}
                    title="1. Costos Directos de Materiales"
                    icon={<Calculator className="w-4 h-4 text-[#E07A5F]" />}
                    badgeText={`${currency}${calculations.totalMaterialsCost.toFixed(2)}`}
                  >
                    <div className="space-y-5 font-sans">
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-1.5">
                            Volumen de Resina (ml)
                          </label>
                          <div className="relative">
                            <input
                              type="number"
                              value={resinVolume || ""}
                              onChange={(e) => setResinVolume(Math.max(0, parseFloat(e.target.value) || 0))}
                              className="w-full text-xs bg-[#FAF7F2]/50 dark:bg-[#120D0C]/60 border border-[#EFE9DC] dark:border-[#2A201E] rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#E07A5F]/40 text-slate-800 dark:text-white"
                            />
                            <span className="absolute right-3 top-2.5 text-[10px] font-bold text-slate-400">ml</span>
                          </div>
                          <span className="text-[10px] text-slate-400 dark:text-slate-500 mt-1 block">
                            Peso real: {calculations.resinWeightGrams.toFixed(1)}g
                          </span>
                        </div>

                        <div>
                          <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-1.5">
                            Precio Resina ({currency}/Kg)
                          </label>
                          <div className="relative">
                            <span className="absolute left-3 top-2.5 text-[10px] font-bold text-slate-400">{currency}</span>
                            <input
                              type="number"
                              value={resinPricePerKg || ""}
                              onChange={(e) => setResinPricePerKg(Math.max(0, parseFloat(e.target.value) || 0))}
                              className="w-full text-xs bg-[#FAF7F2]/50 dark:bg-[#120D0C]/60 border border-[#EFE9DC] dark:border-[#2A201E] rounded-xl pl-6 pr-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#E07A5F]/40 text-slate-800 dark:text-white"
                            />
                          </div>
                          <span className="text-[10px] text-slate-400 dark:text-slate-500 mt-1 block">
                            Costo usado: {currency}{calculations.resinCost.toFixed(2)}
                          </span>
                        </div>

                        <div>
                          <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-1.5">
                            Densidad Técnica (g/cm³)
                          </label>
                          <input
                            type="number"
                            step="0.05"
                            value={resinDensity || ""}
                            onChange={(e) => setResinDensity(Math.max(0.1, parseFloat(e.target.value) || 0))}
                            className="w-full text-xs bg-[#FAF7F2]/50 dark:bg-[#120D0C]/60 border border-[#EFE9DC] dark:border-[#2A201E] rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#E07A5F]/40 text-slate-800 dark:text-white"
                          />
                          <span className="text-[10px] text-slate-400 dark:text-slate-500 mt-1 block">
                            Por defecto: 1.10
                          </span>
                        </div>
                      </div>

                      {/* Accessories and decoration rows */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-[#EFE9DC]/60 dark:border-[#2A201E]/60 pt-4">
                        <div>
                          <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-1.5">
                            Herrajes y Argollas ({currency})
                          </label>
                          <div className="relative">
                            <span className="absolute left-3 top-2.5 text-[10px] font-bold text-slate-400">{currency}</span>
                            <input
                              type="number"
                              step="0.1"
                              value={hardwareCost || ""}
                              onChange={(e) => setHardwareCost(Math.max(0, parseFloat(e.target.value) || 0))}
                              className="w-full text-xs bg-[#FAF7F2]/50 dark:bg-[#120D0C]/60 border border-[#EFE9DC] dark:border-[#2A201E] rounded-xl pl-6 pr-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#E07A5F]/40 text-slate-800 dark:text-white"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-1.5">
                            Glitter, Flores / Deco ({currency})
                          </label>
                          <div className="relative">
                            <span className="absolute left-3 top-2.5 text-[10px] font-bold text-slate-400">{currency}</span>
                            <input
                              type="number"
                              step="0.1"
                              value={inclusionsCost || ""}
                              onChange={(e) => setInclusionsCost(Math.max(0, parseFloat(e.target.value) || 0))}
                              className="w-full text-xs bg-[#FAF7F2]/50 dark:bg-[#120D0C]/60 border border-[#EFE9DC] dark:border-[#2A201E] rounded-xl pl-6 pr-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#E07A5F]/40 text-slate-800 dark:text-white"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-1.5">
                            Caja y Presentación ({currency})
                          </label>
                          <div className="relative">
                            <span className="absolute left-3 top-2.5 text-[10px] font-bold text-slate-400">{currency}</span>
                            <input
                              type="number"
                              step="0.1"
                              value={packagingCost || ""}
                              onChange={(e) => setPackagingCost(Math.max(0, parseFloat(e.target.value) || 0))}
                              className="w-full text-xs bg-[#FAF7F2]/50 dark:bg-[#120D0C]/60 border border-[#EFE9DC] dark:border-[#2A201E] rounded-xl pl-6 pr-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#E07A5F]/40 text-slate-800 dark:text-white"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </CollapsiblePanel>

                  {/* Tiempo de mano de obra */}
                  <CollapsiblePanel
                    id="labor"
                    isOpen={openPanels.labor}
                    onToggle={() => togglePanel("labor")}
                    title="2. Tiempo de Mano de Obra Artística"
                    icon={<Clock className="w-4 h-4 text-amber-500" />}
                    badgeText={`${workHours} hrs @ ${currency}${hourlyRate}/hr`}
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-sans">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-1.5">
                          Tiempo de Trabajo Activo (Horas)
                        </label>
                        <div className="relative">
                          <input
                            type="number"
                            step="0.25"
                            value={workHours || ""}
                            onChange={(e) => setWorkHours(Math.max(0, parseFloat(e.target.value) || 0))}
                            className="w-full text-xs bg-[#FAF7F2]/50 dark:bg-[#120D0C]/60 border border-[#EFE9DC] dark:border-[#2A201E] rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#E07A5F]/40 text-slate-800 dark:text-white"
                          />
                          <span className="absolute right-3 top-2.5 text-[10px] font-bold text-slate-400">hrs</span>
                        </div>
                        <span className="text-[10px] text-slate-400 dark:text-slate-500 mt-1 block">
                          Mezclar, verter, lijar, pulir y ensamblar.
                        </span>
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-1.5">
                          Tarifa por Hora Deseada ({currency}/hr)
                        </label>
                        <div className="relative">
                          <span className="absolute left-3 top-2.5 text-[10px] font-bold text-slate-400">{currency}</span>
                          <input
                            type="number"
                            value={hourlyRate || ""}
                            onChange={(e) => setHourlyRate(Math.max(0, parseFloat(e.target.value) || 0))}
                            className="w-full text-xs bg-[#FAF7F2]/50 dark:bg-[#120D0C]/60 border border-[#EFE9DC] dark:border-[#2A201E] rounded-xl pl-6 pr-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#E07A5F]/40 text-slate-800 dark:text-white"
                          />
                        </div>
                        <span className="text-[10px] text-slate-400 dark:text-slate-500 mt-1 block">
                          Mano de obra total: {currency}{(workHours * hourlyRate).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </CollapsiblePanel>

                  {/* Consumibles y mermas */}
                  <CollapsiblePanel
                    id="hiddenCosts"
                    isOpen={openPanels.hiddenCosts}
                    onToggle={() => togglePanel("hiddenCosts")}
                    title="3. Consumibles Ocultos y Mermas"
                    icon={<Layers className="w-4 h-4 text-red-400" />}
                    badgeText={`Merma: ${defectRate}% • Técnica: x${complexityFactor}`}
                  >
                    <div className="space-y-5 font-sans">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-1.5">
                            Porcentaje de Consumibles (%)
                          </label>
                          <div className="relative">
                            <input
                              type="number"
                              value={consumablesPercent || ""}
                              onChange={(e) => setConsumablesPercent(Math.max(0, parseInt(e.target.value) || 0))}
                              className="w-full text-xs bg-[#FAF7F2]/50 dark:bg-[#120D0C]/60 border border-[#EFE9DC] dark:border-[#2A201E] rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#E07A5F]/40 text-slate-800 dark:text-white"
                            />
                            <span className="absolute right-3 top-2.5 text-[10px] font-bold text-slate-400">%</span>
                          </div>
                          <span className="text-[10px] text-slate-400 dark:text-slate-500 mt-1 block">
                            Vasos de mezcla, guantes, paletas, lijas gastadas.
                          </span>
                        </div>

                        <div>
                          <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-1.5">
                            Energía y Maquinaria fija ({currency})
                          </label>
                          <div className="relative">
                            <span className="absolute left-3 top-2.5 text-[10px] font-bold text-slate-400">{currency}</span>
                            <input
                              type="number"
                              step="0.05"
                              value={electricityCost || ""}
                              onChange={(e) => setElectricityCost(Math.max(0, parseFloat(e.target.value) || 0))}
                              className="w-full text-xs bg-[#FAF7F2]/50 dark:bg-[#120D0C]/60 border border-[#EFE9DC] dark:border-[#2A201E] rounded-xl pl-6 pr-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#E07A5F]/40 text-slate-800 dark:text-white"
                            />
                          </div>
                          <span className="text-[10px] text-slate-400 dark:text-slate-500 mt-1 block">
                            Uso de soplete, lámparas, pulidoras.
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-[#EFE9DC]/60 dark:border-[#2A201E]/60 pt-4">
                        <div>
                          <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-1.5">
                            Tasa de Merma / Errores (%)
                          </label>
                          <div className="relative">
                            <input
                              type="number"
                              value={defectRate || ""}
                              onChange={(e) => setDefectRate(Math.max(0, parseInt(e.target.value) || 0))}
                              className="w-full text-xs bg-[#FAF7F2]/50 dark:bg-[#120D0C]/60 border border-[#EFE9DC] dark:border-[#2A201E] rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#E07A5F]/40 text-slate-800 dark:text-white"
                            />
                            <span className="absolute right-3 top-2.5 text-[10px] font-bold text-slate-400">%</span>
                          </div>
                          <span className="text-[10px] text-slate-400 dark:text-slate-500 mt-1 block">
                            Muestras con burbujas insalvables u opacidad.
                          </span>
                        </div>

                        <div>
                          <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-1.5">
                            Dificultad de la Técnica
                          </label>
                          <select
                            value={complexityFactor}
                            onChange={(e) => setComplexityFactor(parseFloat(e.target.value))}
                            className="w-full text-xs bg-[#FAF7F2]/50 dark:bg-[#120D0C]/60 border border-[#EFE9DC] dark:border-[#2A201E] rounded-xl px-3 py-2.5 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#E07A5F]/40 cursor-pointer"
                          >
                            {COMPLEXITY_FACTORS.map((cf) => (
                              <option key={cf.value} value={cf.value}>
                                {cf.label}
                              </option>
                            ))}
                          </select>
                          <span className="text-[10px] text-slate-400 dark:text-slate-500 mt-1 block">
                            Factor por complejidad técnica.
                          </span>
                        </div>
                      </div>
                    </div>
                  </CollapsiblePanel>

                  {/* Anotaciones */}
                  <CollapsiblePanel
                    id="notes"
                    isOpen={openPanels.notes}
                    onToggle={() => togglePanel("notes")}
                    title="Anotaciones de Receta / Diseño"
                    icon={<FileText className="w-4 h-4 text-purple-400" />}
                    badgeText={projectNotes.trim() ? "Con notas" : "Sin notas"}
                  >
                    <textarea
                      value={projectNotes}
                      onChange={(e) => setProjectNotes(e.target.value)}
                      placeholder="Escribe aquí marcas, proporciones, micas usadas..."
                      rows={3}
                      className="w-full text-xs bg-white dark:bg-[#1C1513] border border-[#EFE9DC] dark:border-[#2A201E] rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#E07A5F]/40 text-slate-800 dark:text-white"
                    />
                  </CollapsiblePanel>
                </div>

                {/* Column Right (Results & Graph) */}
                <div className="lg:col-span-5 space-y-6 font-sans">
                  {/* Target Estimation Card */}
                  <div className="bg-gradient-to-br from-[#1E1412] via-[#2A1D1A] to-[#120D0C] text-white rounded-3xl p-6 shadow-xl relative overflow-hidden border border-[#3D2622]/40 dark:border-white/5">
                    {/* Glow element */}
                    <div className="absolute -right-16 -top-16 w-40 h-40 rounded-full bg-[#E07A5F]/15 blur-2xl pointer-events-none" />

                    <div className="mb-4">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-[#E29578] font-sans">
                        Costo de Producción Real
                      </span>
                      
                      <div className="text-4xl font-serif font-bold flex items-baseline gap-1 mt-1 text-white">
                        <span className="text-xl text-[#E29578]">{currency}</span>
                        <span className="tracking-tight">{calculations.finalRealCost.toFixed(2)}</span>
                      </div>
                      
                      <p className="text-[11px] text-orange-100/70 mt-2 leading-relaxed font-sans">
                        Costo mínimo de taller amortizado. Cobrar menos de esta cifra implica trabajar a pérdida neta.
                      </p>
                    </div>

                    <div className="space-y-2.5 border-t border-[#3D2622]/80 pt-4 mb-6 text-xs font-sans">
                      <div className="flex justify-between items-center">
                        <span className="text-orange-200/80">Materiales y Desgaste:</span>
                        <span className="font-bold text-white">
                          {currency}{calculations.totalMaterialsCost.toFixed(2)}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-orange-200/80">Mano de Obra ({workHours} hrs):</span>
                        <span className="font-bold text-white">
                          {currency}{calculations.laborCost.toFixed(2)}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-orange-200/80">Fijos y Energía:</span>
                        <span className="font-bold text-white">
                          {currency}{electricityCost.toFixed(2)}
                        </span>
                      </div>
                      <div className="flex justify-between items-center border-t border-[#3D2622]/40 pt-1 text-[#E29578] font-bold">
                        <span>Complejidad de la técnica:</span>
                        <span>x{complexityFactor}</span>
                      </div>
                    </div>

                    {/* Scenario PVP recommendations */}
                    <div className="space-y-3 font-sans">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-[#E29578]">
                        Escenarios Recomendados (PVP)
                      </h4>

                      {/* Wholesale */}
                      <div className="bg-[#1C1513]/60 border border-[#3D2622]/50 rounded-2xl p-3.5 flex items-center justify-between transition-all hover:scale-[1.01]">
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                            <span className="text-[11px] font-bold uppercase text-amber-400">Precio Mayorista</span>
                          </div>
                          <span className="text-[9px] text-orange-200/60 block mt-0.5">Venta a distribuidores (ROI +50%)</span>
                        </div>
                        <div className="text-right">
                          <span className="text-lg font-bold text-white">
                            {currency}{calculations.wholesalePrice.toFixed(2)}
                          </span>
                        </div>
                      </div>

                      {/* Standard Retail */}
                      <div className="bg-[#2D1B17]/80 border border-[#E07A5F]/40 rounded-2xl p-4 flex items-center justify-between transition-all hover:scale-[1.01] shadow-lg ring-2 ring-[#E07A5F]/30">
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="w-2.5 h-2.5 rounded-full bg-orange-500 animate-pulse" />
                            <span className="text-[11px] font-extrabold uppercase text-[#E29578]">Venta Minorista Sugerida</span>
                          </div>
                          <span className="text-[9px] text-orange-200 block mt-0.5">Margen de Éxito Comercial (ROI +100%)</span>
                        </div>
                        <div className="text-right">
                          <span className="text-xl font-black text-[#E29578]">
                            {currency}{calculations.retailPrice.toFixed(2)}
                          </span>
                        </div>
                      </div>

                      {/* Premium Gallery */}
                      <div className="bg-[#1C1513]/60 border border-[#3D2622]/50 rounded-2xl p-3.5 flex items-center justify-between transition-all hover:scale-[1.01]">
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                            <span className="text-[11px] font-bold uppercase text-rose-400">Precio Obra de Autor</span>
                          </div>
                          <span className="text-[9px] text-orange-200/60 block mt-0.5">Lujo o galería exclusiva (ROI +200%)</span>
                        </div>
                        <div className="text-right">
                          <span className="text-lg font-bold text-rose-400">
                            {currency}{calculations.premiumPrice.toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Save action button */}
                    <button
                      type="button"
                      onClick={handleSaveProject}
                      disabled={!projectName.trim()}
                      className="w-full mt-5 bg-gradient-to-r from-[#E07A5F] to-[#D35400] hover:from-[#E29578] hover:to-[#E07A5F] text-white font-bold text-xs py-3 px-4 rounded-xl shadow-lg shadow-orange-950/50 transition-all active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer animate-pulse"
                    >
                      <Bookmark className="w-4 h-4" />
                      <span>Guardar Cotización en Bitácora</span>
                    </button>
                  </div>

                  {/* Alerts */}
                  {(calculations.isHourlyRateLow || calculations.highMaterialsRisk) && (
                    <div className="bg-amber-500/10 border border-[#FAF0E6]/20 rounded-2xl p-4.5 space-y-3 font-sans">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-orange-600 dark:text-orange-400 flex items-center gap-1.5">
                        <ShieldAlert className="w-4 h-4" />
                        <span>Diagnóstico de Salud Financiera</span>
                      </h4>
                      <div className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed space-y-2">
                        {calculations.isHourlyRateLow && (
                          <p>
                            ⚠️ <strong>Tarifa baja:</strong> Tu mano de obra ({currency}{hourlyRate}/hr) está por debajo de los estándares recomendados para artesanos. Sugerimos subir tu tarifa para valorar tu destreza.
                          </p>
                        )}
                        {calculations.highMaterialsRisk && (
                          <p>
                            ⚠️ <strong>Alto costo de insumos:</strong> Los materiales absorben más del 40% del precio de venta sugerido. Intenta negociar resina en gran volumen para reducir costos.
                          </p>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Dynamic cost chart wrapper */}
                  <CostChart calculations={calculations} currency={currency} />
                </div>
              </div>

              {/* Export section */}
              <div className="bg-white/80 dark:bg-[#1A1311]/90 border border-[#EFE9DC] dark:border-[#2A201E]/80 rounded-3xl p-6 shadow-sm backdrop-blur-md">
                <h3 className="text-base font-serif font-bold text-[#D35400] dark:text-[#E29578] mb-3 flex items-center gap-2">
                  <Share2 className="w-5 h-5 text-[#E07A5F]" />
                  <span>Exportar Ficha Técnica y Cotización</span>
                </h3>
                <ExportQuote 
                  projectName={projectName}
                  calculations={calculations}
                  currency={currency}
                  inputs={{
                    resinVolume,
                    resinPricePerKg,
                    workHours,
                    hourlyRate
                  }}
                />
              </div>

              {/* Manual Guide Toggle inside the initial page */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-12 p-6 bg-white/40 dark:bg-[#1A1311]/40 border border-[#EFE9DC]/60 dark:border-[#2A201E]/40 rounded-3xl backdrop-blur-sm">
                <div className="text-left">
                  <h4 className="text-sm font-serif font-bold text-slate-800 dark:text-slate-200">¿Necesitas ayuda con la viabilidad financiera?</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Nuestra guía técnica detalla la densidad corregida, tarifas de mano de obra y márgenes de ganancia.</p>
                </div>
                <button
                  onClick={() => setShowHelp(!showHelp)}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold border shadow-sm transition-all active:scale-[0.98] cursor-pointer whitespace-nowrap ${
                    showHelp
                      ? "bg-[#E07A5F] border-[#E07A5F] text-white shadow-md shadow-[#E07A5F]/20"
                      : "bg-white dark:bg-[#1C1513] border-[#EFE9DC] dark:border-[#2A201E] text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                  }`}
                >
                  <BookOpen className="w-4 h-4 text-[#E07A5F] group-hover:text-white" />
                  <span>{showHelp ? "Ocultar Manual" : "Mostrar Manual"}</span>
                </button>
              </div>

              {/* Distinctive Sunset Footer Band */}
              <div className="w-full h-2.5 rounded-full bg-gradient-to-r from-[#FFC300] via-[#FF5733] via-[#C70039] to-[#900C3F] shadow-md mt-12" />
            </motion.div>
          )}

          {activeTab === "inventory" && (
            <motion.div
              key="inventory"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="space-y-6"
            >
              <PageCurrencySelector currency={currency} setCurrency={setCurrency} />
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 font-sans">
                {/* Left side: Presets */}
                <div className="lg:col-span-6">
                  <div className="bg-white/80 dark:bg-[#1A1311]/90 border border-[#EFE9DC] dark:border-[#2A201E]/80 rounded-3xl p-6 shadow-sm backdrop-blur-md">
                    <h3 className="text-base font-serif font-bold text-[#D35400] dark:text-[#E29578] mb-3 flex items-center gap-2">
                      <Beaker className="w-5 h-5 text-[#E07A5F]" />
                      <span>Preajustes de Resina de Autor</span>
                    </h3>
                    <ResinPresets 
                      onSelectPreset={handleSelectPreset}
                      currentPrice={resinPricePerKg}
                      currentDensity={resinDensity}
                      currency={currency}
                    />
                  </div>
                </div>

                {/* Right side: Saved history estimates */}
                <div className="lg:col-span-6">
                  <div className="bg-white/80 dark:bg-[#1A1311]/90 border border-[#EFE9DC] dark:border-[#2A201E]/80 rounded-3xl p-6 shadow-sm backdrop-blur-md">
                    <h3 className="text-base font-serif font-bold text-[#D35400] dark:text-[#E29578] mb-3 flex items-center gap-2">
                      <History className="w-5 h-5 text-[#E07A5F]" />
                      <span>Bitácora de Cotizaciones Guardadas</span>
                    </h3>
                    <SavedProjects 
                      history={history}
                      onLoadProject={handleLoadProject}
                      onDeleteProject={handleDeleteProject}
                      currency={currency}
                    />
                  </div>
                </div>
              </div>

              {/* Distinctive Sunset Footer Band */}
              <div className="w-full h-2.5 rounded-full bg-gradient-to-r from-[#FFC300] via-[#FF5733] via-[#C70039] to-[#900C3F] shadow-md mt-12" />
            </motion.div>
          )}

          {activeTab === "tools" && (
            <motion.div
              key="tools"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="space-y-6"
            >
              <PageCurrencySelector currency={currency} setCurrency={setCurrency} />
              <div className="max-w-4xl mx-auto font-sans">
                {/* Checklist */}
                <div className="bg-white/80 dark:bg-[#1A1311]/90 border border-[#EFE9DC] dark:border-[#2A201E]/80 rounded-3xl p-6 shadow-sm backdrop-blur-md">
                  <h3 className="text-base font-serif font-bold text-[#D35400] dark:text-[#E29578] mb-3 flex items-center gap-2">
                    <ClipboardCheck className="w-5 h-5 text-[#E07A5F]" />
                    <span>Guía de Vertido y Curado de Precisión</span>
                  </h3>
                  <CuringChecklist 
                    checklistState={checklistState}
                    onChangeChecklist={setChecklistState}
                  />
                </div>
              </div>

              {/* Distinctive Sunset Footer Band */}
              <div className="w-full h-2.5 rounded-full bg-gradient-to-r from-[#FFC300] via-[#FF5733] via-[#C70039] to-[#900C3F] shadow-md mt-12" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* PRINT/PREVIEW NOTIFICATION IN FOOTER */}
        <footer className="mt-16 text-center text-xs text-slate-400 dark:text-slate-600 border-t border-[#EFE9DC] dark:border-[#2A201E]/60 pt-8 space-y-2 font-sans">
          <p className="font-serif font-bold text-[#D35400] dark:text-[#E29578]">ResiApp Pro © 2026</p>
          <p className="font-medium">Diseñado con precisión milimétrica y sintonía sunset para creadores artísticos de autor.</p>
          <p className="text-[10px] opacity-75">Todas las cotizaciones se almacenan de forma segura de manera local en el caché de este dispositivo.</p>
        </footer>

      </div>
    </div>
  );
}
