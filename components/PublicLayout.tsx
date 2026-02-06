import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';

const PublicLayout: React.FC = () => {
  const location = useLocation();
  const isAboutPage = location.pathname === '/about';
  
  const NavLink = ({ to, children }: { to: string, children: React.ReactNode }) => {
    const isActive = location.pathname === to;
    return (
      <Link 
        to={to} 
        className={`relative px-3 py-1.5 text-sm font-bold transition-all duration-300 ${
          isActive 
            ? 'text-primary' 
            : 'text-slate-600 dark:text-slate-300 hover:text-primary'
        }`}
      >
        {children}
        {isActive && (
          <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-primary rounded-full"></span>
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
            <Link to="/" className="flex items-center gap-2 group">
              <div className="size-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                <span className="material-symbols-outlined text-2xl leading-none">forum</span>
              </div>
              <div className="flex flex-col -gap-1">
                <h2 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-none">Club Hub</h2>
                <span className="text-[10px] font-bold text-slate-400 tracking-wider uppercase">Language Exchange</span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              <nav className="flex gap-2">
                <NavLink to="/">Home</NavLink>
                <NavLink to="/hub">Sessions</NavLink>
                <NavLink to="/events/1">Events</NavLink>
                <NavLink to="/about">About</NavLink>
                <NavLink to="/admin/dashboard">Admin</NavLink>
              </nav>
              <div className="h-6 w-px bg-slate-200 dark:bg-slate-800"></div>
              <button className="bg-primary hover:bg-primary-hover text-[#1c160d] text-sm font-bold px-6 py-2.5 rounded-full transition-all hover:scale-105 active:scale-95 shadow-lg shadow-primary/20 hover:shadow-primary/40 flex items-center gap-2">
                <span>Join Club</span>
                <span className="material-symbols-outlined text-lg">arrow_forward</span>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button className="p-2 text-slate-700 dark:text-[#f4eee7] hover:bg-slate-100 dark:hover:bg-white/10 rounded-lg transition-colors">
                <span className="material-symbols-outlined text-3xl">menu</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-grow w-full pt-20">
        <Outlet />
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
                  <Link to="/" className="hover:text-primary transition-colors">Home</Link>
                  <Link to="/hub" className="hover:text-primary transition-colors">Sessions</Link>
                  <Link to="/events/1" className="hover:text-primary transition-colors">Events</Link>
                  <Link to="/about" className="hover:text-primary transition-colors">Mission</Link>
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
};

export default PublicLayout;