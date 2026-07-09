import { useState } from "react";
import { History, Trash2, Search, Calendar, ChevronRight, Bookmark } from "lucide-react";
import { SavedProject } from "../types";

interface SavedProjectsProps {
  history: SavedProject[];
  onLoadProject: (project: SavedProject) => void;
  onDeleteProject: (id: string) => void;
  currency: string;
}

export default function SavedProjects({
  history,
  onLoadProject,
  onDeleteProject,
  currency,
}: SavedProjectsProps) {
  const [searchTerm, setSearchTerm] = useState<string>("");

  const filteredHistory = history.filter((item) =>
    item.projectName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-4">
      {/* Search bar */}
      <div className="relative">
        <span className="absolute left-3.5 top-3 text-slate-400">
          <Search className="w-4 h-4" />
        </span>
        <input
          type="text"
          placeholder="Buscar proyecto guardado..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full text-xs bg-white dark:bg-[#1C1513] border border-[#EFE9DC] dark:border-[#2A201E] rounded-xl pl-9 pr-4 py-2.5 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#E07A5F]/40 transition-all"
        />
      </div>

      {/* History List */}
      {filteredHistory.length === 0 ? (
        <div className="text-center py-8 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl">
          <Bookmark className="w-8 h-8 text-slate-300 dark:text-slate-700 mx-auto mb-2" />
          <p className="text-xs text-slate-400">No se encontraron cotizaciones guardadas.</p>
        </div>
      ) : (
        <div className="space-y-2.5 max-h-[300px] overflow-y-auto pr-1">
          {filteredHistory.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between p-3 rounded-xl bg-white/50 dark:bg-[#15100E]/40 border border-[#EFE9DC]/60 dark:border-[#2A201E]/60 hover:border-[#E07A5F]/60 hover:bg-[#FAF7F2]/50 dark:hover:bg-[#1C1513]/50 transition-all group"
            >
              <div
                className="cursor-pointer flex-1 mr-3"
                onClick={() => onLoadProject(item)}
                title="Cargar cotización completa"
              >
                <div className="flex items-center gap-1.5">
                  <h4 className="text-xs font-serif font-bold text-slate-800 dark:text-slate-200 line-clamp-1 group-hover:text-[#E07A5F] dark:group-hover:text-[#E29578] transition-colors">
                    {item.projectName}
                  </h4>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-[#E29578] opacity-0 group-hover:opacity-100 transition-all" />
                </div>
                
                <div className="flex items-center gap-2 text-[10px] text-slate-400 mt-1">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {item.date}
                  </span>
                  <span>•</span>
                  <span className="font-medium text-slate-500 dark:text-slate-400">
                    Costo: {item.currency || currency}{item.finalRealCost.toFixed(1)}
                  </span>
                  <span>•</span>
                  <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                    PVP: {item.currency || currency}{item.retailPrice.toFixed(1)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onDeleteProject(item.id)}
                className="p-2 rounded-xl hover:bg-rose-50 dark:hover:bg-rose-950/30 text-slate-400 hover:text-rose-500 transition-all active:scale-95 shrink-0"
                title="Eliminar de la bitácora"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
