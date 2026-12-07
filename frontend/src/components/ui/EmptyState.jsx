import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function EmptyState({
  icon: Icon,
  title,
  description,
  actionLabel = "Get started",
  onAction,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass-card p-8 sm:p-10 text-center max-w-xl mx-auto flex flex-col items-center gap-4 border-dashed dark:border-slate-700/80 border-slate-300"
    >
      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-teal-500/20 to-violet-500/20 border border-teal-500/30 flex items-center justify-center text-teal-400">
        {Icon && <Icon className="w-7 h-7" />}
      </div>
      <div className="space-y-1.5">
        <h3 className="text-lg font-semibold dark:text-white text-slate-900">{title}</h3>
        <p className="text-sm dark:text-slate-400 text-slate-600 max-w-md">{description}</p>
      </div>
      {onAction && (
        <button
          onClick={onAction}
          className="mt-1 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm text-slate-950 bg-gradient-to-r from-teal-400 to-emerald-400 hover:shadow-glow transition active:scale-95"
        >
          {actionLabel}
          <ArrowRight className="w-4 h-4" />
        </button>
      )}
    </motion.div>
  );
}
