import React from 'react';

const PollsPage: React.FC = () => {
  return (
    <div className="flex-grow w-full bg-background-light dark:bg-background-dark min-h-screen font-display text-stone-900 dark:text-stone-100 pb-20 animate-fade-in relative">
        {/* Ambient Background */}
       <div className="fixed top-0 inset-x-0 h-[500px] bg-gradient-to-b from-stone-200/40 via-stone-100/20 to-transparent dark:from-stone-900/40 dark:via-background-dark/0 pointer-events-none -z-10" />

       <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 md:pt-10">

          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
             <div>
                <h1 className="text-4xl font-black text-stone-900 dark:text-white tracking-tight mb-2">Community Pulse</h1>
                <p className="text-stone-500 dark:text-stone-400 font-medium text-lg">Manage polls, analyze sentiment, and drive engagement.</p>
             </div>
             <button className="px-6 py-3 bg-stone-900 dark:bg-white text-white dark:text-stone-900 rounded-full text-sm font-bold shadow-xl shadow-stone-900/10 hover:scale-105 active:scale-95 transition-all flex items-center gap-2">
                <span className="material-symbols-outlined text-[20px]">add</span>
                New Poll
             </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
             
             {/* LEFT MAIN COLUMN (8) */}
             <div className="lg:col-span-8 flex flex-col gap-8">
                
                {/* 1. HERO: Active Poll Card (Dark Theme for emphasis) */}
                <div className="relative rounded-[2.5rem] bg-stone-900 dark:bg-[#1c1917] p-8 md:p-10 text-white shadow-2xl shadow-stone-900/20 overflow-hidden group">
                    {/* Background decoration */}
                    <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-gradient-to-br from-primary/20 to-purple-500/20 rounded-full blur-3xl -mr-20 -mt-20 group-hover:scale-110 transition-transform duration-1000"></div>

                    <div className="relative z-10">
                        <div className="flex justify-between items-start mb-8">
                             <div className="flex items-center gap-3">
                                <span className="relative flex h-3 w-3">
                                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                                </span>
                                <span className="text-xs font-bold uppercase tracking-widest text-stone-400">Live Now</span>
                             </div>
                             <div className="bg-white/10 backdrop-blur-md px-3 py-1 rounded-lg border border-white/10 text-xs font-mono font-bold">
                                Ends in 04:22:10
                             </div>
                        </div>

                        <h2 className="text-3xl md:text-4xl font-black mb-8 leading-tight">What should be the theme for next Friday's mixer?</h2>

                        <div className="space-y-6">
                            {/* Option 1 */}
                            <div className="group/opt">
                                <div className="flex justify-between text-sm font-bold mb-2">
                                    <span className="text-white">Travel Stories ✈️</span>
                                    <span className="text-primary">62%</span>
                                </div>
                                <div className="h-4 w-full bg-white/10 rounded-full overflow-hidden">
                                    <div className="h-full bg-primary w-[62%] relative overflow-hidden">
                                        <div className="absolute inset-0 bg-white/20 animate-shimmer"></div>
                                    </div>
                                </div>
                            </div>
                            {/* Option 2 */}
                             <div className="group/opt">
                                <div className="flex justify-between text-sm font-bold mb-2">
                                    <span className="text-stone-400 group-hover/opt:text-white transition-colors">Food & Culture 🍜</span>
                                    <span className="text-stone-500">28%</span>
                                </div>
                                <div className="h-4 w-full bg-white/10 rounded-full overflow-hidden">
                                    <div className="h-full bg-stone-600 w-[28%] group-hover/opt:bg-stone-500 transition-colors"></div>
                                </div>
                            </div>
                             {/* Option 3 */}
                             <div className="group/opt">
                                <div className="flex justify-between text-sm font-bold mb-2">
                                    <span className="text-stone-400 group-hover/opt:text-white transition-colors">Tech Trends 🤖</span>
                                    <span className="text-stone-500">10%</span>
                                </div>
                                <div className="h-4 w-full bg-white/10 rounded-full overflow-hidden">
                                    <div className="h-full bg-stone-600 w-[10%] group-hover/opt:bg-stone-500 transition-colors"></div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 pt-8 border-t border-white/10 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="flex -space-x-3">
                                    {[1,2,3,4].map(i => (
                                         <div key={i} className="size-8 rounded-full border-2 border-stone-900 bg-stone-700 bg-cover" style={{backgroundImage: `url("https://i.pravatar.cc/100?img=${i+20}")`}}></div>
                                    ))}
                                </div>
                                <span className="text-sm font-bold text-stone-400">+142 votes</span>
                            </div>
                            <button className="text-white text-sm font-bold hover:text-primary transition-colors flex items-center gap-2">
                                View Analytics <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                            </button>
                        </div>
                    </div>
                </div>

                {/* 2. Stats Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                        { label: "Total Votes", val: "842", trend: "+12%", color: "text-stone-900 dark:text-white" },
                        { label: "Engagement", val: "68%", trend: "+5%", color: "text-stone-900 dark:text-white" },
                        { label: "Comments", val: "124", trend: "+22%", color: "text-stone-900 dark:text-white" },
                        { label: "Reach", val: "1.2k", trend: "+8%", color: "text-stone-900 dark:text-white" },
                    ].map((stat, i) => (
                        <div key={i} className="bg-surface-light dark:bg-surface-dark p-6 rounded-[1.5rem] border border-stone-200 dark:border-white/5 shadow-sm">
                            <p className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-2">{stat.label}</p>
                            <p className={`text-3xl font-black ${stat.color} mb-2`}>{stat.val}</p>
                            <span className="text-xs font-bold text-green-600 bg-green-100 dark:bg-green-900/30 px-2 py-1 rounded-full">{stat.trend}</span>
                        </div>
                    ))}
                </div>

                {/* 3. Past Polls List */}
                <div className="bg-surface-light dark:bg-surface-dark rounded-[2.5rem] border border-stone-200 dark:border-white/5 shadow-sm p-8">
                     <div className="flex items-center justify-between mb-6">
                        <h3 className="text-xl font-bold text-stone-900 dark:text-white">History</h3>
                        <button className="p-2 hover:bg-stone-100 dark:hover:bg-white/5 rounded-full text-stone-400 transition-colors">
                            <span className="material-symbols-outlined">filter_list</span>
                        </button>
                     </div>
                     <div className="space-y-4">
                        {[
                            { title: "Best Study Spot?", date: "Oct 20", votes: "156", winner: "Library (40%)", status: "Completed" },
                            { title: "Movie Night Genre", date: "Oct 12", votes: "98", winner: "Horror (55%)", status: "Completed" },
                            { title: "Next Field Trip", date: "Sep 28", votes: "204", winner: "Museum (30%)", status: "Completed" },
                        ].map((poll, i) => (
                            <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-stone-50 dark:bg-white/5 hover:bg-stone-100 dark:hover:bg-white/10 transition-colors group cursor-pointer">
                                <div className="flex items-center gap-4">
                                    <div className="size-12 rounded-xl bg-white dark:bg-surface-dark border border-stone-200 dark:border-white/10 flex items-center justify-center text-stone-400 group-hover:text-primary transition-colors">
                                        <span className="material-symbols-outlined">poll</span>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-stone-900 dark:text-white">{poll.title}</h4>
                                        <p className="text-xs text-stone-500 font-medium">{poll.winner}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-6 text-right">
                                    <div className="hidden sm:block">
                                        <p className="text-xs font-bold text-stone-400 uppercase">Votes</p>
                                        <p className="font-bold text-stone-900 dark:text-white">{poll.votes}</p>
                                    </div>
                                    <span className="px-3 py-1 rounded-full bg-stone-200 dark:bg-white/10 text-stone-600 dark:text-stone-300 text-xs font-bold">
                                        {poll.status}
                                    </span>
                                </div>
                            </div>
                        ))}
                     </div>
                </div>

             </div>

             {/* RIGHT SIDEBAR (4) */}
             <div className="lg:col-span-4 space-y-6">
                
                {/* Drafts Card */}
                <div className="bg-white dark:bg-surface-dark rounded-[2.5rem] p-6 border border-stone-200 dark:border-white/5 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-none">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="font-bold text-lg text-stone-900 dark:text-white">Drafts</h3>
                        <span className="bg-stone-100 dark:bg-white/10 text-stone-600 dark:text-stone-300 px-2 py-1 rounded-lg text-xs font-bold">2</span>
                    </div>
                    <div className="space-y-3">
                         <div className="p-4 rounded-2xl border border-dashed border-stone-300 dark:border-stone-700 hover:border-primary hover:bg-primary/5 cursor-pointer transition-all group">
                             <div className="flex justify-between items-start mb-2">
                                <span className="font-bold text-stone-700 dark:text-stone-200">Holiday Party Theme</span>
                                <span className="material-symbols-outlined text-stone-300 text-sm group-hover:text-primary">edit</span>
                             </div>
                             <p className="text-xs text-stone-400">Last edited 2h ago</p>
                         </div>
                         <div className="p-4 rounded-2xl border border-dashed border-stone-300 dark:border-stone-700 hover:border-primary hover:bg-primary/5 cursor-pointer transition-all group">
                             <div className="flex justify-between items-start mb-2">
                                <span className="font-bold text-stone-700 dark:text-stone-200">Workshop Feedback</span>
                                <span className="material-symbols-outlined text-stone-300 text-sm group-hover:text-primary">edit</span>
                             </div>
                             <p className="text-xs text-stone-400">Last edited 1d ago</p>
                         </div>
                    </div>
                </div>

                {/* AI Suggestions / Trends */}
                <div className="bg-gradient-to-br from-primary/10 to-orange-100 dark:from-primary/10 dark:to-stone-900 rounded-[2.5rem] p-6 border border-primary/10 relative overflow-hidden">
                    <div className="relative z-10">
                        <div className="size-10 rounded-full bg-primary flex items-center justify-center text-white mb-4 shadow-lg shadow-primary/30">
                            <span className="material-symbols-outlined">lightbulb</span>
                        </div>
                        <h3 className="font-bold text-lg text-stone-900 dark:text-white mb-2">Trending Topics</h3>
                        <p className="text-sm text-stone-600 dark:text-stone-300 mb-6 leading-relaxed">
                            Based on recent chat activity, students are talking about these topics:
                        </p>
                        <div className="flex flex-wrap gap-2">
                            {['Music Festivals', 'Finals Prep', 'Summer Trips'].map((tag, i) => (
                                <button key={i} className="px-3 py-1.5 bg-white dark:bg-black/20 rounded-lg text-xs font-bold text-stone-700 dark:text-stone-200 hover:bg-primary hover:text-white transition-colors shadow-sm">
                                    + {tag}
                                </button>
                            ))}
                        </div>
                    </div>
                    {/* Decor */}
                    <div className="absolute -bottom-10 -right-10 size-40 bg-primary/20 rounded-full blur-3xl"></div>
                </div>

                {/* Settings Widget */}
                 <div className="bg-white dark:bg-surface-dark rounded-[2.5rem] p-6 border border-stone-200 dark:border-white/5">
                    <h3 className="font-bold text-lg text-stone-900 dark:text-white mb-4">Quick Settings</h3>
                    <div className="space-y-4">
                         <label className="flex items-center justify-between cursor-pointer group">
                             <span className="text-sm font-medium text-stone-600 dark:text-stone-400 group-hover:text-stone-900 dark:group-hover:text-white transition-colors">Allow Anonymous</span>
                             <div className="w-10 h-6 bg-stone-200 dark:bg-stone-700 rounded-full relative transition-colors group-hover:bg-primary/20">
                                 <div className="absolute left-1 top-1 size-4 bg-white rounded-full shadow-sm"></div>
                             </div>
                         </label>
                         <label className="flex items-center justify-between cursor-pointer group">
                             <span className="text-sm font-medium text-stone-600 dark:text-stone-400 group-hover:text-stone-900 dark:group-hover:text-white transition-colors">Show Results Live</span>
                             <div className="w-10 h-6 bg-primary rounded-full relative">
                                 <div className="absolute right-1 top-1 size-4 bg-white rounded-full shadow-sm"></div>
                             </div>
                         </label>
                    </div>
                 </div>

             </div>
          </div>
       </div>
    </div>
  );
};

export default PollsPage;