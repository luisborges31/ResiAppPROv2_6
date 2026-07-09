import { Sun, Moon, HelpCircle, Sparkles, BookOpen, Calculator, DollarSign, Archive, Award, Heart, ClipboardCheck, Ruler } from "lucide-react";
import resiappLogo from "../assets/images/resiapp_logo_1783515799842.jpg";

interface HeaderProps {
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Header({
  darkMode,
  setDarkMode,
  activeTab,
  setActiveTab,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full bg-[#FAF7F2]/90 dark:bg-[#120D0C]/90 backdrop-blur-md border-b border-[#EFE9DC] dark:border-[#2A201E]/70 shadow-sm transition-all">
      {/* Brand & Main Controls */}
      <div className="max-w-7xl mx-auto px-4 py-3 sm:px-6 lg:px-8 flex flex-col gap-3.5">
        
        {/* Top Row: Brand & Controls */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 w-full">
          {/* Brand & Logo */}
          <div className="flex items-center gap-3.5 w-full md:w-auto justify-center md:justify-start">
            <div className="relative flex items-center justify-center w-11 h-11 rounded-xl border border-[#EFE9DC] dark:border-[#2A201E] bg-white dark:bg-[#1C1513] shadow-inner overflow-hidden group shrink-0">
              <img 
                src={resiappLogo} 
                alt="ResiApp Logo"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-serif font-bold tracking-tight text-[#D35400] dark:text-[#E07A5F] flex items-center gap-1">
                  ResiApp <span className="font-serif italic font-normal text-slate-700 dark:text-slate-300">Pro</span>
                </h1>
                <span className="px-1.5 py-0.5 rounded-md text-[9px] font-bold bg-[#FDF5E6] dark:bg-[#2A1E1C] text-[#E07A5F] dark:text-[#E29578] border border-[#F5E6CC] dark:border-[#3D2622]/50">
                  v2.6
                </span>
              </div>
              <p className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
                Cotizador de Autor y Guía de Curado Epóxico
              </p>
            </div>
          </div>

          {/* Control Actions */}
          <div className="flex items-center gap-2.5 w-full md:w-auto justify-center md:justify-end border-t border-[#EFE9DC]/40 md:border-t-0 pt-2.5 md:pt-0">
            {/* Theme Switcher */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2.5 rounded-xl border border-[#EFE9DC] dark:border-[#2A201E] bg-white dark:bg-[#1C1513] shadow-sm transition-all active:scale-[0.98] cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-850"
              title={darkMode ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
            >
              {darkMode ? (
                <Sun className="w-4 h-4 text-amber-500" />
              ) : (
                <Moon className="w-4 h-4 text-slate-500" />
              )}
            </button>
          </div>
        </div>

        {/* Bottom Row: Navigation Tabs */}
        <div className="w-full flex justify-center md:justify-start border-t border-[#EFE9DC]/50 dark:border-[#2A201E]/40 pt-2.5">
          <nav className="flex items-center justify-around md:justify-start gap-4 p-1 bg-[#F5EFE6] dark:bg-[#1A1311] rounded-xl border border-[#EFE9DC]/70 dark:border-[#2A201E]/50 w-full md:w-auto overflow-visible">
            {/* Tab: Calculadora */}
            <button
              onClick={() => setActiveTab("calc")}
              className={`relative group flex items-center justify-center p-2.5 rounded-lg transition-all cursor-pointer ${
                activeTab === "calc"
                  ? "bg-[#E07A5F] text-white shadow-md shadow-[#E07A5F]/20"
                  : "text-slate-600 dark:text-slate-400 hover:text-[#E07A5F] hover:bg-[#FAF7F2]/60 dark:hover:bg-[#1E1614]"
              }`}
              title="Calculadora"
            >
              <Ruler className="w-5 h-5" />
              <span className="sr-only">Calculadora</span>
              
              {/* Tooltip */}
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2.5 pointer-events-none z-[100] transition-all duration-200 ease-out opacity-0 scale-90 invisible group-hover:visible group-hover:opacity-100 group-hover:scale-100">
                <div className="bg-slate-900/95 dark:bg-slate-800/95 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1.5 rounded-lg shadow-xl whitespace-nowrap flex flex-col items-center border border-white/10 relative">
                  <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rotate-45 bg-slate-900/95 dark:bg-slate-800/95 border-t border-l border-white/10"></div>
                  <span className="relative z-10">Calculadora</span>
                </div>
              </div>
            </button>
            
            {/* Tab: Precios */}
            <button
              onClick={() => setActiveTab("price")}
              className={`relative group flex items-center justify-center p-2.5 rounded-lg transition-all cursor-pointer ${
                activeTab === "price"
                  ? "bg-[#E07A5F] text-white shadow-md shadow-[#E07A5F]/20"
                  : "text-slate-600 dark:text-slate-400 hover:text-[#E07A5F] hover:bg-[#FAF7F2]/60 dark:hover:bg-[#1E1614]"
              }`}
              title="Precios"
            >
              <DollarSign className="w-5 h-5" />
              <span className="sr-only">Precios</span>

              {/* Tooltip */}
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2.5 pointer-events-none z-[100] transition-all duration-200 ease-out opacity-0 scale-90 invisible group-hover:visible group-hover:opacity-100 group-hover:scale-100">
                <div className="bg-slate-900/95 dark:bg-slate-800/95 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1.5 rounded-lg shadow-xl whitespace-nowrap flex flex-col items-center border border-white/10 relative">
                  <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rotate-45 bg-slate-900/95 dark:bg-slate-800/95 border-t border-l border-white/10"></div>
                  <span className="relative z-10">Precios</span>
                </div>
              </div>
            </button>

            {/* Tab: Inventario & Presets */}
            <button
              onClick={() => setActiveTab("inventory")}
              className={`relative group flex items-center justify-center p-2.5 rounded-lg transition-all cursor-pointer ${
                activeTab === "inventory"
                  ? "bg-[#E07A5F] text-white shadow-md shadow-[#E07A5F]/20"
                  : "text-slate-600 dark:text-slate-400 hover:text-[#E07A5F] hover:bg-[#FAF7F2]/60 dark:hover:bg-[#1E1614]"
              }`}
              title="Inventario & Presets"
            >
              <Archive className="w-5 h-5" />
              <span className="sr-only">Inventario & Presets</span>

              {/* Tooltip */}
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2.5 pointer-events-none z-[100] transition-all duration-200 ease-out opacity-0 scale-90 invisible group-hover:visible group-hover:opacity-100 group-hover:scale-100">
                <div className="bg-slate-900/95 dark:bg-slate-800/95 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1.5 rounded-lg shadow-xl whitespace-nowrap flex flex-col items-center border border-white/10 relative">
                  <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rotate-45 bg-slate-900/95 dark:bg-slate-800/95 border-t border-l border-white/10"></div>
                  <span className="relative z-10">Inventario & Presets</span>
                </div>
              </div>
            </button>

            {/* Tab: Herramientas */}
            <button
              onClick={() => setActiveTab("tools")}
              className={`relative group flex items-center justify-center p-2.5 rounded-lg transition-all cursor-pointer ${
                activeTab === "tools"
                  ? "bg-[#E07A5F] text-white shadow-md shadow-[#E07A5F]/20"
                  : "text-slate-600 dark:text-slate-400 hover:text-[#E07A5F] hover:bg-[#FAF7F2]/60 dark:hover:bg-[#1E1614]"
              }`}
              title="Herramientas"
            >
              <ClipboardCheck className="w-5 h-5" />
              <span className="sr-only">Herramientas</span>

              {/* Tooltip */}
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2.5 pointer-events-none z-[100] transition-all duration-200 ease-out opacity-0 scale-90 invisible group-hover:visible group-hover:opacity-100 group-hover:scale-100">
                <div className="bg-slate-900/95 dark:bg-slate-800/95 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1.5 rounded-lg shadow-xl whitespace-nowrap flex flex-col items-center border border-white/10 relative">
                  <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rotate-45 bg-slate-900/95 dark:bg-slate-800/95 border-t border-l border-white/10"></div>
                  <span className="relative z-10">Herramientas</span>
                </div>
              </div>
            </button>
          </nav>
        </div>
      </div>

      {/* Signature Sunset Gradient Line Accent */}
      <div className="h-1 bg-gradient-to-r from-[#FFC300] via-[#FF5733] via-[#C70039] to-[#900C3F] w-full" />
    </header>
  );
}

