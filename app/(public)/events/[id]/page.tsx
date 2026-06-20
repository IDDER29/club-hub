import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getEventById, getEventRsvpState } from '@/lib/events/queries';
import { formatEventDate, formatEventTime } from '@/lib/events/format';
import { getCurrentUser } from '@/lib/auth/session';
import RsvpButton from './RsvpButton';
import AttendeesFacepile from './AttendeesFacepile';

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const event = await getEventById(id);
  if (!event) return { title: 'Event Not Found — Club Hub' };
  return {
    title: `${event.title} — Club Hub`,
    description: event.description?.slice(0, 160) ?? 'Join us for this session.',
  };
}

export default async function EventDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const event = await getEventById(id);
  if (!event) notFound();

  const user = await getCurrentUser();
  const { goingCount, myStatus, facepile } = await getEventRsvpState(id, user?.id ?? null);
  const spotsLeft = event.capacity != null ? Math.max(0, event.capacity - goingCount) : null;
  const isFull = spotsLeft === 0;

  const hostName = event.host?.full_name ?? 'Club Hub';
  const hostAvatar = event.host?.avatar_url ?? null;

  return (
    <div className="flex-grow w-full bg-background-light dark:bg-background-dark min-h-screen font-display text-stone-900 dark:text-stone-100 pb-20 animate-fade-in">
      {/* Ambient Background */}
      <div className="fixed top-0 inset-x-0 h-[500px] bg-gradient-to-b from-stone-200/40 via-stone-100/20 to-transparent dark:from-stone-900/40 dark:via-background-dark/0 pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 md:pt-10">
        {/* Breadcrumb / Top Nav */}
        <nav className="flex items-center justify-between mb-8">
          <Link href="/hub" className="inline-flex items-center gap-2 text-sm font-bold text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-white transition-colors group">
            <div className="p-2 bg-white dark:bg-surface-dark rounded-full border border-stone-200 dark:border-white/10 shadow-sm group-hover:scale-105 transition-transform">
              <span className="material-symbols-outlined text-[16px] block">arrow_back</span>
            </div>
            <span>Back to Hub</span>
          </Link>
          <div className="flex gap-2">
            <button aria-label="Share event" className="p-2.5 bg-white dark:bg-surface-dark rounded-full border border-stone-200 dark:border-white/10 text-stone-500 hover:text-primary transition-colors shadow-sm">
              <span className="material-symbols-outlined text-[20px] block" aria-hidden="true">share</span>
            </button>
            <button aria-label="Save event" className="p-2.5 bg-white dark:bg-surface-dark rounded-full border border-stone-200 dark:border-white/10 text-stone-500 hover:text-red-500 transition-colors shadow-sm">
              <span className="material-symbols-outlined text-[20px] block" aria-hidden="true">favorite</span>
            </button>
          </div>
        </nav>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
          {/* LEFT COLUMN: Main Content (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-10">
            {/* 1. Hero Image */}
            <div
              className="relative rounded-[2.5rem] overflow-hidden aspect-[16/10] shadow-2xl shadow-stone-900/5 group border border-stone-200 dark:border-white/5 bg-stone-200 dark:bg-stone-700 bg-cover bg-center"
              style={event.cover_image_url ? { backgroundImage: `url("${event.cover_image_url}")` } : undefined}
            >
              <div className="absolute top-4 left-4 bg-white/90 dark:bg-black/80 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm border border-white/20">
                Event
              </div>
            </div>

            {/* 2. Event Header Info */}
            <div>
              <h1 className="text-4xl md:text-5xl font-black text-stone-900 dark:text-white leading-[1.1] mb-6 tracking-tight">
                {event.title}
              </h1>

              <div className="flex items-center gap-6">
                <div className="flex items-center gap-3">
                  {hostAvatar ? (
                    <Image src={hostAvatar} alt={hostName} width={48} height={48} className="w-12 h-12 rounded-full border-2 border-white dark:border-surface-dark shadow-md object-cover" />
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-primary/15 text-primary flex items-center justify-center font-bold border-2 border-white dark:border-surface-dark shadow-md">
                      {hostName.charAt(0).toUpperCase()}
                    </div>
                  )}
                  <div>
                    <p className="text-xs font-bold text-stone-400 uppercase">Hosted by</p>
                    <p className="font-bold text-stone-900 dark:text-white">{hostName}</p>
                  </div>
                </div>
                <div className="w-px h-8 bg-stone-200 dark:bg-white/10"></div>
                <div>
                  <p className="text-xs font-bold text-stone-400 uppercase">Club</p>
                  <p className="font-bold text-stone-900 dark:text-white">Language Exchange</p>
                </div>
              </div>
            </div>

            {/* 3. Description & Details */}
            <div className="space-y-8">
              <div className="prose dark:prose-invert max-w-none prose-lg text-stone-600 dark:text-stone-300 font-medium">
                <p className="whitespace-pre-line">{event.description ?? 'Details coming soon.'}</p>
              </div>

              {/* What to expect (static) */}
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

            {/* 4. Attendees */}
            <div className="pt-8 border-t border-stone-200 dark:border-white/5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-lg text-stone-900 dark:text-white">Who&apos;s going</h3>
                <span className="text-sm font-bold text-stone-500 dark:text-stone-400">{goingCount} going</span>
              </div>
              <AttendeesFacepile attendees={facepile} totalCount={goingCount} />
            </div>
          </div>

          {/* RIGHT COLUMN: Sticky Action Card (5 cols) */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 space-y-6">
              <div className="bg-white dark:bg-surface-dark rounded-[2.5rem] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-none border border-stone-200 dark:border-white/5 relative overflow-hidden">
                <div className="flex justify-between items-start mb-8">
                  <div>
                    <p className="text-stone-500 font-bold uppercase text-xs tracking-wider mb-1">Total Free</p>
                    <h2 className="text-4xl font-black text-stone-900 dark:text-white">$0</h2>
                  </div>
                  <div className="text-right">
                    {spotsLeft === null ? (
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400 text-xs font-bold border border-green-200 dark:border-green-900/50">
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                        Open
                      </div>
                    ) : spotsLeft === 0 ? (
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-100 dark:bg-red-900/20 text-red-700 dark:text-red-400 text-xs font-bold border border-red-200 dark:border-red-900/50">
                        Full
                      </div>
                    ) : spotsLeft <= 5 ? (
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-900/20 text-amber-700 dark:text-amber-400 text-xs font-bold border border-amber-200 dark:border-amber-900/50">
                        Only {spotsLeft} left
                      </div>
                    ) : (
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400 text-xs font-bold border border-green-200 dark:border-green-900/50">
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                        {spotsLeft} spots left
                      </div>
                    )}
                  </div>
                </div>

                {/* Timeline */}
                <div className="space-y-6 mb-8 relative">
                  <div className="absolute left-[19px] top-2 bottom-2 w-0.5 bg-stone-100 dark:bg-white/10"></div>

                  <div className="flex gap-4 relative z-10">
                    <div className="w-10 h-10 rounded-full bg-white dark:bg-surface-dark border border-stone-200 dark:border-white/10 flex items-center justify-center shrink-0 shadow-sm text-stone-500">
                      <span className="material-symbols-outlined text-[20px]">calendar_month</span>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-stone-400 uppercase mb-0.5">Date</p>
                      <p className="font-bold text-stone-900 dark:text-white">{formatEventDate(event.starts_at)}</p>
                    </div>
                  </div>

                  <div className="flex gap-4 relative z-10">
                    <div className="w-10 h-10 rounded-full bg-white dark:bg-surface-dark border border-stone-200 dark:border-white/10 flex items-center justify-center shrink-0 shadow-sm text-stone-500">
                      <span className="material-symbols-outlined text-[20px]">schedule</span>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-stone-400 uppercase mb-0.5">Time</p>
                      <p className="font-bold text-stone-900 dark:text-white">{formatEventTime(event.starts_at, event.ends_at)}</p>
                    </div>
                  </div>

                  {event.location && (
                    <div className="flex gap-4 relative z-10">
                      <div className="w-10 h-10 rounded-full bg-white dark:bg-surface-dark border border-stone-200 dark:border-white/10 flex items-center justify-center shrink-0 shadow-sm text-stone-500">
                        <span className="material-symbols-outlined text-[20px]">location_on</span>
                      </div>
                      <div>
                        <p className="text-xs font-bold text-stone-400 uppercase mb-0.5">Location</p>
                        <p className="font-bold text-stone-900 dark:text-white">{event.location}</p>
                      </div>
                    </div>
                  )}
                </div>

                <div className="space-y-3">
                  <RsvpButton
                    eventId={event.id}
                    initialStatus={myStatus}
                    userSignedIn={!!user}
                    isFull={isFull}
                  />
                  <button className="w-full py-3 rounded-xl bg-stone-100 dark:bg-white/5 text-stone-600 dark:text-stone-300 font-bold hover:bg-stone-200 dark:hover:bg-white/10 transition-colors">
                    Add to Calendar
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
