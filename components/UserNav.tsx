"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import type { User } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/client";
import { signOut } from "@/app/auth/actions";

export default function UserNav() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user ?? null);
      setLoading(false);
    });
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });
    return () => subscription.unsubscribe();
  }, []);

  if (loading) {
    return <div className="size-9 rounded-full bg-stone-200 dark:bg-stone-700 animate-pulse" />;
  }

  if (!user) {
    return (
      <Link
        href="/login"
        className="bg-primary hover:bg-primary-hover text-[#1c160d] text-sm font-bold px-6 py-2.5 rounded-full transition-all hover:scale-105 active:scale-95 shadow-lg shadow-primary/20 hover:shadow-primary/40 flex items-center gap-2"
      >
        <span>Join Club</span>
        <span className="material-symbols-outlined text-lg">arrow_forward</span>
      </Link>
    );
  }

  const name =
    (user.user_metadata?.full_name as string | undefined) ??
    user.email ??
    "Member";
  const avatar = user.user_metadata?.avatar_url as string | undefined;
  const initial = name.charAt(0).toUpperCase();

  return (
    <div className="flex items-center gap-3">
      <Link
        href="/hub/my-rsvps"
        aria-label="My RSVPs"
        title="My RSVPs"
        className="p-2 rounded-full text-slate-500 hover:text-primary hover:bg-primary/5 transition-colors"
      >
        <span className="material-symbols-outlined text-xl" aria-hidden="true">event_available</span>
      </Link>
      <span className="hidden lg:block text-sm font-bold text-slate-700 dark:text-slate-200 max-w-[10rem] truncate">
        {name}
      </span>
      {avatar ? (
        <Image
          src={avatar}
          alt={name}
          width={36}
          height={36}
          className="size-9 rounded-full border-2 border-white dark:border-surface-dark shadow-sm object-cover"
        />
      ) : (
        <div className="size-9 rounded-full bg-primary/15 text-primary flex items-center justify-center font-bold text-sm">
          {initial}
        </div>
      )}
      <form action={signOut}>
        <button
          type="submit"
          aria-label="Sign out"
          title="Sign out"
          className="p-2 rounded-full text-slate-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors"
        >
          <span className="material-symbols-outlined text-xl" aria-hidden="true">logout</span>
        </button>
      </form>
    </div>
  );
}
