"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

const VendorSchema = z.object({
  name: z.string().min(1, "שם הספק הוא שדה חובה"),
  categoryId: z.string().optional().or(z.literal("")),
  contactName: z.string().optional().or(z.literal("")),
  email: z.string().email("כתובת אימייל לא תקינה").optional().or(z.literal("")),
  phone: z.string().optional().or(z.literal("")),
  website: z.string().optional().or(z.literal("")),
  address: z.string().optional().or(z.literal("")),
  notes: z.string().optional().or(z.literal("")),
  rating: z.coerce.number().min(1).max(5).optional().or(z.literal("")),
});

export async function getVendors() {
  return prisma.vendor.findMany({
    orderBy: { name: "asc" },
    include: {
      category: true,
      _count: { select: { events: true } },
    },
  });
}

export async function createVendor(formData: FormData) {
  const parsed = VendorSchema.safeParse({
    name: formData.get("name"),
    categoryId: formData.get("categoryId") || undefined,
    contactName: formData.get("contactName") || undefined,
    email: formData.get("email") || undefined,
    phone: formData.get("phone") || undefined,
    website: formData.get("website") || undefined,
    address: formData.get("address") || undefined,
    notes: formData.get("notes") || undefined,
    rating: formData.get("rating") || undefined,
  });
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  try {
    const { categoryId, rating, ...rest } = parsed.data;
    await prisma.vendor.create({
      data: {
        ...rest,
        contactName: rest.contactName || null,
        email: rest.email || null,
        phone: rest.phone || null,
        website: rest.website || null,
        address: rest.address || null,
        notes: rest.notes || null,
        categoryId: categoryId || null,
        rating: rating && typeof rating === "number" ? rating : null,
      },
    });
    revalidatePath("/vendors");
    return { success: true };
  } catch {
    return { error: "שגיאה ביצירת הספק" };
  }
}

export async function updateVendor(id: string, formData: FormData) {
  const parsed = VendorSchema.safeParse({
    name: formData.get("name"),
    categoryId: formData.get("categoryId") || undefined,
    contactName: formData.get("contactName") || undefined,
    email: formData.get("email") || undefined,
    phone: formData.get("phone") || undefined,
    website: formData.get("website") || undefined,
    address: formData.get("address") || undefined,
    notes: formData.get("notes") || undefined,
    rating: formData.get("rating") || undefined,
  });
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  try {
    const { categoryId, rating, ...rest } = parsed.data;
    await prisma.vendor.update({
      where: { id },
      data: {
        ...rest,
        contactName: rest.contactName || null,
        email: rest.email || null,
        phone: rest.phone || null,
        website: rest.website || null,
        address: rest.address || null,
        notes: rest.notes || null,
        categoryId: categoryId || null,
        rating: rating && typeof rating === "number" ? rating : null,
      },
    });
    revalidatePath("/vendors");
    return { success: true };
  } catch {
    return { error: "שגיאה בעדכון הספק" };
  }
}

export async function deleteVendor(id: string) {
  try {
    await prisma.vendor.delete({ where: { id } });
    revalidatePath("/vendors");
    return { success: true };
  } catch {
    return { error: "שגיאה במחיקת הספק" };
  }
}
