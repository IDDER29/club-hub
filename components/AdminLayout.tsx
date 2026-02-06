import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';

const AdminLayout: React.FC = () => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-stone-900 dark:text-stone-100 h-screen flex overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-surface-light dark:bg-surface-dark border-r border-stone-200 dark:border-white/5 flex flex-col shrink-0 transition-colors duration-200 hidden md:flex z-20 shadow-xl shadow-stone-200/50 dark:shadow-none">
        <div className="p-6 flex items-center gap-3">
          <div 
            className="bg-center bg-no-repeat bg-cover rounded-xl size-10 shrink-0 shadow-inner" 
            style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBGwEsOPHA6yIRTFpdX-gzFw-QcU7DnJtErbZy7AwcyO1gXpKzIyd_bj89F_wd-SSBarW2xSv3wkgaAeEwnLxVwnWBT9yiDGQtwdQdlYLCgppFBNW1hgldebS93MiWs-7jBzOPH-ffMJflchMsqh7-NY6MZtes36k8QrG6Mp5N70x-_bbtwUg8zhCHTSG6AGTkUQ9em8d9-Ddp178fYWwVCXjrh8ETm36irzK20qylQPZXV9yTTAFWSaHAuNYqT3u5RTfbb5ZOuaf4")'}}
          ></div>
          <div className="flex flex-col overflow-hidden">
            <h1 className="text-sm font-black leading-tight truncate">Club Admin</h1>
            <p className="text-stone-500 dark:text-stone-400 text-xs truncate font-medium">Management Portal</p>
          </div>
        </div>

        <nav className="flex-1 px-4 py-2 space-y-1.5 overflow-y-auto">
          <Link 
            to="/admin/dashboard" 
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all group font-bold ${isActive('/admin/dashboard') ? 'bg-primary/10 text-primary dark:text-primary' : 'text-stone-500 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-white/5 hover:text-stone-900 dark:hover:text-stone-200'}`}
          >
            <span className={`material-symbols-outlined text-[20px] ${isActive('/admin/dashboard') ? 'filled-icon' : ''}`}>dashboard</span>
            <span className="text-sm">Dashboard</span>
          </Link>
          <Link 
            to="/admin/create-event" 
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all group font-bold ${isActive('/admin/create-event') ? 'bg-primary/10 text-primary dark:text-primary' : 'text-stone-500 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-white/5 hover:text-stone-900 dark:hover:text-stone-200'}`}
          >
            <span className={`material-symbols-outlined text-[20px] ${isActive('/admin/create-event') ? 'filled-icon' : ''}`}>add_circle</span>
            <span className="text-sm">Create Event</span>
          </Link>
          <Link 
            to="/admin/polls" 
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all group font-bold ${isActive('/admin/polls') ? 'bg-primary/10 text-primary dark:text-primary' : 'text-stone-500 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-white/5 hover:text-stone-900 dark:hover:text-stone-200'}`}
          >
            <span className={`material-symbols-outlined text-[20px] ${isActive('/admin/polls') ? 'filled-icon' : ''}`}>poll</span>
            <span className="text-sm">Polls</span>
          </Link>
           
           <div className="pt-4 mt-4 border-t border-stone-100 dark:border-white/5">
            <Link 
                to="/" 
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-stone-500 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-white/5 hover:text-stone-900 dark:hover:text-stone-200 transition-colors group font-medium"
            >
                <span className="material-symbols-outlined text-[20px]">public</span>
                <span className="text-sm">View Public Site</span>
            </Link>
           </div>
        </nav>

        <div className="p-4 border-t border-stone-200 dark:border-white/5">
          <button className="flex items-center gap-3 w-full px-3 py-2 rounded-xl text-stone-500 dark:text-stone-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/10 dark:hover:text-red-400 transition-colors font-medium">
            <span className="material-symbols-outlined text-[20px]">logout</span>
            <span className="text-sm">Log Out</span>
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col h-full min-w-0">
         {/* Mobile Header */}
        <header className="h-16 bg-surface-light dark:bg-surface-dark border-b border-stone-200 dark:border-white/5 flex items-center justify-between px-6 shrink-0 z-10 md:hidden">
            <div className="flex items-center gap-4">
                 <button className="text-stone-500 hover:text-stone-700 dark:text-stone-400">
                    <span className="material-symbols-outlined">menu</span>
                </button>
                <h2 className="text-lg font-bold tracking-tight">Admin</h2>
            </div>
        </header>
        
        {/* Desktop Header Content */}
        <header className="h-20 bg-background-light dark:bg-background-dark/50 backdrop-blur-md border-b border-stone-200 dark:border-white/5 hidden md:flex items-center justify-end px-8 shrink-0 z-10 sticky top-0">
           <div className="flex items-center gap-4">
                {/* Search */}
                <div className="hidden md:flex items-center bg-white dark:bg-surface-dark-dim rounded-full px-4 py-2.5 w-72 border border-stone-200 dark:border-white/5 focus-within:border-primary/50 focus-within:ring-4 focus-within:ring-primary/10 transition-all shadow-sm">
                    <span className="material-symbols-outlined text-stone-400 text-[20px]">search</span>
                    <input className="bg-transparent border-none text-sm w-full focus:ring-0 placeholder:text-stone-400 ml-2 text-stone-900 dark:text-white p-0 font-medium" placeholder="Search events or members..." type="text"/>
                </div>
                {/* Actions */}
                <div className="flex items-center gap-3 pl-2">
                    <button className="p-2.5 rounded-full bg-white dark:bg-surface-dark-dim border border-stone-200 dark:border-white/5 text-stone-500 hover:text-primary hover:border-primary/30 dark:text-stone-400 transition-all relative shadow-sm hover:shadow-md">
                        <span className="material-symbols-outlined text-[20px] block">notifications</span>
                        <span className="absolute top-2.5 right-3 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-[#182430]"></span>
                    </button>
                    <button className="p-2.5 rounded-full bg-white dark:bg-surface-dark-dim border border-stone-200 dark:border-white/5 text-stone-500 hover:text-primary hover:border-primary/30 dark:text-stone-400 transition-all shadow-sm hover:shadow-md">
                        <span className="material-symbols-outlined text-[20px] block">settings</span>
                    </button>
                    <div className="w-10 h-10 rounded-full bg-stone-200 dark:bg-stone-700 ml-2 overflow-hidden cursor-pointer border-2 border-white dark:border-surface-dark shadow-md hover:scale-105 transition-transform" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBE8OgcSaT3Op8pm8sr3YkBzOM9bErei6istK5lYZO76qzuvtCFSAh4OWKBcpyQmFv3MsSkcsD_YoCbLShPW3MMOtpveO2A0D0t8TslwNA9LBv1Fka4owa4QeDahvobHvVJPuAlSnsdKPFQIiVZLQf2eNfmgilDTrSBT_YjBCrOeE-HovDiBJzROD7VGMC-lRfw_4JO_mWvMo8NbmO93WMIOFiGvVXNwu5vcjRzTJj3FezMhuMbWFGBd_fpT713WerN_8J_XF__Pio')", backgroundSize: 'cover'}}></div>
                </div>
            </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 md:p-8 scroll-smooth">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;