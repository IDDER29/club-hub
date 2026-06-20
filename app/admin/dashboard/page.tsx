import Link from 'next/link';
import { getDashboardData } from '@/lib/admin/dashboard';
import { formatEventDate, formatEventTime } from '@/lib/events/format';

export default async function AdminDashboard() {
  const data = await getDashboardData();
  const { nextEvent } = data;
  const firstName = data.adminName.split(' ')[0] || data.adminName;

  const capacityPct =
    nextEvent?.capacity && nextEvent.capacity > 0
      ? Math.min(100, Math.round((data.nextEventGoing / nextEvent.capacity) * 100))
      : null;
  const spotsLeft =
    nextEvent?.capacity != null ? Math.max(0, nextEvent.capacity - data.nextEventGoing) : null;

  return (
    <div className="space-y-8 animate-fade-in pb-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="size-2 rounded-full bg-green-500 animate-pulse"></span>
            <span className="text-xs font-bold uppercase tracking-widest text-stone-500 dark:text-stone-400">System Active</span>
          </div>
          <h1 className="text-4xl font-black tracking-tight text-stone-900 dark:text-white">Hi, {firstName}.</h1>
          <p className="text-stone-500 dark:text-stone-400 text-lg font-medium mt-1">Here&apos;s the pulse of your community today.</p>
        </div>

        <div className="flex items-center gap-3">
          <Link href="/admin/create-event" className="flex items-center gap-2 px-6 py-3 bg-primary text-[#1c160d] rounded-2xl text-sm font-bold hover:bg-primary-hover hover:-translate-y-0.5 transition-all active:translate-y-0 shadow-lg shadow-primary/25">
            <span className="material-symbols-outlined text-[20px]">add</span>
            Create Event
          </Link>
        </div>
      </div>

      {/* Hero & Stats Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8">
        {/* Next event hero */}
        <div className="lg:col-span-8 group relative bg-stone-900 rounded-[2.5rem] overflow-hidden shadow-2xl shadow-stone-900/20 aspect-[16/9] md:aspect-[21/10]">
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105 opacity-60"
            style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBK_390-fnZjYIGMKrLKW1YvWaXe_SMKGhphAucKVanS5Xb87cAP-YSr5XTJEIJOTrDUhdPD2FPS_4YxjPUlDGJfGvp4G4tQtrNlAKwQiaMMAuJaDAXLdifi-vyfkn6PuM4SP9A_GReX4spfL4rhBp86a7vxGUccfUt4NZWI7wbImfxrz5-kbEpnj5kgyBFdqa1qC4fEJZlbiLtDsQZ6LmO8rd4F11mnDupI3rmv01SX84Hj6eAIxLaIYoG3dQ1CYIv8thKvDjPU1w")' }}
          ></div>
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-900/50 to-transparent"></div>

          <div className="absolute inset-0 p-8 md:p-10 flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-white text-xs font-bold uppercase tracking-wider shadow-lg">
                <span className="material-symbols-outlined text-sm filled-icon text-primary">event_available</span>
                Up Next
              </span>
            </div>

            {nextEvent ? (
              <div>
                <Link href={`/admin/events/${nextEvent.id}`} className="block group/title">
                  <h2 className="text-3xl md:text-5xl font-black text-white mb-6 tracking-tight drop-shadow-md max-w-2xl leading-tight group-hover/title:text-primary transition-colors">
                    {nextEvent.title}
                  </h2>
                </Link>
                <div className="flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-8 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4 w-fit">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-white/10 text-primary">
                      <span className="material-symbols-outlined text-xl">calendar_month</span>
                    </div>
                    <div>
                      <p className="text-[10px] text-stone-300 font-bold uppercase tracking-wider">Date</p>
                      <p className="text-sm font-bold text-white">{formatEventDate(nextEvent.starts_at)}</p>
                    </div>
                  </div>
                  <div className="w-px h-8 bg-white/10 hidden md:block"></div>
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-white/10 text-primary">
                      <span className="material-symbols-outlined text-xl">schedule</span>
                    </div>
                    <div>
                      <p className="text-[10px] text-stone-300 font-bold uppercase tracking-wider">Time</p>
                      <p className="text-sm font-bold text-white">{formatEventTime(nextEvent.starts_at, null)}</p>
                    </div>
                  </div>
                  {nextEvent.location && (
                    <>
                      <div className="w-px h-8 bg-white/10 hidden md:block"></div>
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-white/10 text-primary">
                          <span className="material-symbols-outlined text-xl">location_on</span>
                        </div>
                        <div>
                          <p className="text-[10px] text-stone-300 font-bold uppercase tracking-wider">Location</p>
                          <p className="text-sm font-bold text-white">{nextEvent.location}</p>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            ) : (
              <div>
                <h2 className="text-3xl md:text-4xl font-black text-white mb-3">No upcoming events</h2>
                <Link href="/admin/create-event" className="inline-flex items-center gap-2 text-primary font-bold">
                  Create one <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Right column */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          {/* Capacity */}
          <div className="flex-1 bg-surface-light dark:bg-surface-dark rounded-[2.5rem] p-8 shadow-card border border-stone-200 dark:border-white/5 relative overflow-hidden flex flex-col justify-between">
            <div className="flex justify-between items-start mb-6 z-10 relative">
              <div>
                <h3 className="text-xl font-bold text-stone-900 dark:text-white">Capacity</h3>
                <p className="text-sm text-stone-500 font-medium">Next event registrations</p>
              </div>
              <div className="bg-primary/10 text-primary p-2 rounded-xl">
                <span className="material-symbols-outlined block">trending_up</span>
              </div>
            </div>

            <div className="relative z-10">
              {nextEvent ? (
                <>
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-6xl font-black text-stone-900 dark:text-white tracking-tighter">{data.nextEventGoing}</span>
                    <span className="text-xl font-bold text-stone-400">/ {nextEvent.capacity ?? '∞'}</span>
                  </div>
                  <div className="h-4 w-full bg-stone-100 dark:bg-stone-800 rounded-full overflow-hidden shadow-inner mb-4">
                    <div
                      className="h-full bg-gradient-to-r from-primary to-orange-400 rounded-full relative"
                      style={{ width: `${capacityPct ?? 0}%` }}
                    >
                      <div className="absolute inset-0 bg-white/20 animate-shimmer w-full h-full"></div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm font-bold">
                    <span className="px-3 py-1 rounded-lg bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 text-xs uppercase tracking-wide">
                      {capacityPct === null ? 'Unlimited' : capacityPct > 85 ? 'Almost Full' : capacityPct > 60 ? 'Filling Fast' : 'Plenty of Room'}
                    </span>
                    {spotsLeft !== null && <span className="text-stone-500">{spotsLeft} spots left</span>}
                  </div>
                </>
              ) : (
                <p className="text-stone-400 font-medium py-6">No upcoming events to track.</p>
              )}
            </div>
            <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none"></div>
          </div>

          {/* Quick stats */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white dark:bg-surface-dark p-4 rounded-[1.5rem] border border-stone-200 dark:border-white/5 shadow-sm">
              <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-500 flex items-center justify-center mb-3">
                <span className="material-symbols-outlined">group</span>
              </div>
              <div className="text-2xl font-black text-stone-900 dark:text-white">{data.memberCount}</div>
              <div className="text-xs font-bold text-stone-500 uppercase">Total Members</div>
            </div>
            <Link href="/admin/polls" className="bg-white dark:bg-surface-dark p-4 rounded-[1.5rem] border border-stone-200 dark:border-white/5 shadow-sm hover:shadow-md transition-all group">
              <div className="w-10 h-10 rounded-full bg-purple-50 dark:bg-purple-900/20 text-purple-500 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined">poll</span>
              </div>
              <div className="text-2xl font-black text-stone-900 dark:text-white">{data.openPollCount}</div>
              <div className="text-xs font-bold text-stone-500 uppercase">Open Polls</div>
            </Link>
          </div>
        </div>
      </div>

      {/* Recent Sign-ups */}
      <div>
        <div className="flex items-center justify-between mb-6 px-2">
          <h3 className="text-2xl font-black text-stone-900 dark:text-white">Recent Sign-ups</h3>
          {nextEvent && (
            <Link href={`/admin/events/${nextEvent.id}`} className="text-sm font-bold text-stone-500 hover:text-primary transition-colors flex items-center gap-1">
              View Full List <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </Link>
          )}
        </div>

        {data.recentSignups.length === 0 ? (
          <div className="text-center py-12 text-stone-400 bg-surface-light dark:bg-surface-dark rounded-[2rem] border border-stone-200 dark:border-white/5">
            <span className="material-symbols-outlined text-4xl block mb-2">event_busy</span>
            <p className="font-bold">No RSVPs yet</p>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            <div className="grid grid-cols-12 px-6 py-3 text-xs font-bold text-stone-400 uppercase tracking-wider">
              <div className="col-span-5 md:col-span-4">Member</div>
              <div className="col-span-4 hidden md:block">Event</div>
              <div className="col-span-4 md:col-span-2">Date</div>
              <div className="col-span-3 md:col-span-2">Status</div>
            </div>

            {data.recentSignups.map((s) => (
              <div key={`${s.userId}-${s.eventId}`} className="group grid grid-cols-12 items-center p-4 bg-surface-light dark:bg-surface-dark rounded-2xl shadow-sm border border-stone-200 dark:border-white/5 hover:shadow-card-hover transition-all duration-300">
                <div className="col-span-5 md:col-span-4 flex items-center gap-4 min-w-0">
                  <div
                    className="size-10 md:size-12 rounded-full bg-cover bg-center border-2 border-stone-100 dark:border-white/10 shrink-0 bg-stone-200 dark:bg-white/5 flex items-center justify-center font-bold text-stone-500"
                    style={s.avatarUrl ? { backgroundImage: `url('${s.avatarUrl}')` } : undefined}
                  >
                    {!s.avatarUrl && s.name.charAt(0).toUpperCase()}
                  </div>
                  <p className="font-bold text-stone-900 dark:text-white text-sm md:text-base truncate">{s.name}</p>
                </div>
                <div className="col-span-4 hidden md:flex min-w-0">
                  <span className="px-3 py-1 rounded-lg bg-stone-100 dark:bg-white/5 text-stone-600 dark:text-stone-300 text-xs font-bold border border-stone-200 dark:border-white/10 truncate">
                    {s.eventTitle}
                  </span>
                </div>
                <div className="col-span-4 md:col-span-2 text-sm font-medium text-stone-500">
                  {new Date(s.createdAt).toLocaleDateString()}
                </div>
                <div className="col-span-3 md:col-span-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold border bg-green-100 text-green-700 border-green-200 dark:bg-green-900/30 dark:text-green-400 dark:border-green-800">
                    <span className="size-1.5 rounded-full bg-green-500"></span>
                    Going
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
