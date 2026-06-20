import Link from 'next/link';
import { getUpcomingEvents } from '@/lib/events/queries';
import EventCard from '@/components/events/EventCard';
import EventsEmptyState from '@/components/events/EventsEmptyState';
import { fetchOpenPoll, fetchUserVote } from '@/lib/polls/queries';
import { getCurrentUser } from '@/lib/auth/session';
import PollWidget from './PollWidget';

export default async function StudentHubPage() {
  const events = await getUpcomingEvents();
  const user = await getCurrentUser();
  const poll = await fetchOpenPoll();
  const userVoteOptionId =
    poll && user ? await fetchUserVote(poll.poll.id, user.id) : null;
  const firstName = (user?.user_metadata?.full_name as string | undefined)?.split(' ')[0];

  return (
    <div className="flex-1 flex flex-col items-center w-full min-h-screen pb-20 bg-background-light dark:bg-background-dark font-display text-stone-900 dark:text-stone-100">
      <div className="w-full max-w-[1280px] px-4 md:px-10 py-8 flex flex-col gap-10">

        {/* Compact hero banner */}
        <section className="relative w-full overflow-hidden rounded-[2.5rem] h-52 md:h-64 group shadow-xl shadow-primary/10 animate-fade-in">
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
            style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuADX6eEyVQXipf1rJUALZ1oyUS5qdfSXwTBx6OCt7Vv6lpixSqKsauc9WRJ-maR61Hx30akLzku_9LX9YNX1tXCCyhsL4KvJjHYt-Z5F-XLSR7V0-n9Fl0I58_omjj6hqaYJHEp9wGK070vST5PXUoEJicRC9ui_qv9ojtrMvhfxxDXx-ejhWyeMfO_wVQkaRDCaj42ECsgtylRV-cRcpaCVj4w5BKqG6SnQwA7rWQziJnXCe-Ag9fIimznGwkIWxrC0yKSShr7jZ8")' }}
          ></div>
          <div className="absolute inset-0 bg-gradient-to-r from-stone-900/85 via-stone-900/50 to-transparent"></div>
          <div className="relative h-full flex flex-col justify-center p-7 md:p-10 text-white max-w-xl">
            <h1 className="text-3xl md:text-4xl font-black tracking-tight mb-2 drop-shadow-lg">
              {firstName ? `Welcome back, ${firstName}.` : 'Connect. Speak. Belong.'}
            </h1>
            <p className="text-base md:text-lg font-medium text-stone-100/90 drop-shadow">
              See what&apos;s next, vote on the topic, and reserve your spot.
            </p>
          </div>
        </section>

        {/* Main grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: poll + tip */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <PollWidget
              results={poll}
              userVoteOptionId={userVoteOptionId}
              isSignedIn={!!user}
            />

            <div className="bg-secondary/5 border border-secondary/10 rounded-[2rem] p-7 flex flex-col gap-3">
              <div className="flex items-center gap-3 text-secondary-900 dark:text-secondary-100">
                <span className="material-symbols-outlined text-2xl" aria-hidden="true">lightbulb</span>
                <h3 className="text-lg font-bold">New here?</h3>
              </div>
              <p className="text-stone-600 dark:text-stone-300 leading-relaxed">
                Pick a session that fits your schedule, RSVP, and just show up — every level is welcome.
              </p>
            </div>
          </div>

          {/* Right: sessions */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl md:text-3xl font-black text-stone-900 dark:text-white flex items-center gap-3">
                <span className="w-1.5 h-7 rounded-full bg-primary block" aria-hidden="true"></span>
                Upcoming Sessions
              </h2>
              <Link href="/hub/my-rsvps" className="text-sm font-bold text-stone-500 hover:text-primary transition-colors flex items-center gap-1">
                My RSVPs <span className="material-symbols-outlined text-[18px]" aria-hidden="true">event_available</span>
              </Link>
            </div>

            {events.length === 0 ? (
              <EventsEmptyState />
            ) : (
              <div className="flex flex-col gap-4">
                {events.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
