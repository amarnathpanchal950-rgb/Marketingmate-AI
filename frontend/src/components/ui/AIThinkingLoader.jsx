import React from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export default function AIThinkingLoader({
  label = "AI is thinking…",
  subtext = "Crafting personalized marketing ideas for your business",
  cards = 3,
}) {
  return (
    <div className="space-y-5">
      <div className="glass-card p-5 flex items-center gap-4 border-teal-500/30">
        <div className="relative flex items-center justify-center w-12 h-12 shrink-0">
          <motion.div
            animate={{ scale: [1, 1.25, 1], opacity: [0.5, 0.9, 0.5] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-0 rounded-full bg-gradient-to-tr from-teal-500/40 to-violet-500/40 blur-md"
          />
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            className="w-11 h-11 rounded-full bg-gradient-to-tr from-teal-500 to-emerald-400 flex items-center justify-center text-slate-950 shadow-glow"
          >
            <Sparkles className="w-5 h-5" />
          </motion.div>
        </div>

        <div className="flex-1">
          <div className="flex items-center gap-2">
            <p className="font-semibold text-base dark:text-white text-slate-900">{label}</p>
            <span className="flex gap-1">
              {[0, 1, 2].map((i) => (
                <motion.span
                  key={i}
                  animate={{ y: [0, -4, 0], opacity: [0.4, 1, 0.4] }}
                  transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.18 }}
                  className="w-1.5 h-1.5 rounded-full bg-teal-400"
                />
              ))}
            </span>
          </div>
          <p className="text-sm dark:text-slate-400 text-slate-600">{subtext}</p>
        </div>
      </div>

      {/* Skeleton loaders */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {Array.from({ length: cards }).map((_, idx) => (
          <div key={idx} className="glass-card p-5 space-y-3 animate-pulse">
            <div className="h-4 w-1/2 rounded-lg dark:bg-slate-700/70 bg-slate-200" />
            <div className="h-3 w-full rounded-lg dark:bg-slate-800/80 bg-slate-200/80" />
            <div className="h-3 w-5/6 rounded-lg dark:bg-slate-800/80 bg-slate-200/80" />
            <div className="h-3 w-2/3 rounded-lg dark:bg-slate-800/80 bg-slate-200/80" />
            <div className="pt-2 flex gap-2">
              <div className="h-8 w-20 rounded-xl dark:bg-teal-500/15 bg-teal-500/20" />
              <div className="h-8 w-20 rounded-xl dark:bg-slate-700/60 bg-slate-200" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
