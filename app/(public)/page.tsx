import Link from 'next/link';
import { getUpcomingEvents } from '@/lib/events/queries';
import HappeningNowCard from '@/components/events/HappeningNowCard';

export const revalidate = 60;

export default async function LandingPage() {
  const upcomingEvents = await getUpcomingEvents({ limit: 1 });
  return (
    <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-16 animate-fade-in text-[#1c160d] dark:text-white pb-20">

      {/* 1. HERO */}
      <section className="relative rounded-[2.5rem] md:rounded-[3rem] overflow-hidden min-h-[460px] sm:min-h-[540px] flex items-end p-6 md:p-10 shadow-2xl shadow-stone-900/20 group">
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-[2s] group-hover:scale-105"
          style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAvdfG3_xWx7RA86SmLscOyZZoY7J_6oNt1ejtvYl5DobKUizzhsBDa5l6KH3JNx71NRIWW5dvKHg-R6xJCpfIscDvbPijTao_bqtLwAoQ1_iI5PiOtsG9Sz925D59dxLvxG0lPTENGUSL_qmDpOj2QlMQj3Lrb797HHv-5aKjSqOpVoeRHQBXAjTRwOgj5rn3ETD5AvJsIoGZS37eFltqOVEy0IYJVXYwZ9RZNYK4_7rmbr2f3uCRUcpLgQxVuGmQUpIdwX-cq5Cw')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10" />

        <div className="relative z-10 w-full max-w-3xl">
          <div className="mb-5 inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white">
            <span className="flex h-2.5 w-2.5 relative" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
            </span>
            <span className="text-xs font-bold uppercase tracking-widest">New members welcome</span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black text-white leading-[1.05] tracking-tight mb-5 drop-shadow-lg">
            Speak Freely.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-300">Connect Naturally.</span>
          </h1>
          <p className="text-base sm:text-lg text-white/85 font-medium max-w-xl mb-7 leading-relaxed">
            A student language-exchange club. Real conversation, all levels welcome — no judgment, no scripts.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 sm:items-center">
            <Link href="/hub" className="group bg-primary hover:bg-primary-hover text-[#1c160d] px-8 py-4 rounded-full text-base sm:text-lg font-bold shadow-glow hover:shadow-glow-lg transition-all hover:-translate-y-0.5 flex items-center justify-center gap-2">
              Join the Community
              <span className="material-symbols-outlined text-xl group-hover:translate-x-1 transition-transform" aria-hidden="true">arrow_forward</span>
            </Link>
            <Link href="/about" className="px-7 py-4 rounded-full text-white font-bold text-base sm:text-lg hover:bg-white/10 transition-colors flex items-center justify-center gap-2 border border-white/20">
              <span className="material-symbols-outlined" aria-hidden="true">info</span>
              Learn More
            </Link>
          </div>
        </div>

        {/* Honest value chips (no fabricated numbers) */}
        <div className="absolute top-6 right-6 hidden sm:flex flex-col gap-2">
          <div className="bg-white/10 backdrop-blur-md border border-white/10 px-4 py-2.5 rounded-2xl text-white text-center">
            <p className="text-sm font-black">Free to join</p>
          </div>
          <div className="bg-white/10 backdrop-blur-md border border-white/10 px-4 py-2.5 rounded-2xl text-white text-center">
            <p className="text-sm font-black">All levels welcome</p>
          </div>
        </div>
      </section>

      {/* 2. LANGUAGE MARQUEE (theme reinforcement) */}
      <div className="w-full overflow-hidden opacity-70 grayscale hover:grayscale-0 transition-all duration-500" aria-hidden="true">
        <div className="flex gap-12 animate-slide-left whitespace-nowrap">
          {['English', 'Español', 'Français', 'Deutsch', '中文', '日本語', 'العربية', 'Italiano', 'Português', 'English', 'Español', 'Français'].map((lang, i) => (
            <span key={i} className="text-3xl md:text-5xl font-black text-stone-200 dark:text-stone-800 uppercase select-none">{lang}</span>
          ))}
        </div>
      </div>

      {/* 3. HAPPENING NOW (real next event + poll teaser) */}
      <section>
        <div className="flex items-end justify-between mb-6 px-1">
          <div>
            <h2 className="text-2xl md:text-4xl font-black text-stone-900 dark:text-white tracking-tight">Happening Now</h2>
            <p className="text-base text-stone-500 dark:text-stone-400 mt-1 font-medium">The next session and what the club is deciding.</p>
          </div>
          <Link href="/hub" className="hidden md:flex items-center gap-2 text-primary font-bold hover:underline">
            Browse sessions <span className="material-symbols-outlined text-lg" aria-hidden="true">arrow_forward</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <HappeningNowCard event={upcomingEvents[0] ?? null} />

          {/* Poll teaser → real voting lives on the hub */}
          <Link href="/hub" className="lg:col-span-4 bg-stone-100 dark:bg-[#1c1917] rounded-[2.5rem] md:rounded-[3rem] p-8 border border-stone-200 dark:border-white/5 flex flex-col relative overflow-hidden group hover:border-primary/30 transition-colors">
            <div className="absolute -right-10 -top-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl group-hover:bg-primary/20 transition-colors" aria-hidden="true"></div>
            <div className="relative z-10 flex flex-col h-full">
              <div className="flex items-center gap-3 mb-5">
                <div className="p-3 bg-white dark:bg-white/5 rounded-2xl shadow-sm text-primary">
                  <span className="material-symbols-outlined text-2xl" aria-hidden="true">poll</span>
                </div>
                <h3 className="text-xl font-bold text-stone-900 dark:text-white">Community Vote</h3>
              </div>
              <h4 className="text-xl md:text-2xl font-black text-stone-900 dark:text-white mb-3 leading-tight">Help pick what we talk about next.</h4>
              <p className="text-stone-500 dark:text-stone-400 font-medium flex-1">
                Cast your vote on the hub and steer the next session's topic.
              </p>
              <span className="mt-5 inline-flex items-center gap-2 font-bold text-primary group-hover:gap-3 transition-all">
                Vote on the hub
                <span className="material-symbols-outlined text-lg" aria-hidden="true">arrow_forward</span>
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* 4. WHY (value props) */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
        {[
          { icon: 'forum', title: 'No Scripts', desc: 'Forget textbooks. We speak how people actually speak — slang included.' },
          { icon: 'diversity_3', title: 'Find Your People', desc: 'Connect with students across majors and backgrounds. Break the bubble.' },
          { icon: 'rocket_launch', title: 'Level Up', desc: 'Confidence comes from doing. Mistakes are just proof you’re trying.' },
        ].map((item, i) => (
          <div key={i} className="p-7 rounded-[2rem] bg-surface-light dark:bg-surface-dark border border-stone-200 dark:border-white/5 hover:border-primary/40 transition-colors group">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-2xl" aria-hidden="true">{item.icon}</span>
            </div>
            <h3 className="text-xl font-black text-stone-900 dark:text-white mb-2">{item.title}</h3>
            <p className="text-stone-500 dark:text-stone-400 font-medium leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </section>

      {/* 5. CLOSING CTA */}
      <section>
        <div className="bg-stone-900 dark:bg-white rounded-[2.5rem] md:rounded-[3rem] p-8 md:p-14 text-center relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-56 h-56 bg-primary/20 rounded-full blur-[90px] group-hover:bg-primary/30 transition-colors" aria-hidden="true"></div>
          <div className="relative z-10 max-w-xl mx-auto">
            <h2 className="text-2xl md:text-4xl font-black text-white dark:text-stone-900 mb-6 leading-tight">
              Ready to join the conversation?
            </h2>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/hub" className="px-8 py-3.5 bg-primary text-[#1c160d] rounded-full text-lg font-bold hover:shadow-glow hover:scale-105 transition-all">
                See upcoming sessions
              </Link>
              <Link href="/about" className="px-8 py-3.5 bg-transparent border-2 border-white/20 dark:border-stone-900/20 text-white dark:text-stone-900 rounded-full text-lg font-bold hover:bg-white/10 dark:hover:bg-stone-900/5 transition-all">
                Read our story
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
