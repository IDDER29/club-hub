import { notFound } from 'next/navigation';
import { getEventById } from '@/lib/events/queries';
import EventForm, { type EventFormInitial } from './EventForm';

/** Derive date + start/end time (UTC, matching the app's UTC display convention). */
function toInitial(event: {
  title: string;
  description: string | null;
  starts_at: string;
  ends_at: string | null;
  location: string | null;
  capacity: number | null;
  cover_image_url: string | null;
}): EventFormInitial {
  const start = new Date(event.starts_at);
  const end = event.ends_at ? new Date(event.ends_at) : null;
  return {
    title: event.title,
    description: event.description ?? '',
    date: start.toISOString().slice(0, 10),
    startTime: start.toISOString().slice(11, 16),
    endTime: end ? end.toISOString().slice(11, 16) : '',
    location: event.location ?? '',
    capacity: event.capacity != null ? String(event.capacity) : '',
    coverImageUrl: event.cover_image_url,
  };
}

export default async function CreateOrEditEventPage({
  searchParams,
}: {
  searchParams: Promise<{ edit?: string }>;
}) {
  const { edit } = await searchParams;

  if (edit) {
    const event = await getEventById(edit);
    if (!event) notFound();
    return <EventForm mode="edit" eventId={edit} initial={toInitial(event)} />;
  }

  return <EventForm mode="create" />;
}
