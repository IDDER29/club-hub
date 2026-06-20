'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import UserNav from '@/components/UserNav';

const NAV = [
  { to: '/', label: 'Home' },
  { to: '/hub', label: 'Sessions' },
  { to: '/about', label: 'About' },
  { to: '/admin/dashboard', label: 'Admin' },
];

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isAboutPage = pathname === '/about';
  const [mobileOpen, setMobileOpen] = useState(false);

  const NavLink = ({ to, children }: { to: string; children: React.ReactNode }) => {
    const isActive = pathname === to;
    return (
      <Link
        href={to}
        className={`relative px-3 py-1.5 text-sm font-bold transition-all duration-300 ${
          isActive
            ? 'text-primary'
            : 'text-slate-600 dark:text-slate-300 hover:text-primary'
        }`}
      >
        {children}
        {isActive && (
          <span className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-5 h-0.5 bg-primary rounded-full"></span>
        )}
      </Link>
    );
  };

  return (
    <div className={`flex flex-col min-h-screen font-display ${isAboutPage ? 'font-work' : ''}`}>
      {/* Navbar */}
      <header className="fixed w-full top-0 z-50 transition-all duration-300">
        {/* Glass Container */}
        <div className="absolute inset-0 bg-white/80 dark:bg-[#18120c]/80 backdrop-blur-md border-b border-white/20 dark:border-white/5 shadow-sm"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="size-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                <span className="material-symbols-outlined text-2xl leading-none">forum</span>
              </div>
              <div className="flex flex-col gap-0.5">
                <h2 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-none">Club Hub</h2>
                <span className="text-[10px] font-bold text-slate-500 tracking-wider uppercase">Language Exchange</span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              <nav className="flex gap-2">
                <NavLink to="/">Home</NavLink>
                <NavLink to="/hub">Sessions</NavLink>
                <NavLink to="/about">About</NavLink>
                <NavLink to="/admin/dashboard">Admin</NavLink>
              </nav>
              <div className="h-6 w-px bg-slate-200 dark:bg-slate-800"></div>
              <UserNav />
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={() => setMobileOpen((v) => !v)}
                aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
                className="p-2 text-slate-700 dark:text-[#f4eee7] hover:bg-slate-100 dark:hover:bg-white/10 rounded-lg transition-colors"
              >
                <span className="material-symbols-outlined text-3xl" aria-hidden="true">{mobileOpen ? 'close' : 'menu'}</span>
              </button>
            </div>
          </div>

          {/* Mobile Menu Panel */}
          {mobileOpen && (
            <div id="mobile-menu" className="md:hidden pb-4 animate-slide-up">
              <nav className="flex flex-col gap-1 border-t border-stone-200/60 dark:border-white/5 pt-3">
                {NAV.map((item) => {
                  const isActive = pathname === item.to;
                  return (
                    <Link
                      key={item.to}
                      href={item.to}
                      onClick={() => setMobileOpen(false)}
                      className={`px-4 py-3 rounded-xl text-base font-bold transition-colors ${
                        isActive
                          ? 'bg-primary/10 text-primary'
                          : 'text-slate-700 dark:text-slate-200 hover:bg-stone-100 dark:hover:bg-white/5'
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
                <div className="px-4 pt-3 mt-2 border-t border-stone-200/60 dark:border-white/5" onClick={() => setMobileOpen(false)}>
                  <UserNav />
                </div>
              </nav>
            </div>
          )}
        </div>
      </header>

      <main className="flex-grow w-full pt-20">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-[#1a140b] border-t border-[#e8ddce] dark:border-[#3a2e1e] pt-16 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-12">
            <div className="flex flex-col gap-4 max-w-xs">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-3xl">forum</span>
                <span className="font-bold text-2xl text-slate-900 dark:text-white">Club Hub</span>
              </div>
              <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
                Breaking bubbles and building bridges through language. Join the conversation today.
              </p>
            </div>

            <div className="flex gap-16">
              <div className="flex flex-col gap-4">
                <h4 className="font-bold text-slate-900 dark:text-white">Explore</h4>
                <div className="flex flex-col gap-2 text-sm text-slate-500 dark:text-slate-400">
                  <Link href="/" className="hover:text-primary transition-colors">Home</Link>
                  <Link href="/hub" className="hover:text-primary transition-colors">Sessions</Link>
                  <Link href="/hub" className="hover:text-primary transition-colors">Events</Link>
                  <Link href="/about" className="hover:text-primary transition-colors">Mission</Link>
                </div>
              </div>
              <div className="flex flex-col gap-4">
                <h4 className="font-bold text-slate-900 dark:text-white">Connect</h4>
                <div className="flex flex-col gap-2 text-sm text-slate-500 dark:text-slate-400">
                  <a href="#" className="hover:text-primary transition-colors">Instagram</a>
                  <a href="#" className="hover:text-primary transition-colors">Discord</a>
                  <a href="#" className="hover:text-primary transition-colors">Contact</a>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-slate-100 dark:border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-400">© 2023 Club Hub. All rights reserved.</p>
            <div className="flex gap-6 text-sm font-medium text-gray-400">
              <a href="#" className="hover:text-primary">Privacy Policy</a>
              <a href="#" className="hover:text-primary">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
