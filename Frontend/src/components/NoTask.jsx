import React from "react";
import { ClipboardList, Sparkles } from "lucide-react";

const NoTask = () => {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-700 bg-slate-900/70 px-6 py-10 text-center shadow-inner">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-violet-500/15 text-violet-400">
        <ClipboardList size={28} />
      </div>

      <h3 className="text-xl font-semibold text-slate-100">No tasks yet</h3>
      <p className="mt-2 max-w-sm text-sm text-slate-400">
        Start by adding your first task and keep your day organized.
      </p>

      <div className="mt-5 flex items-center gap-2 rounded-full border border-slate-700 bg-slate-800 px-4 py-2 text-sm text-slate-300">
        <Sparkles size={16} className="text-amber-400" />
        Your next task is waiting
      </div>
    </div>
  );
};

export default NoTask;