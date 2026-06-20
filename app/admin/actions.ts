"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { isAdmin } from "@/lib/auth/isAdmin";

type FieldName =
  | "title"
  | "date"
  | "startTime"
  | "endTime"
  | "location"
  | "capacity";

export type CreateEventState = {
  fieldErrors: Partial<Record<FieldName, string>>;
  serverError?: string;
};

const todayStr = () => new Date().toISOString().slice(0, 10);

type ParsedEvent = {
  title: string;
  description: string | null;
  starts_at: string;
  ends_at: string | null;
  location: string | null;
  capacity: number | null;
  cover_image_url: string | null;
};

/** Validate + normalize the shared event form. Returns either errors or a row payload. */
function parseEventForm(
  formData: FormData,
): { errors: CreateEventState } | { values: ParsedEvent } {
  const title = (formData.get("title") as string)?.trim() ?? "";
  const description = (formData.get("description") as string)?.trim() || null;
  const date = (formData.get("date") as string) ?? "";
  const startTime = (formData.get("startTime") as string) ?? "";
  const endTime = (formData.get("endTime") as string) ?? "";
  const location = (formData.get("location") as string)?.trim() || null;
  const capacityRaw = (formData.get("capacity") as string)?.trim() ?? "";
  const coverImageUrl = (formData.get("coverImageUrl") as string)?.trim() || null;

  const fieldErrors: CreateEventState["fieldErrors"] = {};

  if (!title) fieldErrors.title = "Title is required.";
  else if (title.length > 200) fieldErrors.title = "Title is too long.";

  if (!date) fieldErrors.date = "Date is required.";
  else if (date < todayStr())
    fieldErrors.date = "Event date must be today or in the future.";

  if (!startTime) fieldErrors.startTime = "Start time is required.";
  if (endTime && startTime && endTime <= startTime)
    fieldErrors.endTime = "End time must be after the start time.";

  let capacity: number | null = null;
  if (capacityRaw) {
    const n = Number(capacityRaw);
    if (!Number.isInteger(n) || n <= 0)
      fieldErrors.capacity = "Capacity must be a positive whole number.";
    else capacity = n;
  }

  if (Object.keys(fieldErrors).length > 0) return { errors: { fieldErrors } };

  let starts_at: string;
  let ends_at: string | null = null;
  try {
    starts_at = new Date(`${date}T${startTime}`).toISOString();
    ends_at = endTime ? new Date(`${date}T${endTime}`).toISOString() : null;
  } catch {
    return { errors: { fieldErrors: { date: "Invalid date or time value." } } };
  }

  return {
    values: { title, description, starts_at, ends_at, location, capacity, cover_image_url: coverImageUrl },
  };
}

async function requireAdmin() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user || !isAdmin(user)) return null;
  return { supabase, user };
}

export async function createEvent(
  _prev: CreateEventState,
  formData: FormData,
): Promise<CreateEventState> {
  const ctx = await requireAdmin();
  if (!ctx) return { fieldErrors: {}, serverError: "You don't have admin access." };

  const parsed = parseEventForm(formData);
  if ("errors" in parsed) return parsed.errors;

  const { error } = await ctx.supabase
    .from("events")
    .insert({ ...parsed.values, created_by: ctx.user.id });
  if (error) return { fieldErrors: {}, serverError: error.message };

  revalidatePath("/hub");
  revalidatePath("/");
  redirect("/admin/dashboard");
}

export async function updateEvent(
  _prev: CreateEventState,
  formData: FormData,
): Promise<CreateEventState> {
  const ctx = await requireAdmin();
  if (!ctx) return { fieldErrors: {}, serverError: "You don't have admin access." };

  const eventId = (formData.get("eventId") as string)?.trim();
  if (!eventId) return { fieldErrors: {}, serverError: "Missing event id." };

  const parsed = parseEventForm(formData);
  if ("errors" in parsed) return parsed.errors;

  const { error } = await ctx.supabase
    .from("events")
    .update(parsed.values)
    .eq("id", eventId);
  if (error) return { fieldErrors: {}, serverError: error.message };

  revalidatePath("/hub");
  revalidatePath("/");
  revalidatePath(`/events/${eventId}`);
  redirect(`/admin/events/${eventId}`);
}

export async function deleteEvent(formData: FormData): Promise<void> {
  const ctx = await requireAdmin();
  if (!ctx) return;
  const eventId = (formData.get("eventId") as string)?.trim();
  if (!eventId) return;

  await ctx.supabase.from("events").delete().eq("id", eventId);
  revalidatePath("/hub");
  revalidatePath("/");
  redirect("/admin/dashboard");
}
