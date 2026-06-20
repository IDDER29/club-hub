"use client";

import { useState } from "react";
import CreatePollModal from "./CreatePollModal";

export default function PollsPageHeader() {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex items-center justify-between mb-8">
      <div>
        <h1 className="text-3xl md:text-4xl font-black text-stone-900 dark:text-white tracking-tight">
          Polls
        </h1>
        <p className="text-stone-500 dark:text-stone-400 font-medium mt-1">
          Create polls and see what your members want.
        </p>
      </div>
      <button
        onClick={() => setOpen(true)}
        className="px-5 py-2.5 bg-stone-900 dark:bg-white text-white dark:text-stone-900 rounded-full text-sm font-bold shadow-lg hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
      >
        <span className="material-symbols-outlined text-[18px]">add</span>
        New Poll
      </button>
      {open && <CreatePollModal onClose={() => setOpen(false)} />}
    </div>
  );
}
