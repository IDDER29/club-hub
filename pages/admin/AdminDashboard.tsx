import React from 'react';
import { Link } from 'react-router-dom';

const AdminDashboard: React.FC = () => {
  return (
    <div className="space-y-8 animate-fade-in pb-10">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
           <div className="flex items-center gap-2 mb-2">
             <span className="size-2 rounded-full bg-green-500 animate-pulse"></span>
             <span className="text-xs font-bold uppercase tracking-widest text-stone-500 dark:text-stone-400">System Active</span>
           </div>
          <h1 className="text-4xl font-black tracking-tight text-stone-900 dark:text-white">Good Morning, Sarah.</h1>
          <p className="text-stone-500 dark:text-stone-400 text-lg font-medium mt-1">Here's the pulse of your community today.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-5 py-3 bg-surface-light dark:bg-surface-dark border border-stone-200 dark:border-white/5 rounded-2xl text-sm font-bold hover:bg-stone-50 dark:hover:bg-white/5 transition-all shadow-sm hover:shadow-md text-stone-700 dark:text-stone-200 group">
            <span className="material-symbols-outlined text-[20px] text-stone-400 group-hover:text-primary transition-colors">ios_share</span>
            Export Data
          </button>
          <Link to="/admin/create-event" className="flex items-center gap-2 px-6 py-3 bg-primary text-[#1c160d] rounded-2xl text-sm font-bold hover:bg-primary-hover hover:-translate-y-0.5 transition-all active:translate-y-0 shadow-lg shadow-primary/25">
            <span className="material-symbols-outlined text-[20px]">add</span>
            Create Event
          </Link>
        </div>
      </div>

      {/* Hero & Stats Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8">
        
        {/* Main Event Hero (8 Cols) */}
        <div className="lg:col-span-8 group relative bg-stone-900 rounded-[2.5rem] overflow-hidden shadow-2xl shadow-stone-900/20 aspect-[16/9] md:aspect-[21/10]">
          {/* Background Image */}
          <div 
            className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105 opacity-60" 
            style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBK_390-fnZjYIGMKrLKW1YvWaXe_SMKGhphAucKVanS5Xb87cAP-YSr5XTJEIJOTrDUhdPD2FPS_4YxjPUlDGJfGvp4G4tQtrNlAKwQiaMMAuJaDAXLdifi-vyfkn6PuM4SP9A_GReX4spfL4rhBp86a7vxGUccfUt4NZWI7wbImfxrz5-kbEpnj5kgyBFdqa1qC4fEJZlbiLtDsQZ6LmO8rd4F11mnDupI3rmv01SX84Hj6eAIxLaIYoG3dQ1CYIv8thKvDjPU1w")'}}
          ></div>
          
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-900/50 to-transparent"></div>

          {/* Content */}
          <div className="absolute inset-0 p-8 md:p-10 flex flex-col justify-between">
            <div className="flex justify-between items-start">
               <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-white text-xs font-bold uppercase tracking-wider shadow-lg">
                  <span className="material-symbols-outlined text-sm filled-icon text-primary">event_available</span>
                  Up Next
               </span>
               <button className="p-3 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/10 transition-colors">
                  <span className="material-symbols-outlined block">more_horiz</span>
               </button>
            </div>

            <div>
               <h2 className="text-3xl md:text-5xl font-black text-white mb-6 tracking-tight drop-shadow-md max-w-2xl leading-tight">
                 Global Language Exchange Night
               </h2>
               
               {/* Glass Info Strip */}
               <div className="flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-8 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4 w-fit">
                  <div className="flex items-center gap-3">
                     <div className="p-2 rounded-lg bg-white/10 text-primary">
                        <span className="material-symbols-outlined text-xl">calendar_month</span>
                     </div>
                     <div>
                        <p className="text-[10px] text-stone-300 font-bold uppercase tracking-wider">Date</p>
                        <p className="text-sm font-bold text-white">Thu, Nov 12</p>
                     </div>
                  </div>
                  <div className="w-px h-8 bg-white/10 hidden md:block"></div>
                  <div className="flex items-center gap-3">
                     <div className="p-2 rounded-lg bg-white/10 text-primary">
                        <span className="material-symbols-outlined text-xl">schedule</span>
                     </div>
                     <div>
                        <p className="text-[10px] text-stone-300 font-bold uppercase tracking-wider">Time</p>
                        <p className="text-sm font-bold text-white">6:00 - 8:00 PM</p>
                     </div>
                  </div>
                  <div className="w-px h-8 bg-white/10 hidden md:block"></div>
                   <div className="flex items-center gap-3">
                     <div className="p-2 rounded-lg bg-white/10 text-primary">
                        <span className="material-symbols-outlined text-xl">location_on</span>
                     </div>
                     <div>
                        <p className="text-[10px] text-stone-300 font-bold uppercase tracking-wider">Location</p>
                        <p className="text-sm font-bold text-white">Hall A</p>
                     </div>
                  </div>
               </div>
            </div>
          </div>
        </div>

        {/* Right Column: Widgets (4 Cols) */}
        <div className="lg:col-span-4 flex flex-col gap-6">
           
           {/* Capacity / Velocity Card */}
           <div className="flex-1 bg-surface-light dark:bg-surface-dark rounded-[2.5rem] p-8 shadow-card border border-stone-200 dark:border-white/5 relative overflow-hidden flex flex-col justify-between">
              <div className="flex justify-between items-start mb-6 z-10 relative">
                 <div>
                    <h3 className="text-xl font-bold text-stone-900 dark:text-white">Capacity</h3>
                    <p className="text-sm text-stone-500 font-medium">Live registration velocity</p>
                 </div>
                 <div className="bg-primary/10 text-primary p-2 rounded-xl">
                    <span className="material-symbols-outlined block">trending_up</span>
                 </div>
              </div>

              <div className="relative z-10">
                 <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-6xl font-black text-stone-900 dark:text-white tracking-tighter">45</span>
                    <span className="text-xl font-bold text-stone-400">/ 60</span>
                 </div>
                 
                 {/* Custom Progress Bar */}
                 <div className="h-4 w-full bg-stone-100 dark:bg-stone-800 rounded-full overflow-hidden shadow-inner mb-4">
                    <div className="h-full bg-gradient-to-r from-primary to-orange-400 w-[75%] rounded-full relative">
                        <div className="absolute inset-0 bg-white/20 animate-shimmer w-full h-full"></div>
                    </div>
                 </div>
                 
                 <div className="flex items-center justify-between text-sm font-bold">
                    <span className="px-3 py-1 rounded-lg bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 text-xs uppercase tracking-wide">Filling Fast</span>
                    <span className="text-stone-500">15 spots left</span>
                 </div>
              </div>
              
              {/* Decorative Blur */}
              <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none"></div>
           </div>

           {/* Quick Actions Grid */}
           <div className="grid grid-cols-2 gap-4">
              <div className="bg-white dark:bg-surface-dark p-4 rounded-[1.5rem] border border-stone-200 dark:border-white/5 shadow-sm hover:shadow-md transition-all cursor-pointer group">
                 <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-500 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined">group_add</span>
                 </div>
                 <div className="text-2xl font-black text-stone-900 dark:text-white">8</div>
                 <div className="text-xs font-bold text-stone-500 uppercase">New Members</div>
              </div>
              <div className="bg-white dark:bg-surface-dark p-4 rounded-[1.5rem] border border-stone-200 dark:border-white/5 shadow-sm hover:shadow-md transition-all cursor-pointer group">
                 <div className="w-10 h-10 rounded-full bg-purple-50 dark:bg-purple-900/20 text-purple-500 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined">feedback</span>
                 </div>
                 <div className="text-2xl font-black text-stone-900 dark:text-white">12</div>
                 <div className="text-xs font-bold text-stone-500 uppercase">Feedback</div>
              </div>
           </div>
        </div>
      </div>

      {/* Modern List Section */}
      <div>
         <div className="flex items-center justify-between mb-6 px-2">
            <h3 className="text-2xl font-black text-stone-900 dark:text-white">Recent Sign-ups</h3>
            <button className="text-sm font-bold text-stone-500 hover:text-primary transition-colors flex items-center gap-1">
               View Full List <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </button>
         </div>

         <div className="flex flex-col gap-3">
            {/* Header Row */}
            <div className="grid grid-cols-12 px-6 py-3 text-xs font-bold text-stone-400 uppercase tracking-wider">
               <div className="col-span-5 md:col-span-4">Member</div>
               <div className="col-span-3 hidden md:block">Interest</div>
               <div className="col-span-3 md:col-span-2">Date</div>
               <div className="col-span-2">Status</div>
               <div className="col-span-2 md:col-span-1 text-right">Action</div>
            </div>

            {/* List Items */}
            {[
               { name: "Sarah Chen", role: "Sophomore", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuByT_D0iVvAKnjzaeHqZWN5Z92mUDr6QO8OB5QbYhx8YvLe-CjAle3pxu13ZwAL2d-4yiMAccWJ4bLil1gB22FyFd2UNf7F8X1p-KByAGMY9czMj-dAQpRvF26rqJSW_UEN_326DdwADmWJvgoNN3h-iTvmwu3hvQkkTjbR_A7uqVLyV68HEbwN6PPXJi5QcxCjqOqOaWEo7-AnB2G5kK18wizWpvMf_1-C7pjX7wktjNGbIdU-5igi5ZD29p1sBU2TQOuwV6iUO7I", lang: "Mandarin", status: "Going" },
               { name: "Marco Rossini", role: "Faculty", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuC95i5CzZ3JakvSjIESU3WlHuCipRCnqZ_XvRaIgbbnP92ZTKE0qAGK6rH6WTRD9DOtbg1r77tNoeK9QQD7dw1RFpaSRnE9W1_aighq83TCXR0UVEuX7c73B0zzmF7Vm852ks2Yj9s1LTMrkrvolhHIGvYZL_ajso7Udrwcnpnbgt1VhvcaRD0AWRBoGwhKgod5EIvg0zbfEaeM6PMqIUral6xBIbNVFVjBhtjOW33qFiD5ghGyvnxHqa_CsFUTAA5CuGzYWHA06Sg", lang: "Italian", status: "Waitlist" },
               { name: "Elena Gomez", role: "Senior", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAEavFAPL4LHXHCCFe2dT7NhnnpI7HocctqAicR9Rxsi0UmIOJG59cCuHZd7zEwJ6o8caUbtxixxiMIH6z2QIxbWGOzmfacHECM9CWbIk-hro9IrGodNpNXOLYlbFW3KzgPEV9Eqtn8ZnQaaED6cVWkZXzPC8OYD6kMQU2iEi4dpuQL4J1JpZlRY0RhFr1JTk9oTc3i2fiGzCpN51ccUATiBjIvf315ttqYWH0-f5VJG_PLbx3Nz15Wct3g0bRTaZDveXOO2SGEUV4", lang: "Spanish", status: "Going" },
            ].map((user, i) => (
               <div key={i} className="group grid grid-cols-12 items-center p-4 bg-surface-light dark:bg-surface-dark rounded-2xl shadow-sm border border-stone-200 dark:border-white/5 hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300">
                  <div className="col-span-5 md:col-span-4 flex items-center gap-4">
                     <div className="size-10 md:size-12 rounded-full bg-cover bg-center border-2 border-stone-100 dark:border-white/10" style={{backgroundImage: `url('${user.img}')`}}></div>
                     <div>
                        <p className="font-bold text-stone-900 dark:text-white text-sm md:text-base">{user.name}</p>
                        <p className="text-xs text-stone-500 font-medium">{user.role}</p>
                     </div>
                  </div>
                  <div className="col-span-3 hidden md:flex">
                     <span className="px-3 py-1 rounded-lg bg-stone-100 dark:bg-white/5 text-stone-600 dark:text-stone-300 text-xs font-bold border border-stone-200 dark:border-white/10">
                        {user.lang}
                     </span>
                  </div>
                  <div className="col-span-3 md:col-span-2 text-sm font-medium text-stone-500">
                     Nov 12, 2:30 PM
                  </div>
                  <div className="col-span-2">
                     <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold border ${user.status === 'Going' ? 'bg-green-100 text-green-700 border-green-200 dark:bg-green-900/30 dark:text-green-400 dark:border-green-800' : 'bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-900/30 dark:text-amber-400 dark:border-amber-800'}`}>
                        <span className={`size-1.5 rounded-full ${user.status === 'Going' ? 'bg-green-500' : 'bg-amber-500'}`}></span>
                        {user.status}
                     </span>
                  </div>
                  <div className="col-span-2 md:col-span-1 text-right">
                     <button className="size-8 rounded-full hover:bg-stone-100 dark:hover:bg-white/10 flex items-center justify-center text-stone-400 transition-colors">
                        <span className="material-symbols-outlined">more_vert</span>
                     </button>
                  </div>
               </div>
            ))}
         </div>
      </div>
    </div>
  );
};

export default AdminDashboard;