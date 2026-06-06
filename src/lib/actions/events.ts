"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { z } from "zod";
import { EventType, EventStatus } from "@prisma/client";

const EventSchema = z.object({
  title: z.string().min(1, "כותרת היא שדה חובה"),
  type: z.nativeEnum(EventType),
  status: z.nativeEnum(EventStatus),
  clientId: z.string().min(1, "לקוח הוא שדה חובה"),
  date: z.string().min(1, "תאריך הוא שדה חובה"),
  venueName: z.string().optional().or(z.literal("")),
  venueAddress: z.string().optional().or(z.literal("")),
  guestCount: z.coerce.number().positive().optional().or(z.literal("")),
  totalBudget: z.coerce.number().positive().optional().or(z.literal("")),
  notes: z.string().optional().or(z.literal("")),
});

export async function getEvents() {
  return prisma.event.findMany({
    orderBy: { date: "asc" },
    include: { client: true },
  });
}

export async function getEvent(id: string) {
  return prisma.event.findUnique({
    where: { id },
    include: {
      client: true,
      vendors: { include: { vendor: { include: { category: true } } } },
      budgetItems: { include: { category: true } },
      tasks: { orderBy: { dueDate: "asc" } },
      timeline: { orderBy: { order: "asc" } },
      notes_: { orderBy: { createdAt: "desc" }, include: { author: true } },
    },
  });
}

export async function createEvent(formData: FormData) {
  const parsed = EventSchema.safeParse({
    title: formData.get("title"),
    type: formData.get("type"),
    status: formData.get("status"),
    clientId: formData.get("clientId"),
    date: formData.get("date"),
    venueName: formData.get("venueName") || undefined,
    venueAddress: formData.get("venueAddress") || undefined,
    guestCount: formData.get("guestCount") || undefined,
    totalBudget: formData.get("totalBudget") || undefined,
    notes: formData.get("notes") || undefined,
  });
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  try {
    const { guestCount, totalBudget, ...rest } = parsed.data;
    const event = await prisma.event.create({
      data: {
        ...rest,
        venueName: rest.venueName || null,
        venueAddress: rest.venueAddress || null,
        notes: rest.notes || null,
        date: new Date(rest.date),
        guestCount: typeof guestCount === "number" ? guestCount : null,
        totalBudget: typeof totalBudget === "number" ? totalBudget : null,
      },
    });
    revalidatePath("/events");
    revalidatePath("/dashboard");
    return { success: true, id: event.id };
  } catch {
    return { error: "שגיאה ביצירת האירוע" };
  }
}

export async function updateEvent(id: string, formData: FormData) {
  const parsed = EventSchema.safeParse({
    title: formData.get("title"),
    type: formData.get("type"),
    status: formData.get("status"),
    clientId: formData.get("clientId"),
    date: formData.get("date"),
    venueName: formData.get("venueName") || undefined,
    venueAddress: formData.get("venueAddress") || undefined,
    guestCount: formData.get("guestCount") || undefined,
    totalBudget: formData.get("totalBudget") || undefined,
    notes: formData.get("notes") || undefined,
  });
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  try {
    const { guestCount, totalBudget, ...rest } = parsed.data;
    await prisma.event.update({
      where: { id },
      data: {
        ...rest,
        venueName: rest.venueName || null,
        venueAddress: rest.venueAddress || null,
        notes: rest.notes || null,
        date: new Date(rest.date),
        guestCount: typeof guestCount === "number" ? guestCount : null,
        totalBudget: typeof totalBudget === "number" ? totalBudget : null,
      },
    });
    revalidatePath("/events");
    revalidatePath(`/events/${id}`);
    revalidatePath("/dashboard");
    return { success: true };
  } catch {
    return { error: "שגיאה בעדכון האירוע" };
  }
}

export async function deleteEvent(id: string) {
  try {
    await prisma.event.delete({ where: { id } });
    revalidatePath("/events");
    revalidatePath("/dashboard");
    return { success: true };
  } catch {
    return { error: "שגיאה במחיקת האירוע" };
  }
}
