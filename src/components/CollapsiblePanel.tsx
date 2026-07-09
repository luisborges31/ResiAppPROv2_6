import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown } from "lucide-react";

interface CollapsiblePanelProps {
  id: string;
  isOpen: boolean;
  onToggle: () => void;
  title: string;
  icon: React.ReactNode;
  badgeText?: string;
  children: React.ReactNode;
}

export default function CollapsiblePanel({
  id,
  isOpen,
  onToggle,
  title,
  icon,
  badgeText,
  children,
}: CollapsiblePanelProps) {
  return (
    <div 
      id={id} 
      className="bg-white/80 dark:bg-slate-900/85 border border-slate-200/80 dark:border-slate-800/80 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300 backdrop-blur-md overflow-hidden"
    >
      {/* Header Button */}
      <button
        type="button"
        onClick={onToggle}
        className="w-full flex items-center justify-between p-5 text-left focus:outline-none select-none transition-colors duration-200 hover:bg-slate-50/50 dark:hover:bg-slate-800/30"
      >
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800/60 transition-colors">
            {icon}
          </div>
          <div>
            <span className="text-sm font-bold text-slate-900 dark:text-white transition-colors">
              {title}
            </span>
            {badgeText && !isOpen && (
              <span className="block text-[10px] text-indigo-600 dark:text-indigo-400 font-bold tracking-wider mt-0.5 animate-fade-in uppercase">
                {badgeText}
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3">
          {badgeText && isOpen && (
            <span className="hidden sm:inline-block text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider">
              {badgeText}
            </span>
          )}
          <motion.div
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300 p-1 rounded-lg"
          >
            <ChevronDown className="w-4 h-4" />
          </motion.div>
        </div>
      </button>

      {/* Collapsible Content */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ type: "spring", duration: 0.45, bounce: 0 }}
          >
            <div className="p-5 border-t border-slate-100 dark:border-slate-800/60 bg-white/40 dark:bg-slate-900/40">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
