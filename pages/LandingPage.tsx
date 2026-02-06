import React from 'react';
import { Link } from 'react-router-dom';

const LandingPage: React.FC = () => {
  return (
    <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-20 animate-fade-in text-[#1c160d] dark:text-white pb-24">
       
       {/* 1. HERO SECTION */}
       <section className="relative rounded-[3rem] overflow-hidden min-h-[650px] flex items-end p-6 md:p-10 shadow-2xl shadow-stone-900/20 group">
          {/* Background Image with Parallax-like scaling */}
          <div 
             className="absolute inset-0 bg-cover bg-center transition-transform duration-[2s] group-hover:scale-105" 
             style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAvdfG3_xWx7RA86SmLscOyZZoY7J_6oNt1ejtvYl5DobKUizzhsBDa5l6KH3JNx71NRIWW5dvKHg-R6xJCpfIscDvbPijTao_bqtLwAoQ1_iI5PiOtsG9Sz925D59dxLvxG0lPTENGUSL_qmDpOj2QlMQj3Lrb797HHv-5aKjSqOpVoeRHQBXAjTRwOgj5rn3ETD5AvJsIoGZS37eFltqOVEy0IYJVXYwZ9RZNYK4_7rmbr2f3uCRUcpLgQxVuGmQUpIdwX-cq5Cw')"}}
          ></div>
          
          {/* Dark Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/10"></div>
          
          {/* Content Card (Glassmorphism) */}
          <div className="relative z-10 w-full max-w-4xl">
             <div className="mb-6 inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white shadow-lg">
                <span className="flex h-3 w-3 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </span>
                <span className="text-xs font-bold uppercase tracking-widest">Fall Registrations Open</span>
             </div>
             
             <h1 className="text-5xl md:text-8xl font-black text-white leading-[1.1] tracking-tight mb-8 drop-shadow-lg">
                 Speak Freely.<br/>
                 <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-300">Connect Naturally.</span>
             </h1>
             
             <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                 <Link to="/hub" className="group relative overflow-hidden bg-primary text-[#1c160d] px-10 py-5 rounded-full text-lg font-bold shadow-glow hover:shadow-glow-lg transition-all hover:-translate-y-1">
                     <span className="relative z-10 flex items-center gap-3">
                         Join the Community
                         <span className="material-symbols-outlined text-xl group-hover:translate-x-1 transition-transform">arrow_forward</span>
                     </span>
                 </Link>
                 <button className="px-8 py-5 rounded-full text-white font-bold text-lg hover:bg-white/10 transition-colors flex items-center gap-2">
                    <span className="material-symbols-outlined filled-icon">play_circle</span>
                    Watch Video
                 </button>
             </div>
          </div>

          {/* Stats Floater */}
          <div className="absolute top-8 right-8 hidden md:flex flex-col gap-2">
              <div className="bg-white/10 backdrop-blur-md border border-white/10 p-4 rounded-2xl text-white text-center">
                  <p className="text-3xl font-black">500+</p>
                  <p className="text-xs uppercase tracking-wider font-medium opacity-80">Members</p>
              </div>
              <div className="bg-white/10 backdrop-blur-md border border-white/10 p-4 rounded-2xl text-white text-center">
                  <p className="text-3xl font-black">12</p>
                  <p className="text-xs uppercase tracking-wider font-medium opacity-80">Languages</p>
              </div>
          </div>
       </section>

       {/* 2. INFINITE MARQUEE (Languages) */}
       <div className="w-full overflow-hidden opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
          <div className="flex gap-12 animate-slide-left whitespace-nowrap">
             {["English", "Español", "Français", "Deutsch", "中文", "日本語", "العربية", "Italiano", "Português", "English", "Español", "Français"].map((lang, i) => (
                <span key={i} className="text-4xl md:text-6xl font-black text-stone-200 dark:text-stone-800 uppercase select-none">{lang}</span>
             ))}
          </div>
       </div>

       {/* 3. THE "HAPPENING NOW" BENTO GRID */}
       <section>
          <div className="flex items-end justify-between mb-8 px-2">
             <div>
                <h2 className="text-3xl md:text-5xl font-black text-stone-900 dark:text-white tracking-tight">Happening Now</h2>
                <p className="text-lg text-stone-500 dark:text-stone-400 mt-2 font-medium">Don't miss the pulse of the club.</p>
             </div>
             <Link to="/hub" className="hidden md:flex items-center gap-2 text-primary font-bold hover:underline">
                View Calendar <span className="material-symbols-outlined text-lg">calendar_month</span>
             </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              
              {/* Event Card (Wide) */}
              <div className="lg:col-span-8 group relative bg-stone-900 rounded-[3rem] overflow-hidden min-h-[400px] shadow-card hover:shadow-2xl transition-all duration-500">
                  <div 
                    className="absolute inset-0 bg-cover bg-center opacity-60 group-hover:opacity-50 group-hover:scale-105 transition-all duration-700"
                    style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCPAu5soJ_BlzHa-7kZgJQpmwQt_nEqRsPrxDsI9_YD1nAFXg3h-e8AHd7G49JK7rh5elXNXBQ_R-9-UDZAlXAs7Y2PQa8Dm3Hc_j-S9LT_lh5RaXCOZb6zaCe2dUkW_A20IotGV5tTpWmg8ekqzoUBP7q1yEmseZ-VYupdPJMKfZdnEx1FMPkLbvWudvyTS1d5mlPY2UdZe9-87UdDQ2ElTvOig3OBazAQjxlR1A8GEGn6bQTwGenIhpPYX7QMn4z5CaGuvSA6jpY')"}}
                  ></div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
                  
                  <div className="absolute inset-0 p-8 flex flex-col justify-between text-white">
                      <div className="flex justify-between items-start">
                          <span className="bg-primary text-[#1c160d] px-4 py-2 rounded-full text-xs font-black uppercase tracking-wider shadow-lg">
                              Next Up
                          </span>
                          <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 flex items-center gap-2">
                              <span className="material-symbols-outlined text-sm">group</span>
                              <span className="text-xs font-bold">+24 Going</span>
                          </div>
                      </div>
                      
                      <div>
                          <p className="text-primary font-bold uppercase tracking-wider mb-2">Tomorrow • 5:00 PM</p>
                          <h3 className="text-4xl md:text-5xl font-black mb-4 leading-none">Future Tech & AI Conversation</h3>
                          <div className="flex items-center gap-4">
                              <button className="bg-white text-stone-900 px-8 py-3 rounded-full font-bold hover:bg-stone-200 transition-colors">RSVP Now</button>
                              <span className="text-sm font-medium opacity-80">Room 302, Learning Center</span>
                          </div>
                      </div>
                  </div>
              </div>

              {/* Poll Card (Narrow) */}
              <div className="lg:col-span-4 bg-stone-100 dark:bg-[#1c1917] rounded-[3rem] p-8 border border-stone-200 dark:border-white/5 flex flex-col relative overflow-hidden group hover:border-primary/30 transition-colors">
                  <div className="absolute -right-10 -top-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl group-hover:bg-primary/20 transition-colors"></div>
                  
                  <div className="relative z-10 flex flex-col h-full">
                      <div className="flex items-center gap-3 mb-6">
                          <div className="p-3 bg-white dark:bg-white/5 rounded-2xl shadow-sm text-primary">
                             <span className="material-symbols-outlined text-2xl">poll</span>
                          </div>
                          <h3 className="text-xl font-bold text-stone-900 dark:text-white">Community Vote</h3>
                      </div>
                      
                      <h4 className="text-2xl font-black text-stone-900 dark:text-white mb-6 leading-tight">What's the topic for next week?</h4>
                      
                      <div className="flex-1 space-y-3">
                          {['Global Economics', 'Sustainable Living', 'Art & Culture'].map((topic, i) => (
                             <button key={i} className="w-full text-left p-4 rounded-2xl bg-white dark:bg-white/5 border border-stone-200 dark:border-white/5 hover:border-primary hover:shadow-md transition-all group/btn">
                                 <div className="flex justify-between items-center">
                                     <span className="font-bold text-stone-700 dark:text-stone-200 group-hover/btn:text-primary">{topic}</span>
                                     <span className="w-4 h-4 rounded-full border-2 border-stone-300 dark:border-stone-600 group-hover/btn:border-primary"></span>
                                 </div>
                                 <div className="w-full bg-stone-100 dark:bg-white/5 h-1.5 rounded-full mt-3 overflow-hidden">
                                     <div className="bg-primary h-full w-[45%] opacity-0 group-hover/btn:opacity-100 transition-opacity"></div>
                                 </div>
                             </button>
                          ))}
                      </div>
                      
                      <p className="text-center text-xs font-bold text-stone-400 uppercase tracking-wider mt-6">Voting closes in 12h</p>
                  </div>
              </div>
          </div>
       </section>

       {/* 4. VALUE PROPS (The "Why") */}
       <section className="grid grid-cols-1 md:grid-cols-3 gap-8 py-10">
          {[
              { icon: 'forum', title: 'No Scripts', desc: "Forget textbooks. We speak how people actually speak. Slang included." },
              { icon: 'diversity_3', title: 'Find Your Tribe', desc: "Connect with students from 15+ different majors. Break the bubble." },
              { icon: 'rocket_launch', title: 'Level Up', desc: "Confidence comes from doing. Mistakes are just proof you're trying." }
          ].map((item, i) => (
              <div key={i} className="p-8 rounded-[2.5rem] bg-surface-light dark:bg-surface-dark border border-stone-200 dark:border-white/5 hover:border-primary/50 transition-colors group">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                      <span className="material-symbols-outlined text-3xl">{item.icon}</span>
                  </div>
                  <h3 className="text-2xl font-black text-stone-900 dark:text-white mb-3">{item.title}</h3>
                  <p className="text-stone-500 dark:text-stone-400 font-medium text-lg leading-relaxed">{item.desc}</p>
              </div>
          ))}
       </section>

       {/* 5. SOCIAL PROOF (Wall of Love) */}
       <section>
          <div className="text-center max-w-2xl mx-auto mb-16">
             <span className="text-primary font-bold uppercase tracking-widest text-sm">Vibe Check</span>
             <h2 className="text-4xl md:text-6xl font-black text-stone-900 dark:text-white mt-3 mb-6">Life at the Club</h2>
             <p className="text-lg text-stone-500 dark:text-stone-400">Real stories from students who found their voice and their people.</p>
          </div>

          <div className="columns-1 md:columns-3 gap-6 space-y-6">
             
             {/* Card 1: Image Tall */}
             <div className="break-inside-avoid relative group rounded-[2.5rem] overflow-hidden">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCci9H1BkH18r5n-Ap6-a5W2w96utatHlUd_9iOqrq06k-E7KMMlCyAkEeNdjXyEqQCAn_N2tIfyjOiZDxd3dMA--UpzOWWImDJ0aCrFP9s_Ynn9wCMBO-xluZTfOCAwGTzMfX6Iy_IEr2ue6NIA0Qd1hNxr2nzIcJEQCeqMUs4ZQQ_vHe2r4zKdJToaCw4-KwuVPWHAldDKhx2i8_cnxz_XXcQYAFoxYgU8iZfO-KOna-bmibC8EmcOFswGE4ZtXnU1mhL3H8cG_8" alt="Students" className="w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <p className="text-white font-bold text-lg">Outdoor Fridays are a vibe ☀️</p>
                </div>
             </div>

             {/* Card 2: Quote */}
             <div className="break-inside-avoid p-8 bg-primary text-[#1c160d] rounded-[2.5rem] flex flex-col gap-6 relative overflow-hidden">
                <span className="material-symbols-outlined text-6xl opacity-20 absolute -top-4 -right-4 rotate-12">format_quote</span>
                <p className="text-xl font-bold leading-relaxed relative z-10">
                   "I was terrified of public speaking. This club gave me a safe space to fail, learn, and finally speak with confidence."
                </p>
                <div className="flex items-center gap-3">
                   <div className="w-10 h-10 rounded-full bg-white/20 bg-cover bg-center" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAAwWPsUKZf4WZK2fsZfNkt3Sl9pJUerJeV_XIoRRHoi2-zCZe7HlIPlTlPCjAbuC0As3mnph_YfF5xAKP0C1hh3n3CC2QJ_ijo8vyEauGyd0BuMHBO1bWnR3uOKjxSTfFpbWKhiX8rqDwsBhbwPCA7KOOJm9vwkDVJxUGK3okIXLmlUix3Zg6Tty2vFUocd0NkiNyAMBkaMWFa_OSsYLieP7dY-4u72kFRcmTFZPbPG_YMAECAtIQQ2Z8DdJsN3VNS14CBgrpiQzk')"}}></div>
                   <div>
                       <p className="font-bold text-sm">Sarah Amrani</p>
                       <p className="text-xs opacity-70">CS Major</p>
                   </div>
                </div>
             </div>

             {/* Card 3: Image Short */}
             <div className="break-inside-avoid relative group rounded-[2.5rem] overflow-hidden">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAnd9kEJaA-4kbYFzQjoZqw9JsCUwgBlbNIgWWANT8suMhp9jh6XHQbC311CCp1O5Sq8tGej7bLZAMMMpUBczTtAoH4l0bt3cmMItC8uCSfVpK8NxsbWpFJGoBjlsdVHlV0RzjDLKDXTBtf0n6ptqBtcx_Z12j0WhJaFNfo9DViWTgVV1XWiDEl7m7AqkGZfHm_b1dM2gfE2B2NcMf6yeg8rPh9aAwW1vVu7rAHadsrpbAtwC7liFbUroeRQXv86AYIaHeR0saA1Ik" alt="Discussion" className="w-full object-cover transition-transform duration-700 group-hover:scale-105" />
             </div>

              {/* Card 4: Quote Light */}
             <div className="break-inside-avoid p-8 bg-white dark:bg-[#2c241b] border border-stone-200 dark:border-white/5 rounded-[2.5rem] flex flex-col gap-6">
                <p className="text-lg font-medium text-stone-600 dark:text-stone-300 leading-relaxed">
                   "It's not just about English. It's about ideas. I've met people from 5 different majors in one week."
                </p>
                <div className="flex items-center gap-3">
                   <div className="w-10 h-10 rounded-full bg-stone-200 bg-cover bg-center" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBJLzjF6ns3H4WqYRNJdVbOCrS_yfz-gotltP2sSr03mD1IXAPeFF2r9Sz-syrUQa3gYfugr66YJcLf9A_XahMnHVQSshNEv0JIxrW2EGCPYKggJk4P24Tue7SMRIv1vOsaipuebmXMvmbVyZH-1B2xvup8De1CQinlf4sERo7r66ZHyUMLXumF7e2h0QthQP_B8dtrObou3QwDf1alpJglWjqL41ksVr5TUhCYsoqtKYhPnWuxsHBBZwwtNsONIHu34_pJcd62M9E')"}}></div>
                   <div>
                       <p className="font-bold text-sm text-stone-900 dark:text-white">Youssef B.</p>
                       <p className="text-xs text-stone-500">Architecture</p>
                   </div>
                </div>
             </div>

              {/* Card 5: Video Preview */}
              <div className="break-inside-avoid relative group rounded-[2.5rem] overflow-hidden min-h-[250px] bg-black">
                <div 
                   className="absolute inset-0 bg-cover bg-center opacity-80 group-hover:opacity-60 transition-all duration-500"
                   style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCMKy-obud-KpAyjs_lZQZp864UUp-z--mgtx27BysPY6oY9BNiCohIfdbpqQV4iJEaKfgOj2EUo2Iogfk4-KlUcic4KjqE1ma5JyrhleDgGOugGNUN6-QiWqnrdeWCF7xKjnNrnpLN1yBtEJylK4Rb-knWtd5YcfgpP1yd2UePFFz4JQn5UT2FKPE6KQjao2RxPKdJpqcSTUxDsSn4B6hyiJipI1uTqabljYU0AsPs6MuQ4xr-LRQaURdJrieV-IY9E-1sWuWqkUg')"}}
                ></div>
                <div className="absolute inset-0 flex items-center justify-center">
                    <button className="h-16 w-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/30 group-hover:scale-110 transition-transform">
                        <span className="material-symbols-outlined text-4xl filled-icon">play_arrow</span>
                    </button>
                </div>
             </div>

          </div>
       </section>

       {/* 6. FOOTER CTA */}
       <section className="py-10">
          <div className="bg-stone-900 dark:bg-white rounded-[3rem] p-10 md:p-20 text-center relative overflow-hidden group">
              {/* Abstract blobs */}
              <div className="absolute top-0 left-0 w-64 h-64 bg-primary/20 rounded-full blur-[100px] group-hover:bg-primary/30 transition-colors"></div>
              <div className="absolute bottom-0 right-0 w-64 h-64 bg-purple-500/20 rounded-full blur-[100px]"></div>
              
              <div className="relative z-10 max-w-2xl mx-auto">
                  <h2 className="text-4xl md:text-6xl font-black text-white dark:text-stone-900 mb-8 leading-tight">
                      Ready to start your journey?
                  </h2>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                      <Link to="/hub" className="px-10 py-4 bg-primary text-[#1c160d] rounded-full text-xl font-bold hover:shadow-glow hover:scale-105 transition-all">
                          Join Next Session
                      </Link>
                      <Link to="/about" className="px-10 py-4 bg-transparent border-2 border-white/20 dark:border-stone-900/20 text-white dark:text-stone-900 rounded-full text-xl font-bold hover:bg-white/10 dark:hover:bg-stone-900/5 transition-all">
                          Read our Story
                      </Link>
                  </div>
              </div>
          </div>
       </section>
    </div>
  );
};

export default LandingPage;