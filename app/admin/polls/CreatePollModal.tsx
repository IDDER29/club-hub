"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { createPoll } from "./actions";

export default function CreatePollModal({ onClose }: { onClose: () => void }) {
  const [question, setQuestion] = useState("");
  const [options, setOptions] = useState<string[]>(["", ""]);
  const [closesAt, setClosesAt] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  const setOption = (i: number, val: string) =>
    setOptions((opts) => opts.map((o, idx) => (idx === i ? val : o)));
  const addOption = () =>
    setOptions((opts) => (opts.length < 10 ? [...opts, ""] : opts));
  const removeOption = (i: number) =>
    setOptions((opts) => (opts.length > 2 ? opts.filter((_, idx) => idx !== i) : opts));

  const handleSubmit = () => {
    setError(null);
    const cleanOptions = options.map((o) => o.trim()).filter(Boolean);
    if (!question.trim()) return setError("Question is required.");
    if (cleanOptions.length < 2) return setError("Add at least two options.");

    const fd = new FormData();
    fd.set("question", question);
    if (closesAt) fd.set("closesAt", closesAt);
    cleanOptions.forEach((o) => fd.append("options", o));

    startTransition(async () => {
      const res = await createPoll(fd);
      if (res.error) setError(res.error);
      else {
        router.refresh();
        onClose();
      }
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="create-poll-title"
        onClick={(e) => e.stopPropagation()}
        className="bg-surface-light dark:bg-surface-dark rounded-[2.5rem] w-full max-w-lg p-8 shadow-2xl max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 id="create-poll-title" className="text-2xl font-black text-stone-900 dark:text-white">New Poll</h2>
          <button
            onClick={onClose}
            aria-label="Close"
            className="p-2 rounded-full text-stone-400 hover:bg-stone-100 dark:hover:bg-white/5"
          >
            <span className="material-symbols-outlined" aria-hidden="true">close</span>
          </button>
        </div>

        <label className="block text-xs font-bold uppercase tracking-wide text-stone-400 mb-2">Question</label>
        <textarea
          autoFocus
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="What should we discuss next?"
          rows={2}
          className="w-full rounded-xl border border-stone-200 dark:border-white/10 bg-stone-50 dark:bg-white/5 p-4 text-stone-900 dark:text-white resize-none font-medium focus:ring-2 focus:ring-primary/20 focus:border-primary/40"
        />

        <label className="block text-xs font-bold uppercase tracking-wide text-stone-400 mt-5 mb-2">Options</label>
        <div className="space-y-2">
          {options.map((opt, i) => (
            <div key={i} className="flex items-center gap-2">
              <input
                type="text"
                value={opt}
                onChange={(e) => setOption(i, e.target.value)}
                placeholder={`Option ${i + 1}`}
                className="flex-1 rounded-xl border border-stone-200 dark:border-white/10 bg-stone-50 dark:bg-white/5 px-4 py-2.5 text-stone-900 dark:text-white font-medium focus:ring-2 focus:ring-primary/20 focus:border-primary/40"
              />
              {options.length > 2 && (
                <button
                  type="button"
                  onClick={() => removeOption(i)}
                  className="p-2 text-stone-400 hover:text-red-500"
                >
                  <span className="material-symbols-outlined">close</span>
                </button>
              )}
            </div>
          ))}
        </div>
        {options.length < 10 && (
          <button
            type="button"
            onClick={addOption}
            className="mt-2 flex items-center gap-1.5 text-sm font-bold text-primary hover:underline"
          >
            <span className="material-symbols-outlined text-[18px]">add</span>
            Add option
          </button>
        )}

        <label className="block text-xs font-bold uppercase tracking-wide text-stone-400 mt-5 mb-2">
          Closes at (optional)
        </label>
        <input
          type="datetime-local"
          value={closesAt}
          onChange={(e) => setClosesAt(e.target.value)}
          className="w-full rounded-xl border border-stone-200 dark:border-white/10 bg-stone-50 dark:bg-white/5 px-4 py-2.5 text-stone-900 dark:text-white font-medium focus:ring-2 focus:ring-primary/20 focus:border-primary/40"
        />

        {error && <p className="text-red-500 text-sm font-bold mt-4">{error}</p>}

        <div className="flex gap-3 mt-8">
          <button
            onClick={onClose}
            className="flex-1 py-3 rounded-full bg-stone-100 dark:bg-white/5 text-stone-600 dark:text-stone-300 font-bold hover:bg-stone-200 dark:hover:bg-white/10 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={isPending}
            className="flex-1 py-3 rounded-full bg-stone-900 dark:bg-white text-white dark:text-stone-900 font-bold transition-all hover:scale-[1.02] active:scale-95 disabled:opacity-60 flex items-center justify-center gap-2"
          >
            {isPending ? (
              <span className="material-symbols-outlined animate-spin text-[18px]">progress_activity</span>
            ) : (
              "Create Poll"
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
