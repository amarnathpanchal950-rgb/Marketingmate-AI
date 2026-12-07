import React, { useState } from "react";
import { HelpCircle } from "lucide-react";

export default function Tooltip({ text }) {
  const [open, setOpen] = useState(false);

  return (
    <span
      className="relative inline-flex items-center ml-1.5 align-middle"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onClick={() => setOpen((v) => !v)}
    >
      <button
        type="button"
        className="text-slate-400 hover:text-teal-400 transition focus:outline-none"
        aria-label="Helpful tip"
      >
        <HelpCircle className="w-4 h-4" />
      </button>
      {open && (
        <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-56 p-2.5 rounded-xl text-xs font-normal leading-relaxed dark:bg-slate-900 bg-slate-800 text-slate-100 border border-teal-500/30 shadow-xl z-50 pointer-events-none">
          {text}
        </span>
      )}
    </span>
  );
}
