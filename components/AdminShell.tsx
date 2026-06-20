'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { signOut } from '@/app/auth/actions';

export default function AdminShell({
  children,
  name,
  email,
  avatarUrl,
}: {
  children: React.ReactNode;
  name: string;
  email: string;
  avatarUrl: string | null;
}) {
  const pathname = usePathname();
  const isActive = (path: string) => pathname === path;
  const initial = name.charAt(0).toUpperCase();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-stone-900 dark:text-stone-100 h-screen flex overflow-hidden">
      {/* Mobile drawer backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 md:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar (static on desktop, slide-in drawer on mobile) */}
      <aside
        className={`w-64 bg-surface-light dark:bg-surface-dark border-r border-stone-200 dark:border-white/5 flex flex-col shrink-0 z-40 shadow-xl shadow-stone-200/50 dark:shadow-none
          fixed inset-y-0 left-0 transform transition-transform duration-300 md:static md:translate-x-0
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:flex`}
        onClick={() => setSidebarOpen(false)}
      >
        <div className="p-6 flex items-center gap-3">
          <div className="bg-primary/10 text-primary rounded-xl size-10 shrink-0 flex items-center justify-center">
            <span className="material-symbols-outlined">forum</span>
          </div>
          <div className="flex flex-col overflow-hidden">
            <h1 className="text-sm font-black leading-tight truncate">Club Admin</h1>
            <p className="text-stone-500 dark:text-stone-400 text-xs truncate font-medium">Management Portal</p>
          </div>
        </div>

        <nav className="flex-1 px-4 py-2 space-y-1.5 overflow-y-auto">
          <Link
            href="/admin/dashboard"
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all group font-bold ${isActive('/admin/dashboard') ? 'bg-primary/10 text-primary dark:text-primary' : 'text-stone-500 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-white/5 hover:text-stone-900 dark:hover:text-stone-200'}`}
          >
            <span className={`material-symbols-outlined text-[20px] ${isActive('/admin/dashboard') ? 'filled-icon' : ''}`}>dashboard</span>
            <span className="text-sm">Dashboard</span>
          </Link>
          <Link
            href="/admin/create-event"
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all group font-bold ${isActive('/admin/create-event') ? 'bg-primary/10 text-primary dark:text-primary' : 'text-stone-500 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-white/5 hover:text-stone-900 dark:hover:text-stone-200'}`}
          >
            <span className={`material-symbols-outlined text-[20px] ${isActive('/admin/create-event') ? 'filled-icon' : ''}`}>add_circle</span>
            <span className="text-sm">Create Event</span>
          </Link>
          <Link
            href="/admin/polls"
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all group font-bold ${isActive('/admin/polls') ? 'bg-primary/10 text-primary dark:text-primary' : 'text-stone-500 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-white/5 hover:text-stone-900 dark:hover:text-stone-200'}`}
          >
            <span className={`material-symbols-outlined text-[20px] ${isActive('/admin/polls') ? 'filled-icon' : ''}`}>poll</span>
            <span className="text-sm">Polls</span>
          </Link>

          <div className="pt-4 mt-4 border-t border-stone-100 dark:border-white/5">
            <Link
              href="/"
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-stone-500 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-white/5 hover:text-stone-900 dark:hover:text-stone-200 transition-colors group font-medium"
            >
              <span className="material-symbols-outlined text-[20px]">public</span>
              <span className="text-sm">View Public Site</span>
            </Link>
          </div>
        </nav>

        <div className="p-4 border-t border-stone-200 dark:border-white/5">
          <form action={signOut}>
            <button
              type="submit"
              className="flex items-center gap-3 w-full px-3 py-2 rounded-xl text-stone-500 dark:text-stone-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/10 dark:hover:text-red-400 transition-colors font-medium"
            >
              <span className="material-symbols-outlined text-[20px]">logout</span>
              <span className="text-sm">Log Out</span>
            </button>
          </form>
        </div>
      </aside>

      <div className="flex-1 flex flex-col h-full min-w-0">
        {/* Mobile Header */}
        <header className="h-16 bg-surface-light dark:bg-surface-dark border-b border-stone-200 dark:border-white/5 flex items-center justify-between px-6 shrink-0 z-10 md:hidden">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
              aria-expanded={sidebarOpen}
              className="text-stone-500 hover:text-stone-700 dark:text-stone-400 p-1"
            >
              <span className="material-symbols-outlined" aria-hidden="true">menu</span>
            </button>
            <h2 className="text-lg font-bold tracking-tight">Admin</h2>
          </div>
        </header>

        {/* Desktop Header */}
        <header className="h-20 bg-background-light dark:bg-background-dark/50 backdrop-blur-md border-b border-stone-200 dark:border-white/5 hidden md:flex items-center justify-end px-8 shrink-0 z-10 sticky top-0">
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center bg-white dark:bg-surface-dark-dim rounded-full px-4 py-2.5 w-72 border border-stone-200 dark:border-white/5 focus-within:border-primary/50 focus-within:ring-4 focus-within:ring-primary/10 transition-all shadow-sm">
              <span className="material-symbols-outlined text-stone-400 text-[20px]">search</span>
              <input className="bg-transparent border-none text-sm w-full focus:ring-0 placeholder:text-stone-400 ml-2 text-stone-900 dark:text-white p-0 font-medium" placeholder="Search events or members..." type="text" />
            </div>
            <div className="flex items-center gap-3 pl-2">
              <button className="p-2.5 rounded-full bg-white dark:bg-surface-dark-dim border border-stone-200 dark:border-white/5 text-stone-500 hover:text-primary hover:border-primary/30 dark:text-stone-400 transition-all relative shadow-sm hover:shadow-md">
                <span className="material-symbols-outlined text-[20px] block">notifications</span>
                <span className="absolute top-2.5 right-3 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-[#182430]"></span>
              </button>
              <div className="flex items-center gap-2 pl-1" title={email}>
                {avatarUrl ? (
                  <Image src={avatarUrl} alt={name} width={40} height={40} className="w-10 h-10 rounded-full border-2 border-white dark:border-surface-dark shadow-md object-cover" />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-primary/15 text-primary flex items-center justify-center font-bold border-2 border-white dark:border-surface-dark shadow-md">
                    {initial}
                  </div>
                )}
                <span className="hidden lg:block text-sm font-bold max-w-[8rem] truncate">{name}</span>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 md:p-8 scroll-smooth">
          {children}
        </main>
      </div>
    </div>
  );
}
