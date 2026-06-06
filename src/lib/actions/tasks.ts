"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { z } from "zod";
import { TaskStatus, Priority } from "@prisma/client";

const TaskSchema = z.object({
  title: z.string().min(1, "כותרת המשימה היא שדה חובה"),
  status: z.nativeEnum(TaskStatus),
  priority: z.nativeEnum(Priority),
  dueDate: z.string().optional().or(z.literal("")),
  eventId: z.string().optional().or(z.literal("")),
});

export async function getTasks(eventId?: string) {
  return prisma.task.findMany({
    where: eventId ? { eventId } : {},
    orderBy: [{ priority: "asc" }, { dueDate: "asc" }],
    include: { event: true },
  });
}

export async function createTask(formData: FormData) {
  const parsed = TaskSchema.safeParse({
    title: formData.get("title"),
    status: formData.get("status"),
    priority: formData.get("priority"),
    dueDate: formData.get("dueDate") || undefined,
    eventId: formData.get("eventId") || undefined,
  });
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  try {
    const { dueDate, eventId, ...rest } = parsed.data;
    await prisma.task.create({
      data: {
        ...rest,
        dueDate: dueDate ? new Date(dueDate) : null,
        eventId: eventId || null,
      },
    });
    revalidatePath("/tasks");
    if (parsed.data.eventId) revalidatePath(`/events/${parsed.data.eventId}`);
    return { success: true };
  } catch {
    return { error: "שגיאה ביצירת המשימה" };
  }
}

export async function updateTask(id: string, formData: FormData) {
  const parsed = TaskSchema.safeParse({
    title: formData.get("title"),
    status: formData.get("status"),
    priority: formData.get("priority"),
    dueDate: formData.get("dueDate") || undefined,
    eventId: formData.get("eventId") || undefined,
  });
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  try {
    const { dueDate, eventId, ...rest } = parsed.data;
    await prisma.task.update({
      where: { id },
      data: {
        ...rest,
        dueDate: dueDate ? new Date(dueDate) : null,
        eventId: eventId || null,
      },
    });
    revalidatePath("/tasks");
    return { success: true };
  } catch {
    return { error: "שגיאה בעדכון המשימה" };
  }
}

export async function updateTaskStatus(id: string, status: TaskStatus) {
  try {
    const task = await prisma.task.update({ where: { id }, data: { status } });
    revalidatePath("/tasks");
    if (task.eventId) revalidatePath(`/events/${task.eventId}`);
    return { success: true };
  } catch {
    return { error: "שגיאה בעדכון הסטטוס" };
  }
}

export async function deleteTask(id: string) {
  try {
    await prisma.task.delete({ where: { id } });
    revalidatePath("/tasks");
    return { success: true };
  } catch {
    return { error: "שגיאה במחיקת המשימה" };
  }
}
