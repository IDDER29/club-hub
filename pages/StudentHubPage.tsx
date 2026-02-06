import React from 'react';
import { Link } from 'react-router-dom';

const StudentHubPage: React.FC = () => {
  return (
    <div className="flex-1 flex flex-col items-center w-full min-h-screen pb-20 bg-background-light dark:bg-background-dark font-display text-stone-900 dark:text-stone-100">
      <div className="w-full max-w-[1280px] px-4 md:px-10 py-8 flex flex-col gap-12">
        
        {/* Cinematic Hero Section */}
        <section className="relative w-full overflow-hidden rounded-[2.5rem] aspect-[16/8] md:aspect-[21/8] group shadow-2xl shadow-primary/10 animate-fade-in">
          <div 
            className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105" 
            style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuADX6eEyVQXipf1rJUALZ1oyUS5qdfSXwTBx6OCt7Vv6lpixSqKsauc9WRJ-maR61Hx30akLzku_9LX9YNX1tXCCyhsL4KvJjHYt-Z5F-XLSR7V0-n9Fl0I58_omjj6hqaYJHEp9wGK070vST5PXUoEJicRC9ui_qv9ojtrMvhfxxDXx-ejhWyeMfO_wVQkaRDCaj42ECsgtylRV-cRcpaCVj4w5BKqG6SnQwA7rWQziJnXCe-Ag9fIimznGwkIWxrC0yKSShr7jZ8")'}}
          ></div>
          <div className="absolute inset-0 bg-stone-900/40 group-hover:bg-stone-900/30 transition-colors duration-500"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-transparent to-transparent"></div>
          
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 text-white z-10 animate-slide-up">
            <button className="group/btn mb-6 md:mb-8 relative flex shrink-0 items-center justify-center rounded-full size-20 md:size-24 bg-white/10 backdrop-blur-md text-white transition-all hover:scale-110 hover:bg-white/20 border border-white/20 shadow-glow">
              <span className="absolute inset-0 rounded-full border border-white/40 animate-pulse-slow opacity-50"></span>
              <span className="material-symbols-outlined text-[40px] md:text-[48px] filled-icon ml-1 group-hover/btn:text-primary transition-colors">play_arrow</span>
            </button>
            <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-4 drop-shadow-xl">Connect. Speak. Belong.</h1>
            <p className="text-lg md:text-xl font-medium max-w-xl text-stone-100/90 drop-shadow-md leading-relaxed">
              Join our vibrant community of language learners. No judgment, just conversation.
            </p>
          </div>
        </section>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-slide-up-delay">
            
            {/* Left Column: Interactive Widgets */}
            <div className="lg:col-span-4 flex flex-col gap-6">
                
                {/* Poll Widget */}
                <div className="bg-surface-light dark:bg-surface-dark rounded-[2rem] p-8 shadow-card border border-stone-200 dark:border-white/5 relative overflow-hidden group">
                    {/* Decorative Blob */}
                    <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/10 rounded-full blur-2xl group-hover:bg-primary/20 transition-colors"></div>
                    
                    <div className="flex items-center justify-between mb-6 relative z-10">
                        <div className="flex items-center gap-3">
                            <div className="p-2.5 bg-primary/10 rounded-xl text-primary">
                                <span className="material-symbols-outlined">poll</span>
                            </div>
                            <h3 className="text-xl font-bold text-stone-900 dark:text-white">Vote Next Topic</h3>
                        </div>
                        <span className="text-xs font-bold uppercase tracking-wide text-primary bg-primary/5 px-2 py-1 rounded-lg">Ends Tmrw</span>
                    </div>

                    <div className="space-y-3 relative z-10">
                        <button className="w-full flex items-center justify-between p-4 rounded-xl bg-stone-50 dark:bg-surface-dark-dim hover:bg-primary/5 hover:border-primary/30 border border-stone-100 dark:border-white/5 transition-all group/opt text-left">
                            <span className="font-bold text-stone-700 dark:text-stone-200 group-hover/opt:text-primary transition-colors">Travel Slang ✈️</span>
                            <div className="size-5 rounded-full border-2 border-stone-300 dark:border-stone-600 group-hover/opt:border-primary group-hover/opt:bg-primary transition-all"></div>
                        </button>
                        <button className="w-full flex items-center justify-between p-4 rounded-xl bg-stone-50 dark:bg-surface-dark-dim hover:bg-primary/5 hover:border-primary/30 border border-stone-100 dark:border-white/5 transition-all group/opt text-left">
                            <span className="font-bold text-stone-700 dark:text-stone-200 group-hover/opt:text-primary transition-colors">Food Culture 🍜</span>
                            <div className="size-5 rounded-full border-2 border-stone-300 dark:border-stone-600 group-hover/opt:border-primary group-hover/opt:bg-primary transition-all"></div>
                        </button>
                    </div>
                    <div className="mt-6 text-center">
                        <p className="text-xs text-stone-400 font-medium">124 students have voted</p>
                    </div>
                </div>

                {/* Quick Stats / Info */}
                <div className="bg-secondary/5 border border-secondary/10 rounded-[2rem] p-8 flex flex-col gap-4">
                    <div className="flex items-center gap-3 text-secondary-900 dark:text-secondary-100">
                        <span className="material-symbols-outlined text-3xl">lightbulb</span>
                        <h3 className="text-lg font-bold">Did you know?</h3>
                    </div>
                    <p className="text-stone-600 dark:text-stone-300 leading-relaxed">
                        Attending just 3 sessions increases your speaking confidence by an estimated 40%. Consistency is key!
                    </p>
                </div>

            </div>

            {/* Right Column: Sessions List */}
            <div className="lg:col-span-8 flex flex-col gap-8">
                <div className="flex items-center justify-between">
                    <h2 className="text-3xl font-black text-stone-900 dark:text-white flex items-center gap-3">
                        <span className="w-1.5 h-8 rounded-full bg-primary block"></span>
                        Upcoming Sessions
                    </h2>
                    <button className="text-sm font-bold text-stone-500 hover:text-primary transition-colors flex items-center gap-1">
                        View Calendar <span className="material-symbols-outlined text-[18px]">calendar_month</span>
                    </button>
                </div>

                <div className="flex flex-col gap-4">
                    {/* Session Card 1 - Highlighted */}
                    <Link to="/events/1" className="group relative flex flex-col md:flex-row gap-6 p-6 rounded-[2.5rem] bg-surface-light dark:bg-surface-dark shadow-card hover:shadow-card-hover transition-all duration-300 border border-stone-100 dark:border-white/5 overflow-hidden">
                        <div className="absolute top-0 left-0 w-1 h-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        
                        {/* Image */}
                        <div className="md:w-56 h-48 md:h-auto rounded-[1.5rem] overflow-hidden shrink-0 relative">
                             <div 
                                className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-110" 
                                style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCatw6E8MqEhu5LbYGuYOJwAz3lDs2OoJt1g-rEeKDih9SJIKF9bFd8OShvpgIntqV2X8HWgGE6xEORGfH_kuWbhFY5njAL1ntrqVN8mXVCXhGsio9G7t1paJOMFXzhn8TGp_k4N1_N7DGBzPKSiHkvzYw963jFXkUKmapApEBvkvRHcEmMWzXaXcTE3oKUEgtgTYqH0N01pMt-WRHutZ07X14wvpqJvLNnK5A3JseOimtr5E_S1T8lUz7zTr88qsu_Dtp0CFMMtoM")'}}
                            ></div>
                            <div className="absolute top-3 left-3 bg-white/90 dark:bg-black/80 backdrop-blur text-stone-900 dark:text-white text-xs font-bold px-3 py-1 rounded-lg shadow-sm">
                                Tomorrow
                            </div>
                        </div>

                        {/* Content */}
                        <div className="flex flex-col justify-between py-1 flex-1 gap-4">
                            <div>
                                <div className="flex justify-between items-start mb-2">
                                    <div className="flex items-center gap-2 text-secondary font-bold text-xs uppercase tracking-wide">
                                        <span className="size-2 rounded-full bg-secondary"></span>
                                        Beginner Friendly
                                    </div>
                                    <span className="material-symbols-outlined text-stone-300 group-hover:text-primary transition-colors transform group-hover:translate-x-1 group-hover:-translate-y-1">arrow_outward</span>
                                </div>
                                <h3 className="font-bold text-2xl text-stone-900 dark:text-white mb-2 group-hover:text-primary transition-colors">Coffee & Conversation</h3>
                                <div className="flex flex-wrap items-center gap-y-2 gap-x-4 text-sm font-medium text-stone-500 dark:text-stone-400">
                                    <span className="flex items-center gap-1.5"><span className="material-symbols-outlined text-[18px]">schedule</span> 10:00 AM - 11:30 AM</span>
                                    <span className="flex items-center gap-1.5"><span className="material-symbols-outlined text-[18px]">location_on</span> Student Center</span>
                                </div>
                            </div>

                            <div className="flex items-center justify-between pt-4 border-t border-stone-100 dark:border-white/5">
                                <div className="flex items-center gap-3">
                                    <div className="flex -space-x-3">
                                        {[1,2,3].map(i => (
                                            <div key={i} className="size-8 rounded-full border-2 border-white dark:border-stone-800 bg-stone-300 bg-cover" style={{backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuAtOz5B1wUEHJdYec8SnYaAbnl9ZwDJMb2RT8VSyHdaSNnf_X5h4cRuafJU6XaK0hXj7bSJsW_Gsq9YIMl1MxuNPa_mPcSxR9JS02fP7tGHIWeOS4LhHL9CWhN2rcz7K1SD5qj0aBFQWFF8b7K0gskzUYbeEo16mcR2zJbaRB-IM0VOsDioUkZ7gs3judMOgJJ2aTY-RFpR38j3UKZAG3GHDFHLsvfg8Za1aF9rdLH7cw0QfKK7tl0R25GhfvDch68iUMzYg5JjxBg")`}}></div>
                                        ))}
                                    </div>
                                    <span className="text-xs font-bold text-stone-500 dark:text-stone-400">+12 attending</span>
                                </div>
                                <span className="text-sm font-bold text-primary opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">Reserve Spot</span>
                            </div>
                        </div>
                    </Link>

                    {/* Session Card 2 */}
                    <Link to="/events/1" className="group relative flex flex-col md:flex-row gap-6 p-6 rounded-[2.5rem] bg-surface-light dark:bg-surface-dark shadow-card hover:shadow-card-hover transition-all duration-300 border border-stone-100 dark:border-white/5 overflow-hidden">
                        <div className="absolute top-0 left-0 w-1 h-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        
                        <div className="md:w-56 h-48 md:h-auto rounded-[1.5rem] overflow-hidden shrink-0 relative">
                             <div 
                                className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-110" 
                                style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBGcCx28qxISUq0HP7B54vFRMSj6xz5ZIJbpixIv6OepCUTmot4v7tGyibtBJZtEBaFScWfraS4Iil4G7znYrwDLGpkntJ6KuiaFExwJB-s3veEMHgSEC86bjakC8SQRh8ThIc-5EOS7HzKWvOpUb2Bon4D_i8qZpJze14UjNvf7P-oJ3D-EO5A0DonVvRBOutJQusqoFete_vzPlLckSje4qmuiznfGhnnsff7sQwDjyt9KLfOArGZCt8RliPUO4DwAUD6YO7ZtVY")'}}
                            ></div>
                             <div className="absolute top-3 left-3 bg-white/90 dark:bg-black/80 backdrop-blur text-stone-900 dark:text-white text-xs font-bold px-3 py-1 rounded-lg shadow-sm">
                                Friday
                            </div>
                        </div>

                        <div className="flex flex-col justify-between py-1 flex-1 gap-4">
                            <div>
                                <div className="flex justify-between items-start mb-2">
                                    <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-wide">
                                        <span className="size-2 rounded-full bg-primary"></span>
                                        All Levels
                                    </div>
                                    <span className="material-symbols-outlined text-stone-300 group-hover:text-primary transition-colors transform group-hover:translate-x-1 group-hover:-translate-y-1">arrow_outward</span>
                                </div>
                                <h3 className="font-bold text-2xl text-stone-900 dark:text-white mb-2 group-hover:text-primary transition-colors">Game Night Edition</h3>
                                <div className="flex flex-wrap items-center gap-y-2 gap-x-4 text-sm font-medium text-stone-500 dark:text-stone-400">
                                    <span className="flex items-center gap-1.5"><span className="material-symbols-outlined text-[18px]">schedule</span> 6:00 PM - 8:00 PM</span>
                                    <span className="flex items-center gap-1.5"><span className="material-symbols-outlined text-[18px]">location_on</span> Hall B</span>
                                </div>
                            </div>

                            <div className="flex items-center justify-between pt-4 border-t border-stone-100 dark:border-white/5">
                                <div className="flex items-center gap-3">
                                    <div className="flex -space-x-3">
                                        {[1,2,3].map(i => (
                                            <div key={i} className="size-8 rounded-full border-2 border-white dark:border-stone-800 bg-stone-300 bg-cover" style={{backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuDmpY6gLFIeAQAJ0nVCweXKs7lC83U9D87V84g1SCPghgaDMXtTmBhIpOa6JbdP5Gu4wnUME2e7fV9YZDAzGsouj4JLYl6brc8G81Siv3BNhQ2SSCCFYoErOgBIe7SQYBanmvbO-h9Rlmxd2AkGbsFGRuzIXJjv4aFX1m1kQ5-At_sJye1GcjpD9BQaF7kiLMnG8cZof1yL7x3VVMaKuqPSzfrXnXMYhgy_jI-9uQ5YOVBokj_1em6xfRr1DdAdYAI_SMaLHg2KnsM")`}}></div>
                                        ))}
                                    </div>
                                    <span className="text-xs font-bold text-stone-500 dark:text-stone-400">+24 attending</span>
                                </div>
                                <span className="text-sm font-bold text-primary opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">Reserve Spot</span>
                            </div>
                        </div>
                    </Link>
                </div>
            </div>
        </div>

        {/* Student Voices (Testimonials) - Masonry Style */}
        <section className="flex flex-col gap-10 pt-10">
          <div className="flex flex-col items-center text-center">
             <span className="text-primary font-bold tracking-wider uppercase text-sm mb-2">Community Love</span>
             <h2 className="text-3xl md:text-5xl font-black text-stone-900 dark:text-white">Student Voices</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
             {[
               { name: 'Aisha K.', role: 'Spanish Learner', text: "This club helped me so much with my Spanish! The vibe is super chill and everyone is so welcoming.", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDeqAEa9NvOdMU1GL7eEm58b8OA_YqOvqI09MA9sYAt5S9SuiKBQyKoRVmgtJt98tpYCJtG9tbSQ_5h2Eh_54m1QH5gof7XIu0VAkag1ny118kunLYvsfiFrSupXOASX8oHWWh7ZmkS8bgXSUVVNkCwc8GxHYZQuP2669WxkUmBGn56wAwoIsvhJBK8GiHXKaY5kYHiuGVIog5lsFZyoI-6uGp5arGPMh_wHAJpkvnNX9IoSGu6qSG4pXsiHOTHzTUcsAHxnm3sWv8" },
               { name: 'Liam M.', role: 'French Learner', text: "Met my best friends here. Highly recommend for anyone new to campus looking for a community.", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDV9aw5wfq-jDvwjAZfsgx8HZt_pyiI061il5nk91Zw6PeGbYKCSEOrUb4oC4r7my-knElH2MjNfTXR7B0oxEGDZn7u4wo-iNgb9DZW_U2FbXf0qprcvE5Vg6aG0-M3HqBmKvU_ZMyaVI6Yu8Y7PNChXk5eq9SQyHmokj_I1PCoNAHztC3Bsyr5sImuOa1qBo3tPjNh22iusKRJp7CLMgyKe7YYhhw8q07iZgiwagMk-ZoVYeP5FSvdTa1EHiHmVQXUmEY0hAOI_WA" },
               { name: 'Sofia R.', role: 'English Learner', text: "Great practice sessions, love the student leaders. They make mistakes feel okay to make.", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDuTxdG-_eu9R3x-WQR8YQse3XV5nrFoRoANvfZ4CghpOMcubL7eJFvK_W7MD0G1PxGseGMWQXsN2n5dwyM73Dhju6HdynUCXL9eHxx3S9Wx1FXwdB_54Lj7Gri35bNZ07HDVzEq_MJ60aFTSkQWgpQvC0BMB_JY5NyNCHeMjPoDKqgGRmzqKmLKTe8akqU6zQedCuHgxTBbf0NzOK88mssEbv852Urzbef6M_v8oqxAdwgdSJp2SogqJ04Wv8MrveJCe3ZCmmWQRw" }
             ].map((review, i) => (
                <div key={i} className="flex flex-col p-8 rounded-[2.5rem] bg-surface-light dark:bg-surface-dark shadow-card hover:shadow-card-hover hover:-translate-y-2 transition-all duration-300 border border-stone-100 dark:border-white/5 relative overflow-hidden group">
                    {/* Decorative Elements */}
                    <div className="absolute -bottom-6 -right-6 text-[10rem] font-serif text-stone-100 dark:text-white/5 select-none pointer-events-none group-hover:text-primary/5 transition-colors">"</div>
                    
                    <div className="flex items-center gap-4 mb-6">
                        <div className="size-16 rounded-2xl bg-cover bg-center shadow-md group-hover:scale-105 transition-transform duration-500" style={{backgroundImage: `url("${review.img}")`}}></div>
                        <div>
                            <p className="font-bold text-stone-900 dark:text-white text-lg">{review.name}</p>
                            <p className="text-sm text-stone-500 dark:text-stone-400 font-medium">{review.role}</p>
                        </div>
                    </div>
                    
                    <p className="text-stone-600 dark:text-stone-300 text-lg leading-relaxed relative z-10 flex-1">"{review.text}"</p>
                    
                    <div className="flex gap-1 text-primary mt-6">
                        {[1,2,3,4,5].map(i => <span key={i} className="material-symbols-outlined text-[20px] filled-icon">star</span>)}
                    </div>
                </div>
             ))}
          </div>
        </section>

      </div>
    </div>
  );
};

export default StudentHubPage;