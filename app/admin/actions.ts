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

export async function createEvent(
  _prevState: CreateEventState,
  formData: FormData,
): Promise<CreateEventState> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user || !isAdmin(user)) {
    return { fieldErrors: {}, serverError: "You don't have admin access." };
  }

  const title = (formData.get("title") as string)?.trim() ?? "";
  const description = (formData.get("description") as string)?.trim() || null;
  const date = (formData.get("date") as string) ?? "";
  const startTime = (formData.get("startTime") as string) ?? "";
  const endTime = (formData.get("endTime") as string) ?? "";
  const location = (formData.get("location") as string)?.trim() || null;
  const capacityRaw = (formData.get("capacity") as string)?.trim() ?? "";
  const coverImageUrl =
    (formData.get("coverImageUrl") as string)?.trim() || null;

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

  if (Object.keys(fieldErrors).length > 0) return { fieldErrors };

  let startsAt: string;
  let endsAt: string | null = null;
  try {
    startsAt = new Date(`${date}T${startTime}`).toISOString();
    endsAt = endTime ? new Date(`${date}T${endTime}`).toISOString() : null;
  } catch {
    return { fieldErrors: { date: "Invalid date or time value." } };
  }

  const { error } = await supabase.from("events").insert({
    title,
    description,
    starts_at: startsAt,
    ends_at: endsAt,
    location,
    capacity,
    cover_image_url: coverImageUrl,
    created_by: user.id,
  });

  if (error) {
    return { fieldErrors: {}, serverError: error.message };
  }

  revalidatePath("/hub");
  revalidatePath("/");
  redirect("/admin/dashboard");
}
