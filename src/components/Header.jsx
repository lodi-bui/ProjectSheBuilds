import { BarChart3, Settings, HelpCircle } from "lucide-react";
import { motion } from "framer-motion";

export const Header = () => {
  return (
    <motion.header
      className="h-16 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 border-b border-slate-800/70 flex items-center justify-between px-8 shadow-md"
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
    >
      <div className="flex items-center gap-3">
        <div className="relative flex items-center justify-center rounded-lg bg-slate-800/80 p-2 shadow-sm shadow-slate-950/40 group">
          <BarChart3 className="w-6 h-6 text-amber-400" />
          <span className="pointer-events-none absolute inset-0 rounded-lg bg-amber-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>

        <div className="flex flex-col">
          <span className="text-[11px] font-medium tracking-[0.18em] text-slate-300 uppercase">
            Shine Analytics
          </span>
          <div className="flex items-center gap-3">
            <h1 className="text-lg font-semibold tracking-tight text-white">
              Shine Data Analyzer
            </h1>
            <span className="h-4 w-px bg-slate-700" />
            <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
              Preview
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button className="inline-flex items-center gap-1.5 rounded-full border border-slate-700/80 bg-slate-900/70 px-3 py-1.5 text-xs font-medium text-slate-200 shadow-sm shadow-slate-950/40 transition-all duration-200 hover:border-slate-500 hover:bg-slate-800/90 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950">
          <HelpCircle className="w-4 h-4" />
          <span>Support</span>
        </button>
        <button className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/80 bg-amber-500/10 px-3 py-1.5 text-xs font-medium text-amber-100 shadow-sm shadow-amber-900/40 transition-all duration-200 hover:bg-amber-500/20 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/80 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950">
          <Settings className="w-4 h-4" />
          <span>Settings</span>
        </button>
      </div>
    </motion.header>
  );
};
