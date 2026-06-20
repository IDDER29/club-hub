"use client";

import { useState, useActionState } from "react";
import { signIn, signUp, type AuthState } from "@/app/auth/actions";

const init: AuthState = {};

export default function EmailAuthForm({ next }: { next: string }) {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const action = mode === "signup" ? signUp : signIn;
  const [state, formAction, isPending] = useActionState(action, init);

  return (
    <div>
      {/* Mode toggle */}
      <div className="flex p-1 bg-stone-100 dark:bg-white/5 rounded-full mb-6 text-sm font-bold">
        <button
          type="button"
          onClick={() => setMode("signin")}
          className={`flex-1 py-2 rounded-full transition-colors ${mode === "signin" ? "bg-white dark:bg-surface-dark text-stone-900 dark:text-white shadow-sm" : "text-stone-500"}`}
        >
          Sign In
        </button>
        <button
          type="button"
          onClick={() => setMode("signup")}
          className={`flex-1 py-2 rounded-full transition-colors ${mode === "signup" ? "bg-white dark:bg-surface-dark text-stone-900 dark:text-white shadow-sm" : "text-stone-500"}`}
        >
          Create Account
        </button>
      </div>

      <form action={formAction} className="space-y-4">
        <input type="hidden" name="next" value={next} />

        {mode === "signup" && (
          <div>
            <label htmlFor="fullName" className="block text-xs font-bold uppercase tracking-wide text-stone-400 mb-1.5">
              Name
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              autoComplete="name"
              placeholder="Your name"
              className="w-full rounded-xl border border-stone-200 dark:border-white/10 bg-stone-50 dark:bg-white/5 px-4 py-3 text-stone-900 dark:text-white font-medium focus:ring-2 focus:ring-primary/20 focus:border-primary/40"
            />
          </div>
        )}

        <div>
          <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wide text-stone-400 mb-1.5">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            className="w-full rounded-xl border border-stone-200 dark:border-white/10 bg-stone-50 dark:bg-white/5 px-4 py-3 text-stone-900 dark:text-white font-medium focus:ring-2 focus:ring-primary/20 focus:border-primary/40"
          />
        </div>

        <div>
          <label htmlFor="password" className="block text-xs font-bold uppercase tracking-wide text-stone-400 mb-1.5">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            required
            minLength={6}
            autoComplete={mode === "signup" ? "new-password" : "current-password"}
            placeholder={mode === "signup" ? "At least 6 characters" : "Your password"}
            className="w-full rounded-xl border border-stone-200 dark:border-white/10 bg-stone-50 dark:bg-white/5 px-4 py-3 text-stone-900 dark:text-white font-medium focus:ring-2 focus:ring-primary/20 focus:border-primary/40"
          />
        </div>

        {state.error && (
          <div role="alert" className="flex items-center gap-2 rounded-xl bg-red-50 dark:bg-red-900/15 border border-red-200 dark:border-red-900/30 px-4 py-3 text-sm font-bold text-red-700 dark:text-red-300">
            <span className="material-symbols-outlined text-lg" aria-hidden="true">error</span>
            {state.error}
          </div>
        )}
        {state.message && (
          <div role="status" className="flex items-center gap-2 rounded-xl bg-green-50 dark:bg-green-900/15 border border-green-200 dark:border-green-900/30 px-4 py-3 text-sm font-bold text-green-700 dark:text-green-300">
            <span className="material-symbols-outlined text-lg" aria-hidden="true">mark_email_read</span>
            {state.message}
          </div>
        )}

        <button
          type="submit"
          disabled={isPending}
          className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-[#1c160d] font-bold px-6 py-3.5 rounded-full transition-all hover:scale-[1.02] active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
        >
          {isPending ? (
            <span className="material-symbols-outlined animate-spin text-xl" aria-hidden="true">progress_activity</span>
          ) : (
            mode === "signup" ? "Create Account" : "Sign In"
          )}
        </button>
      </form>
    </div>
  );
}
