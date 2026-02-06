import React from 'react';
import { Link } from 'react-router-dom';

const AboutPage: React.FC = () => {
  return (
    <div className="flex flex-col w-full min-h-screen bg-background-light dark:bg-background-dark font-display text-stone-900 dark:text-stone-100 overflow-hidden">
      
      {/* Hero Section */}
      <section className="relative w-full px-4 md:px-8 py-6 md:py-10">
        <div className="max-w-7xl mx-auto relative group">
          {/* Badge */}
          <div className="absolute -top-6 -right-2 md:-top-8 md:right-8 z-20 rotate-6 group-hover:rotate-12 transition-transform duration-500">
             <div className="bg-primary text-[#1c160d] border-4 border-white dark:border-stone-900 font-black text-sm md:text-base px-6 py-3 rounded-full uppercase tracking-wider shadow-xl animate-float">
               No Judgment Zone
             </div>
          </div>

          <div className="relative rounded-[3rem] overflow-hidden aspect-[4/5] md:aspect-[21/9] shadow-2xl shadow-stone-900/20">
             <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105" 
              style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCse2f_QyG-gYVbe2EO5-84JMjWotBPzEZDYwZ3iODCMmhzKbI44N6s5lNKWoWPti4vnTYH1ZZL3QGb33rxnnWVCjLJjMaAbxMHF59Zp9_bQw9iNdMrgL8cCO5IpJirHHwTDi-2EgVbzXKVdUKDg5MkDGHcWn_zPAd9tEgf9VciGZtyldg6ngK-180GefmP5ODALpI1GUeRjRIwdZYkhyd7CVuPcCWrwzbrAtIxtu2aTpssuj9FeBwvYsiDi3epfkVGV34Y_369c5w")'}}
            ></div>
            <div className="absolute inset-0 bg-stone-900/50 group-hover:bg-stone-900/40 transition-colors duration-500"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-transparent to-transparent"></div>
            
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8 z-10 animate-slide-up">
               <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs font-bold uppercase tracking-widest mb-6">
                  <span className="w-2 h-2 rounded-full bg-primary"></span>
                  Our Mission
               </span>
               <h1 className="text-4xl md:text-7xl font-black text-white leading-tight mb-6 drop-shadow-lg max-w-4xl">
                 Mastering languages,<br/>
                 <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-300">breaking bubbles.</span>
               </h1>
               <p className="text-lg md:text-2xl font-medium text-stone-200 max-w-2xl leading-relaxed mb-10 drop-shadow-md">
                 We aren't just a language class. We are a community where mistakes are celebrated and cultural bridges are built.
               </p>
               <Link to="/hub" className="bg-primary hover:bg-primary-hover text-[#1c160d] px-8 py-4 rounded-full font-bold text-lg shadow-glow hover:scale-105 transition-all active:scale-95 flex items-center gap-2">
                 Join the Club
                 <span className="material-symbols-outlined">arrow_forward</span>
               </Link>
            </div>
          </div>
        </div>
      </section>

      {/* The Pillars */}
      <section className="px-4 md:px-8 py-16 md:py-24 max-w-7xl mx-auto w-full">
         <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-5xl font-black text-stone-900 dark:text-white">Our Why</h2>
            <p className="text-stone-500 dark:text-stone-400 text-lg md:text-xl font-medium max-w-2xl mx-auto">Three pillars that define our existence and guide every session we host.</p>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                title: "Confidence Gym", 
                desc: "A safe space to stutter, forget words, and try again. Practice speaking without fear in a supportive environment.",
                icon: "fitness_center",
                img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDNRWE9IaMTV6NcxXyEDohDFvgmPTYtGxW6C91teX5QqSGEwniMi_hFjdPhFBsgCPShW-dHZMwE5lRV1lh4nz35dr-N1TqbK2gagv6IdNpmpiM8DmPMP9Gd7--N9uKl6CnA5vnflUCGa_ZaxdMxvdC1M0RVc4cDWxjIqwb8ZxKO5V6q896L-L6Hg74n5oZqBMpHXn5L-ecmoVGKErGK2Zvw0RW8XHB58WEIJkns3ShniuH8sqvugNIRAQxBpwrQZkxsIbLIgP_zGOk"
              },
              { 
                title: "Bubble Breaker", 
                desc: "Step out of your major's silo. Connect with students from different departments through the universal language of curiosity.",
                icon: "public",
                img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBYbhjSGAbN0ZPdwwfvOnKintVAkLIgu9VMM1PIEZRJVJlzw4H0yt2YREw_3mgFDEVZEAQQUzGzGJ5onmQMZqLBKaRDKQch9ZscRmllubzHGoPZPOBMHeyB_jbOA1TF-kDhrFDICB2dKVYoay6fCl3tXOd6lY747xLB8MpwtNdRw9dCBrfgMBvfsqvyA_TiSJGmlWFYOj5ZFXhsRndqXETavyihEQeN2YijD1LDzR3UFsSb8kUvj7H4ec2CjZbLvOi9wn2vuioZdxU"
              },
              { 
                title: "Pure Fun", 
                desc: "Learning shouldn't be boring. Enjoy student-voted themes, engaging games, and activities that make you forget you're studying.",
                icon: "celebration",
                img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBMI5NER6NtKiOOhAu0OQG7UBKUV3zelxUfpiK0L-56JPyAu0YW5NGgNT7RtvLnienFAWov7HgM3aSrkwt_0Xvc2oH0UrBGwo1r74XJvFvyBHv5mwB4CoD7rrAQskH7OQFbisWpeeE1O7ExMDfEfCLn2qQtpBclcZpOmQ9f9FUpReHe5pvkMJL5TNlhkb7Cny5hUxFxoH7pY5dCey3vmcjU-lUortsY6yk9PUXh6GtcpnPixf6v_dYGeBTqdZGoJug0YXP7k7HS8VA"
              }
            ].map((item, i) => (
              <div key={i} className="group flex flex-col bg-surface-light dark:bg-surface-dark rounded-[2.5rem] p-3 shadow-card hover:shadow-card-hover hover:-translate-y-2 transition-all duration-300 border border-stone-100 dark:border-white/5">
                <div className="relative h-56 rounded-[2rem] overflow-hidden mb-4">
                   <div 
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" 
                      style={{backgroundImage: `url("${item.img}")`}}
                   ></div>
                   <div className="absolute inset-0 bg-stone-900/10 group-hover:bg-transparent transition-colors"></div>
                   <div className="absolute top-4 right-4 bg-white/90 dark:bg-surface-dark/90 backdrop-blur p-3 rounded-full shadow-sm text-primary">
                      <span className="material-symbols-outlined filled-icon">{item.icon}</span>
                   </div>
                </div>
                <div className="px-4 pb-6 flex flex-col gap-3">
                   <h3 className="text-2xl font-bold text-stone-900 dark:text-white">{item.title}</h3>
                   <p className="text-stone-600 dark:text-stone-300 leading-relaxed font-medium">{item.desc}</p>
                </div>
              </div>
            ))}
         </div>
      </section>

      {/* The Speaking-Cup System (New Section) */}
      <section className="px-4 md:px-8 pb-16 md:pb-24 max-w-7xl mx-auto w-full">
        <div className="bg-surface-light dark:bg-surface-dark rounded-[3rem] p-8 md:p-16 border border-stone-200 dark:border-white/5 shadow-card overflow-hidden relative">
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
              {/* Left: Text Content */}
              <div className="flex flex-col gap-8 order-2 lg:order-1">
                 <span className="px-4 py-1.5 rounded-full bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 font-bold text-xs tracking-wider uppercase w-fit flex items-center gap-2">
                   <span className="material-symbols-outlined text-[16px] filled-icon">how_to_reg</span>
                   How We Roll
                 </span>
                 
                 <div>
                   <h2 className="text-3xl md:text-5xl font-black text-stone-900 dark:text-white mb-6 tracking-tight">The Speaking-Cup System</h2>
                   <p className="text-stone-600 dark:text-stone-300 text-lg font-medium leading-relaxed">
                     We keep things informal but organized. Our unique system ensures everyone finds their tribe instantly.
                   </p>
                 </div>

                 <div className="flex flex-col gap-8 mt-4">
                    {/* Step 1 */}
                    <div className="flex gap-5">
                       <div className="shrink-0 size-12 rounded-full bg-stone-100 dark:bg-stone-800 flex items-center justify-center text-primary font-black text-xl shadow-inner">1</div>
                       <div>
                          <h3 className="font-bold text-stone-900 dark:text-white text-xl mb-1">Grab a Cup</h3>
                          <p className="text-stone-500 dark:text-stone-400 text-base leading-relaxed font-medium">Coffee, tea, or juice. The conversation flows better when you're hydrated.</p>
                       </div>
                    </div>
                    {/* Step 2 */}
                    <div className="flex gap-5">
                       <div className="shrink-0 size-12 rounded-full bg-stone-100 dark:bg-stone-800 flex items-center justify-center text-primary font-black text-xl shadow-inner">2</div>
                       <div>
                          <h3 className="font-bold text-stone-900 dark:text-white text-xl mb-1">Badge Up</h3>
                          <p className="text-stone-500 dark:text-stone-400 text-base leading-relaxed font-medium">Pick a sticker for the language you want to practice. Green for 'Fluent', Yellow for 'Learning'.</p>
                       </div>
                    </div>
                    {/* Step 3 */}
                    <div className="flex gap-5">
                       <div className="shrink-0 size-12 rounded-full bg-stone-100 dark:bg-stone-800 flex items-center justify-center text-primary font-black text-xl shadow-inner">3</div>
                       <div>
                          <h3 className="font-bold text-stone-900 dark:text-white text-xl mb-1">Dive In</h3>
                          <p className="text-stone-500 dark:text-stone-400 text-base leading-relaxed font-medium">Find a table with your target language flag and start chatting. No script, just vibes.</p>
                       </div>
                    </div>
                 </div>
              </div>

              {/* Right: Visual */}
              <div className="relative flex items-center justify-center py-10 order-1 lg:order-2">
                 {/* Dashed Circle Background */}
                 <div className="absolute size-[350px] md:size-[450px] border-[3px] border-dashed border-stone-200 dark:border-stone-700 rounded-full animate-[spin_60s_linear_infinite]"></div>
                 
                 {/* Decorative Text Ring (Simulated with absolutely positioned letters or simplified as a ring) */}
                 <div className="absolute size-[400px] rounded-full border border-stone-100 dark:border-stone-800 opacity-50"></div>

                 {/* Grid of Squares */}
                 <div className="grid grid-cols-2 gap-4 relative z-10">
                    <div className="size-32 md:size-40 bg-red-50 dark:bg-red-900/10 rounded-3xl flex flex-col items-center justify-center gap-3 text-red-500 shadow-sm hover:shadow-md transform -rotate-3 hover:rotate-0 transition-all duration-300 group cursor-default">
                       <span className="material-symbols-outlined text-4xl md:text-5xl group-hover:scale-110 transition-transform">local_cafe</span>
                       <span className="font-bold text-sm md:text-base">Socialize</span>
                    </div>
                    <div className="size-32 md:size-40 bg-blue-50 dark:bg-blue-900/10 rounded-3xl flex flex-col items-center justify-center gap-3 text-blue-500 shadow-sm hover:shadow-md transform rotate-3 hover:rotate-0 transition-all duration-300 group cursor-default">
                       <span className="material-symbols-outlined text-4xl md:text-5xl group-hover:scale-110 transition-transform">translate</span>
                       <span className="font-bold text-sm md:text-base">Practice</span>
                    </div>
                    <div className="size-32 md:size-40 bg-yellow-50 dark:bg-yellow-900/10 rounded-3xl flex flex-col items-center justify-center gap-3 text-yellow-600 shadow-sm hover:shadow-md transform rotate-3 hover:rotate-0 transition-all duration-300 group cursor-default">
                       <span className="material-symbols-outlined text-4xl md:text-5xl group-hover:scale-110 transition-transform">groups</span>
                       <span className="font-bold text-sm md:text-base">Connect</span>
                    </div>
                    <div className="size-32 md:size-40 bg-green-50 dark:bg-green-900/10 rounded-3xl flex flex-col items-center justify-center gap-3 text-green-500 shadow-sm hover:shadow-md transform -rotate-3 hover:rotate-0 transition-all duration-300 group cursor-default">
                       <span className="material-symbols-outlined text-4xl md:text-5xl group-hover:scale-110 transition-transform">celebration</span>
                       <span className="font-bold text-sm md:text-base">Fun</span>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* Leadership / Team */}
      <section className="bg-stone-50 dark:bg-white/5 py-20">
         <div className="max-w-7xl mx-auto px-4 md:px-8">
            <div className="flex flex-col md:flex-row items-end justify-between gap-6 mb-12">
                <div>
                    <h2 className="text-3xl md:text-4xl font-black text-stone-900 dark:text-white mb-2">Meet the Leaders</h2>
                    <p className="text-stone-500 dark:text-stone-400 font-medium">The students making it all happen.</p>
                </div>
                <button className="text-primary font-bold hover:underline flex items-center gap-1">Join the Team <span className="material-symbols-outlined">arrow_forward</span></button>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {[
                    {name: "Sarah J.", role: "President", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuByT_D0iVvAKnjzaeHqZWN5Z92mUDr6QO8OB5QbYhx8YvLe-CjAle3pxu13ZwAL2d-4yiMAccWJ4bLil1gB22FyFd2UNf7F8X1p-KByAGMY9czMj-dAQpRvF26rqJSW_UEN_326DdwADmWJvgoNN3h-iTvmwu3hvQkkTjbR_A7uqVLyV68HEbwN6PPXJi5QcxCjqOqOaWEo7-AnB2G5kK18wizWpvMf_1-C7pjX7wktjNGbIdU-5igi5ZD29p1sBU2TQOuwV6iUO7I"},
                    {name: "Marco R.", role: "Event Lead", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuC95i5CzZ3JakvSjIESU3WlHuCipRCnqZ_XvRaIgbbnP92ZTKE0qAGK6rH6WTRD9DOtbg1r77tNoeK9QQD7dw1RFpaSRnE9W1_aighq83TCXR0UVEuX7c73B0zzmF7Vm852ks2Yj9s1LTMrkrvolhHIGvYZL_ajso7Udrwcnpnbgt1VhvcaRD0AWRBoGwhKgod5EIvg0zbfEaeM6PMqIUral6xBIbNVFVjBhtjOW33qFiD5ghGyvnxHqa_CsFUTAA5CuGzYWHA06Sg"},
                    {name: "Elena G.", role: "Outreach", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAEavFAPL4LHXHCCFe2dT7NhnnpI7HocctqAicR9Rxsi0UmIOJG59cCuHZd7zEwJ6o8caUbtxixxiMIH6z2QIxbWGOzmfacHECM9CWbIk-hro9IrGodNpNXOLYlbFW3KzgPEV9Eqtn8ZnQaaED6cVWkZXzPC8OYD6kMQU2iEi4dpuQL4J1JpZlRY0RhFr1JTk9oTc3i2fiGzCpN51ccUATiBjIvf315ttqYWH0-f5VJG_PLbx3Nz15Wct3g0bRTaZDveXOO2SGEUV4"},
                    {name: "David K.", role: "Treasurer", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCzDsYm2Cu32cjv2AQf40nO05ch-1WT8FQSnX-Bl8KnCax8KnCvwFJI3Q88AIJuziCW3edxXzj6CN250r04fMuP9sXHzmddL_gZkhgvD3pyzUG7C8klhZpts_VVzGUaVR0c7uQKK6PlADJT4g8aCW6KL0mlSKdcw3PZuVo01GT_ZwXh2rgkWBkxqATNbTZ2nQYsUFAmWi92_uYd-E0--QDmvEr4TPPzRrL1_ui8OHKxwUypEVf9CHt3yOl89aDx4DkrcgrQ4QeR564"}
                ].map((member, i) => (
                    <div key={i} className="flex flex-col items-center text-center group">
                        <div className="size-32 rounded-full p-1 border-2 border-stone-200 dark:border-stone-700 group-hover:border-primary transition-colors mb-4">
                            <img src={member.img} alt={member.name} className="w-full h-full object-cover rounded-full" />
                        </div>
                        <h3 className="font-bold text-lg text-stone-900 dark:text-white">{member.name}</h3>
                        <p className="text-sm text-stone-500 font-medium">{member.role}</p>
                    </div>
                ))}
            </div>
         </div>
      </section>

    </div>
  );
};

export default AboutPage;