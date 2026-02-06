import React from 'react';
import { Link } from 'react-router-dom';

const EventDetailsPage: React.FC = () => {
  return (
    <div className="flex-grow w-full bg-background-light dark:bg-background-dark min-h-screen font-display text-stone-900 dark:text-stone-100 pb-20 animate-fade-in">
       {/* Ambient Background */}
       <div className="fixed top-0 inset-x-0 h-[500px] bg-gradient-to-b from-stone-200/40 via-stone-100/20 to-transparent dark:from-stone-900/40 dark:via-background-dark/0 pointer-events-none -z-10" />

       <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 md:pt-10">
          
          {/* Breadcrumb / Top Nav */}
          <nav className="flex items-center justify-between mb-8">
             <Link to="/hub" className="inline-flex items-center gap-2 text-sm font-bold text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-white transition-colors group">
                <div className="p-2 bg-white dark:bg-surface-dark rounded-full border border-stone-200 dark:border-white/10 shadow-sm group-hover:scale-105 transition-transform">
                    <span className="material-symbols-outlined text-[16px] block">arrow_back</span>
                </div>
                <span>Back to Hub</span>
             </Link>
             <div className="flex gap-2">
                 <button className="p-2.5 bg-white dark:bg-surface-dark rounded-full border border-stone-200 dark:border-white/10 text-stone-500 hover:text-primary transition-colors shadow-sm">
                    <span className="material-symbols-outlined text-[20px] block">share</span>
                 </button>
                 <button className="p-2.5 bg-white dark:bg-surface-dark rounded-full border border-stone-200 dark:border-white/10 text-stone-500 hover:text-red-500 transition-colors shadow-sm">
                    <span className="material-symbols-outlined text-[20px] block">favorite</span>
                 </button>
             </div>
          </nav>

          {/* Grid Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
             
             {/* LEFT COLUMN: Main Content (7 cols) */}
             <div className="lg:col-span-7 flex flex-col gap-10">
                
                {/* 1. Hero Image (Rounded & Contained) */}
                <div className="relative rounded-[2.5rem] overflow-hidden aspect-[16/10] shadow-2xl shadow-stone-900/5 group border border-stone-200 dark:border-white/5">
                    <img 
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuBuWXMu5n8GD0TO6qYVL6-bs532q6l1Y8xO2ps88JJFbrjR0Q2NYyRZ7RcgFRDDrVP4ldkRvlvKAX13uKHV_0llrBrEhCOVYAziRFECCy3HhEQciPG1Wyooqc94yVS9wob_0HxQVcufnCmi2AQpIHrq3tJMFS__VENwpaYby7KZ9bN7jCX1r2A0FAasGxivAmP3nDjO2ewebFrFqQBA4HPwDq8-g4YDP86ysZpFOR-Suz9M12YgACKGl57Fd61TBO8EP6ZPJevrCSk" 
                        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                        alt="Event Cover"
                    />
                    <div className="absolute top-4 left-4 bg-white/90 dark:bg-black/80 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm border border-white/20">
                        Workshop
                    </div>
                </div>

                {/* 2. Event Header Info */}
                <div>
                   <h1 className="text-4xl md:text-5xl font-black text-stone-900 dark:text-white leading-[1.1] mb-6 tracking-tight">
                      Stories That Shape Us:<br/>
                      <span className="text-stone-400">A Narrative Workshop</span>
                   </h1>
                   
                   <div className="flex items-center gap-6">
                      <div className="flex items-center gap-3">
                         <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white dark:border-surface-dark shadow-md">
                            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAEavFAPL4LHXHCCFe2dT7NhnnpI7HocctqAicR9Rxsi0UmIOJG59cCuHZd7zEwJ6o8caUbtxixxiMIH6z2QIxbWGOzmfacHECM9CWbIk-hro9IrGodNpNXOLYlbFW3KzgPEV9Eqtn8ZnQaaED6cVWkZXzPC8OYD6kMQU2iEi4dpuQL4J1JpZlRY0RhFr1JTk9oTc3i2fiGzCpN51ccUATiBjIvf315ttqYWH0-f5VJG_PLbx3Nz15Wct3g0bRTaZDveXOO2SGEUV4" className="w-full h-full object-cover"/>
                         </div>
                         <div>
                            <p className="text-xs font-bold text-stone-400 uppercase">Hosted by</p>
                            <p className="font-bold text-stone-900 dark:text-white">Elena Rodriguez</p>
                         </div>
                      </div>
                      <div className="w-px h-8 bg-stone-200 dark:bg-white/10"></div>
                      <div>
                            <p className="text-xs font-bold text-stone-400 uppercase">Club</p>
                            <p className="font-bold text-stone-900 dark:text-white">Spanish Exchange</p>
                      </div>
                   </div>
                </div>

                {/* 3. Description & Details */}
                <div className="space-y-8">
                    <div className="prose dark:prose-invert max-w-none prose-lg text-stone-600 dark:text-stone-300 font-medium">
                        <p>
                            Join us for an intimate evening of storytelling where we bridge cultures through shared experiences. This session focuses on <strong className="text-stone-900 dark:text-white">personal narratives</strong> that define who we are—our turning points, our mentors, and our childhood memories.
                        </p>
                        <p>
                            Beginners and fluent speakers are all welcome! We will break into small groups of 4-5 people to ensure everyone gets a comfortable space to speak and listen.
                        </p>
                    </div>

                    {/* Vibe Check Grid */}
                    <div>
                        <h3 className="text-lg font-bold text-stone-900 dark:text-white mb-4 flex items-center gap-2">
                           <span className="material-symbols-outlined text-primary">verified</span>
                           What to expect
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {['Safe Space', 'Ice-breakers', 'Boba Tea', 'Small Groups'].map((item, i) => (
                                <div key={i} className="flex items-center gap-3 p-4 bg-surface-light dark:bg-surface-dark rounded-2xl border border-stone-200 dark:border-white/5">
                                    <span className="material-symbols-outlined text-stone-400">check_circle</span>
                                    <span className="font-bold text-stone-700 dark:text-stone-200">{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* 4. Attendees Facepile */}
                <div className="pt-8 border-t border-stone-200 dark:border-white/5">
                   <div className="flex items-center justify-between mb-4">
                      <h3 className="font-bold text-lg text-stone-900 dark:text-white">Who's going</h3>
                      <button className="text-primary text-sm font-bold hover:underline">View all</button>
                   </div>
                   <div className="flex flex-wrap gap-3">
                      {[1,2,3,4,5,6,7].map(i => (
                         <div key={i} className="w-12 h-12 rounded-2xl bg-stone-200 dark:bg-white/5 border border-white dark:border-white/5 bg-cover shadow-sm" style={{backgroundImage: `url("https://i.pravatar.cc/100?img=${i+10}")`}}></div>
                      ))}
                      <div className="w-12 h-12 rounded-2xl bg-stone-100 dark:bg-white/5 flex items-center justify-center text-xs font-bold text-stone-500 border border-dashed border-stone-300 dark:border-white/20">
                         +18
                      </div>
                   </div>
                </div>

             </div>

             {/* RIGHT COLUMN: Sticky Action Card (5 cols) */}
             <div className="lg:col-span-5">
                <div className="sticky top-24 space-y-6">
                   
                   {/* Main Action Card */}
                   <div className="bg-white dark:bg-surface-dark rounded-[2.5rem] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-none border border-stone-200 dark:border-white/5 relative overflow-hidden">
                      <div className="flex justify-between items-start mb-8">
                         <div>
                            <p className="text-stone-500 font-bold uppercase text-xs tracking-wider mb-1">Total Free</p>
                            <h2 className="text-4xl font-black text-stone-900 dark:text-white">$0</h2>
                         </div>
                         <div className="text-right">
                             <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400 text-xs font-bold border border-green-200 dark:border-green-900/50">
                                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                                12 Spots Left
                             </div>
                         </div>
                      </div>

                      {/* Timeline Vertical */}
                      <div className="space-y-6 mb-8 relative">
                          {/* Vertical Line */}
                          <div className="absolute left-[19px] top-2 bottom-2 w-0.5 bg-stone-100 dark:bg-white/10"></div>
                          
                          <div className="flex gap-4 relative z-10">
                              <div className="w-10 h-10 rounded-full bg-white dark:bg-surface-dark border border-stone-200 dark:border-white/10 flex items-center justify-center shrink-0 shadow-sm text-stone-500">
                                  <span className="material-symbols-outlined text-[20px]">calendar_month</span>
                              </div>
                              <div>
                                  <p className="text-xs font-bold text-stone-400 uppercase mb-0.5">Date</p>
                                  <p className="font-bold text-stone-900 dark:text-white">Thursday, October 24</p>
                              </div>
                          </div>
                          
                          <div className="flex gap-4 relative z-10">
                              <div className="w-10 h-10 rounded-full bg-white dark:bg-surface-dark border border-stone-200 dark:border-white/10 flex items-center justify-center shrink-0 shadow-sm text-stone-500">
                                  <span className="material-symbols-outlined text-[20px]">schedule</span>
                              </div>
                              <div>
                                  <p className="text-xs font-bold text-stone-400 uppercase mb-0.5">Time</p>
                                  <p className="font-bold text-stone-900 dark:text-white">6:00 PM - 8:00 PM</p>
                              </div>
                          </div>

                           <div className="flex gap-4 relative z-10">
                              <div className="w-10 h-10 rounded-full bg-white dark:bg-surface-dark border border-stone-200 dark:border-white/10 flex items-center justify-center shrink-0 shadow-sm text-stone-500">
                                  <span className="material-symbols-outlined text-[20px]">location_on</span>
                              </div>
                              <div>
                                  <p className="text-xs font-bold text-stone-400 uppercase mb-0.5">Location</p>
                                  <p className="font-bold text-stone-900 dark:text-white">Student Union, Rm 304</p>
                                  <p className="text-xs text-stone-500">University Campus</p>
                              </div>
                          </div>
                      </div>

                      <div className="space-y-3">
                         <button className="w-full py-4 rounded-xl bg-stone-900 dark:bg-white text-white dark:text-stone-900 font-bold text-lg hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl shadow-stone-900/10 dark:shadow-white/5 flex items-center justify-center gap-2">
                            Register Now
                         </button>
                         <button className="w-full py-3 rounded-xl bg-stone-100 dark:bg-white/5 text-stone-600 dark:text-stone-300 font-bold hover:bg-stone-200 dark:hover:bg-white/10 transition-colors">
                            Add to Calendar
                         </button>
                      </div>
                   </div>
                   
                   {/* Mini Map */}
                   <div className="h-40 rounded-[2rem] overflow-hidden relative border border-stone-200 dark:border-white/5 group">
                        <img 
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDAlPGf39nVpS6ThjJAzd2tm1fdLOSumVNEyUuRbU3N7kKffhQt5Hn0lSptaedPlTKd-VcqxLS4Nlp6z9NrVRIbtORV-Sigdzi-KfhbrxQpILDEvdq8SuXE0Xpsd9O7DH91NLQjqzTeaUvQF8vuho804SikVNpharEvCtzzHMy0gaQPGp5YyfRxAPFhFAEQmJauqG1yWq03E88NOJCOim1lY85k67IPNwntzxMtb7Kj-2V6F3Af661JpQW4WBFlmHTIOSd9KQZpZHk" 
                            className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                        />
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <span className="px-4 py-2 bg-white/90 dark:bg-black/80 backdrop-blur rounded-xl text-xs font-bold uppercase shadow-sm">View on Map</span>
                        </div>
                   </div>

                </div>
             </div>
          </div>
       </div>
    </div>
  );
};

export default EventDetailsPage;