"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

const VendorTypeSchema = z.object({
  name: z.string().min(1, "שם הוא שדה חובה"),
  color: z.string().min(1),
  order: z.coerce.number().default(0),
});

export async function getVendorTypes() {
  return prisma.vendorType.findMany({ orderBy: { order: "asc" } });
}

export async function createVendorType(formData: FormData) {
  const parsed = VendorTypeSchema.safeParse({
    name: formData.get("name"),
    color: formData.get("color"),
    order: formData.get("order"),
  });
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  try {
    await prisma.vendorType.create({ data: parsed.data });
    revalidatePath("/settings");
    revalidatePath("/vendors");
    return { success: true };
  } catch {
    return { error: "שגיאה ביצירת סוג הספק" };
  }
}

export async function updateVendorType(id: string, formData: FormData) {
  const parsed = VendorTypeSchema.safeParse({
    name: formData.get("name"),
    color: formData.get("color"),
    order: formData.get("order"),
  });
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  try {
    await prisma.vendorType.update({ where: { id }, data: parsed.data });
    revalidatePath("/settings");
    revalidatePath("/vendors");
    return { success: true };
  } catch {
    return { error: "שגיאה בעדכון סוג הספק" };
  }
}

export async function deleteVendorType(id: string) {
  try {
    await prisma.vendorType.delete({ where: { id } });
    revalidatePath("/settings");
    revalidatePath("/vendors");
    return { success: true };
  } catch {
    return { error: "לא ניתן למחוק — ספקים קשורים לסוג זה" };
  }
}
