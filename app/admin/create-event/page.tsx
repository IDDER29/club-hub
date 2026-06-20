'use client';

import { useState, useActionState } from 'react';
import Link from 'next/link';
import { createEvent, type CreateEventState } from '@/app/admin/actions';

const initialState: CreateEventState = { fieldErrors: {} };

export default function CreateEvent() {
  const [coverIndex, setCoverIndex] = useState(0);
  const [state, formAction, isPending] = useActionState(createEvent, initialState);
  const covers = [
     "https://lh3.googleusercontent.com/aida-public/AB6AXuBuWXMu5n8GD0TO6qYVL6-bs532q6l1Y8xO2ps88JJFbrjR0Q2NYyRZ7RcgFRDDrVP4ldkRvlvKAX13uKHV_0llrBrEhCOVYAziRFECCy3HhEQciPG1Wyooqc94yVS9wob_0HxQVcufnCmi2AQpIHrq3tJMFS__VENwpaYby7KZ9bN7jCX1r2A0FAasGxivAmP3nDjO2ewebFrFqQBA4HPwDq8-g4YDP86ysZpFOR-Suz9M12YgACKGl57Fd61TBO8EP6ZPJevrCSk",
     "https://lh3.googleusercontent.com/aida-public/AB6AXuCzCVwvbqtlFOmFbkRE3bYDsLGnY6--be-GnT9j5gllwIH0BlC3NAdQGareVPxwhcgFqDK6Gud-SDU05v2eILMZ8Sgm4XoJw4ymVYF0RiApk2mT3TskwwEZ2zAN6czJ_gnxa1ZUOyl6vqvgD4Rx6sph6fZ2DVDroiySp9taiE2FnIwaeMP84nD6m9c3CoDksA-OhFa6JIItSGjjkWo_VTPVxNcuvSFZbT5ClGtR2qw_ZgC8wJ07CrsFAr2mL5sCtR-cPxg2IafTkuo",
     "https://lh3.googleusercontent.com/aida-public/AB6AXuBmMZqDrLgRhYCeBFxNWDJw1ZdWoTPTthKyaTKsvJMa2MoD-K-BfRE_f3KSkC4T-OWiALSm2iMyBSiRB1lfgy9nlt8s-UmX6KB_bcRCiX_gYRrVKKNuHU7LFqh3A5wNEtWnjXMdiItfg07Pz0l0dG-ZPRQzO-vPAAZyAubFS8I5JXS66P2f1_74k6y0r4Cijgp5Y-XevlDmJD1ytwMj2mOSB8l-hIBE4lVjBQIRxUdPSja7hBPWWj_MlUJtoE25Wa2PM-dI1IWcfV8"
  ];

  return (
    <div className="flex-grow w-full bg-background-light dark:bg-background-dark min-h-screen font-display text-stone-900 dark:text-stone-100 pb-20 animate-fade-in relative">
       {/* Ambient Background */}
       <div className="fixed top-0 inset-x-0 h-[500px] bg-gradient-to-b from-stone-200/40 via-stone-100/20 to-transparent dark:from-stone-900/40 dark:via-background-dark/0 pointer-events-none -z-10" />

       <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 md:pt-10">
        <form action={formAction}>
          <input type="hidden" name="coverImageUrl" value={covers[coverIndex]} />
          {state.serverError && (
            <div className="mb-4 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl text-red-600 dark:text-red-400 text-sm font-bold">
              {state.serverError}
            </div>
          )}

          {/* Admin Toolbar (Floating) */}
          <nav className="flex items-center justify-between mb-8 sticky top-6 z-40 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md p-2 rounded-full border border-stone-200 dark:border-white/10 shadow-lg">
             <Link href="/admin/dashboard" className="px-4 py-2 rounded-full hover:bg-stone-100 dark:hover:bg-white/5 text-sm font-bold text-stone-500 transition-colors">
                Cancel
             </Link>
             <div className="flex items-center gap-2">
                 <span className="text-xs font-bold uppercase tracking-wider text-stone-400 mr-2 hidden sm:block">Draft Mode</span>
                 <button
                    type="submit"
                    disabled={isPending}
                    className="px-6 py-2.5 bg-stone-900 dark:bg-white text-white dark:text-stone-900 rounded-full text-sm font-bold shadow-lg hover:scale-105 active:scale-95 transition-all flex items-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
                 >
                    <span className={`material-symbols-outlined text-[18px] ${isPending ? 'animate-spin' : ''}`}>
                      {isPending ? 'progress_activity' : 'rocket_launch'}
                    </span>
                    {isPending ? 'Publishing…' : 'Publish'}
                 </button>
             </div>
          </nav>

          {/* Grid Layout (Matches Event Details) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">

             {/* LEFT COLUMN: Content Editor (7 cols) */}
             <div className="lg:col-span-7 flex flex-col gap-10">

                {/* 1. Hero Image Selector */}
                <div className="group relative rounded-[2.5rem] overflow-hidden aspect-[16/10] shadow-2xl shadow-stone-900/5 border border-stone-200 dark:border-white/5 bg-stone-100 dark:bg-white/5">
                    <img
                        src={covers[coverIndex]}
                        className="w-full h-full object-cover transition-transform duration-700"
                        alt="Event Cover"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-4">
                        <div className="flex gap-2">
                            {covers.map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => setCoverIndex(i)}
                                    className={`w-3 h-3 rounded-full ${i === coverIndex ? 'bg-white' : 'bg-white/30 hover:bg-white/60'} transition-all`}
                                />
                            ))}
                        </div>
                        <button className="px-4 py-2 bg-white/20 backdrop-blur-md border border-white/30 rounded-full text-white text-xs font-bold uppercase hover:bg-white/30 transition-colors">
                            Change Cover
                        </button>
                    </div>
                </div>

                {/* 2. Title & Host */}
                <div className="space-y-6">
                   <div className="relative group">
                       <textarea
                           name="title"
                           className="w-full bg-transparent border-none p-0 text-4xl md:text-5xl font-black text-stone-900 dark:text-white leading-[1.1] tracking-tight placeholder:text-stone-300 dark:placeholder:text-stone-700 resize-none focus:ring-0"
                           placeholder="Untitled Event Name"
                           rows={2}
                       />
                       <div className="absolute top-0 -left-8 opacity-0 group-hover:opacity-100 transition-opacity text-stone-300">
                           <span className="material-symbols-outlined">edit</span>
                       </div>
                   </div>
                   {state.fieldErrors.title && (
                     <p className="text-red-500 text-xs font-bold -mt-2">{state.fieldErrors.title}</p>
                   )}

                   <div className="flex items-center gap-6 p-4 bg-surface-light dark:bg-surface-dark rounded-2xl border border-stone-200 dark:border-white/5 w-fit">
                      <div className="flex items-center gap-3">
                         <div className="w-10 h-10 rounded-full bg-stone-200 dark:bg-stone-700 flex items-center justify-center text-stone-500">
                             <span className="material-symbols-outlined">person</span>
                         </div>
                         <div>
                            <p className="text-xs font-bold text-stone-400 uppercase">Host</p>
                            <p className="font-bold text-stone-900 dark:text-white">Admin</p>
                         </div>
                      </div>
                      <div className="w-px h-8 bg-stone-200 dark:bg-white/10"></div>
                      <div>
                            <p className="text-xs font-bold text-stone-400 uppercase">Club</p>
                            <select className="bg-transparent border-none p-0 font-bold text-stone-900 dark:text-white text-sm focus:ring-0 cursor-pointer">
                                <option>Spanish Exchange</option>
                                <option>French Circle</option>
                            </select>
                      </div>
                   </div>
                </div>

                {/* 3. Description Editor */}
                <div className="space-y-4">
                    <div className="flex items-center gap-2 mb-2 text-stone-400">
                        <span className="material-symbols-outlined text-sm">notes</span>
                        <span className="text-xs font-bold uppercase tracking-wider">Description</span>
                    </div>
                    <div className="bg-surface-light dark:bg-surface-dark rounded-[2rem] p-6 border border-stone-200 dark:border-white/5 shadow-sm min-h-[300px]">
                         <textarea
                            name="description"
                            className="w-full h-full bg-transparent border-none focus:ring-0 text-lg text-stone-600 dark:text-stone-300 leading-relaxed font-medium placeholder:text-stone-300 resize-none"
                            placeholder="Write your event story here... What should students expect?"
                            rows={12}
                         />
                    </div>
                </div>

                {/* 4. Tags/Expectations */}
                <div className="border-t border-stone-200 dark:border-white/5 pt-8">
                     <h3 className="text-lg font-bold text-stone-900 dark:text-white mb-4 flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary">verified</span>
                        What to expect
                     </h3>
                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                         {['Safe Space', 'Ice-breakers'].map((tag, i) => (
                             <div key={i} className="group cursor-pointer flex items-center gap-3 p-4 bg-surface-light dark:bg-surface-dark rounded-2xl border border-stone-200 dark:border-white/5 hover:border-primary/50 transition-colors">
                                 <span className="material-symbols-outlined text-stone-400 group-hover:text-primary">check_circle</span>
                                 <input type="text" defaultValue={tag} className="bg-transparent border-none p-0 font-bold text-stone-700 dark:text-stone-200 focus:ring-0 w-full" />
                                 <span className="material-symbols-outlined text-stone-300 hover:text-red-500">close</span>
                             </div>
                         ))}
                         <button className="flex items-center justify-center gap-2 p-4 rounded-2xl border border-dashed border-stone-300 dark:border-stone-700 text-stone-400 hover:text-primary hover:border-primary hover:bg-primary/5 transition-all font-bold">
                             <span className="material-symbols-outlined">add</span>
                             Add Tag
                         </button>
                     </div>
                </div>

             </div>

             {/* RIGHT COLUMN: Logistics Editor (5 cols) */}
             <div className="lg:col-span-5">
                <div className="sticky top-32 space-y-6">

                   {/* Logistics Card */}
                   <div className="bg-white dark:bg-surface-dark rounded-[2.5rem] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-none border border-stone-200 dark:border-white/5 relative overflow-hidden">

                      {/* Price / Capacity Header */}
                      <div className="flex justify-between items-start mb-8">
                         <div>
                            <p className="text-stone-500 font-bold uppercase text-xs tracking-wider mb-1">Price</p>
                            <div className="flex items-center gap-1">
                                <span className="text-2xl font-black text-stone-900 dark:text-white">$</span>
                                <input type="number" placeholder="0" className="w-20 bg-transparent border-none p-0 text-4xl font-black text-stone-900 dark:text-white placeholder:text-stone-300 focus:ring-0" />
                            </div>
                         </div>
                         <div className="text-right">
                             <label className="text-stone-500 font-bold uppercase text-xs tracking-wider mb-1 block">Capacity</label>
                             <input type="number" name="capacity" min="1" placeholder="∞" className="w-16 bg-stone-100 dark:bg-white/5 border-none rounded-lg py-1 px-2 text-right font-bold text-stone-900 dark:text-white focus:ring-primary/50" />
                         </div>
                      </div>

                      {/* Timeline Inputs */}
                      <div className="space-y-6 mb-8 relative">
                          <div className="absolute left-[19px] top-2 bottom-2 w-0.5 bg-stone-100 dark:bg-white/10"></div>

                          {/* Date */}
                          <div className="flex gap-4 relative z-10 group">
                              <div className="w-10 h-10 rounded-full bg-white dark:bg-surface-dark border border-stone-200 dark:border-white/10 flex items-center justify-center shrink-0 shadow-sm text-stone-500 group-focus-within:text-primary group-focus-within:border-primary">
                                  <span className="material-symbols-outlined text-[20px]">calendar_month</span>
                              </div>
                              <div className="flex-1">
                                  <p className="text-xs font-bold text-stone-400 uppercase mb-0.5">Date</p>
                                  <input type="date" name="date" className="w-full bg-stone-50 dark:bg-white/5 border-none rounded-xl px-3 py-2 font-bold text-stone-900 dark:text-white focus:ring-2 focus:ring-primary/20" />
                                  {state.fieldErrors.date && (
                                    <p className="text-red-500 text-xs font-bold mt-1">{state.fieldErrors.date}</p>
                                  )}
                              </div>
                          </div>

                          {/* Time */}
                          <div className="flex gap-4 relative z-10 group">
                              <div className="w-10 h-10 rounded-full bg-white dark:bg-surface-dark border border-stone-200 dark:border-white/10 flex items-center justify-center shrink-0 shadow-sm text-stone-500 group-focus-within:text-primary group-focus-within:border-primary">
                                  <span className="material-symbols-outlined text-[20px]">schedule</span>
                              </div>
                              <div className="flex-1 grid grid-cols-2 gap-2">
                                  <div>
                                     <p className="text-xs font-bold text-stone-400 uppercase mb-0.5">Start</p>
                                     <input type="time" name="startTime" className="w-full bg-stone-50 dark:bg-white/5 border-none rounded-xl px-3 py-2 font-bold text-stone-900 dark:text-white focus:ring-2 focus:ring-primary/20" />
                                     {state.fieldErrors.startTime && (
                                       <p className="text-red-500 text-xs font-bold mt-1">{state.fieldErrors.startTime}</p>
                                     )}
                                  </div>
                                  <div>
                                     <p className="text-xs font-bold text-stone-400 uppercase mb-0.5">End</p>
                                     <input type="time" name="endTime" className="w-full bg-stone-50 dark:bg-white/5 border-none rounded-xl px-3 py-2 font-bold text-stone-900 dark:text-white focus:ring-2 focus:ring-primary/20" />
                                     {state.fieldErrors.endTime && (
                                       <p className="text-red-500 text-xs font-bold mt-1">{state.fieldErrors.endTime}</p>
                                     )}
                                  </div>
                              </div>
                          </div>

                          {/* Location */}
                           <div className="flex gap-4 relative z-10 group">
                              <div className="w-10 h-10 rounded-full bg-white dark:bg-surface-dark border border-stone-200 dark:border-white/10 flex items-center justify-center shrink-0 shadow-sm text-stone-500 group-focus-within:text-primary group-focus-within:border-primary">
                                  <span className="material-symbols-outlined text-[20px]">location_on</span>
                              </div>
                              <div className="flex-1">
                                  <p className="text-xs font-bold text-stone-400 uppercase mb-0.5">Location</p>
                                  <input type="text" name="location" placeholder="e.g. Student Union 304" className="w-full bg-stone-50 dark:bg-white/5 border-none rounded-xl px-3 py-2 font-bold text-stone-900 dark:text-white focus:ring-2 focus:ring-primary/20 placeholder:text-stone-400" />
                              </div>
                          </div>
                      </div>

                      <div className="p-4 bg-stone-50 dark:bg-white/5 rounded-2xl border border-stone-100 dark:border-white/5">
                         <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-bold text-stone-700 dark:text-white">Registration Required?</span>
                            <div className="relative inline-block w-10 h-6 align-middle select-none transition duration-200 ease-in">
                                <input type="checkbox" name="toggle" id="toggle" className="toggle-checkbox absolute block w-4 h-4 rounded-full bg-white border-4 appearance-none cursor-pointer checked:right-0 checked:border-primary"/>
                                <label htmlFor="toggle" className="toggle-label block overflow-hidden h-6 rounded-full bg-stone-300 cursor-pointer"></label>
                            </div>
                         </div>
                         <p className="text-xs text-stone-500">If checked, students must RSVP to attend.</p>
                      </div>

                   </div>

                   {/* Settings / Visibility */}
                   <div className="bg-white dark:bg-surface-dark rounded-[2rem] p-6 border border-stone-200 dark:border-white/5">
                        <h3 className="text-sm font-bold text-stone-400 uppercase tracking-wider mb-4">Visibility Settings</h3>
                        <div className="space-y-3">
                             <label className="flex items-center gap-3 cursor-pointer group">
                                 <input type="radio" name="visibility" className="text-primary focus:ring-primary bg-stone-200 border-none" defaultChecked />
                                 <span className="font-bold text-stone-700 dark:text-stone-200 group-hover:text-primary transition-colors">Public (Everyone)</span>
                             </label>
                             <label className="flex items-center gap-3 cursor-pointer group">
                                 <input type="radio" name="visibility" className="text-primary focus:ring-primary bg-stone-200 border-none" />
                                 <span className="font-bold text-stone-700 dark:text-stone-200 group-hover:text-primary transition-colors">Members Only</span>
                             </label>
                             <label className="flex items-center gap-3 cursor-pointer group">
                                 <input type="radio" name="visibility" className="text-primary focus:ring-primary bg-stone-200 border-none" />
                                 <span className="font-bold text-stone-700 dark:text-stone-200 group-hover:text-primary transition-colors">Private (Link Only)</span>
                             </label>
                        </div>
                   </div>

                </div>
             </div>
          </div>
        </form>
       </div>
    </div>
  );
}
