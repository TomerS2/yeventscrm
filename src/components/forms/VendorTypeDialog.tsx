"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createVendorType, updateVendorType } from "@/lib/actions/vendorTypes";

const COLOR_OPTIONS = [
  { label: "כתום", value: "bg-orange-100 text-orange-700" },
  { label: "סגול", value: "bg-purple-100 text-purple-700" },
  { label: "אינדיגו", value: "bg-indigo-100 text-indigo-700" },
  { label: "ורוד", value: "bg-pink-100 text-pink-700" },
  { label: "כחול", value: "bg-blue-100 text-blue-700" },
  { label: "תכלת", value: "bg-cyan-100 text-cyan-700" },
  { label: "ירוק", value: "bg-green-100 text-green-700" },
  { label: "ורד", value: "bg-rose-100 text-rose-700" },
  { label: "צהוב", value: "bg-yellow-100 text-yellow-700" },
  { label: "אפור", value: "bg-gray-100 text-gray-700" },
  { label: "ענבר", value: "bg-amber-100 text-amber-700" },
  { label: "טורקיז", value: "bg-teal-100 text-teal-700" },
  { label: "חצי-ירוק", value: "bg-slate-100 text-slate-700" },
];

interface Props {
  open: boolean;
  onClose: () => void;
  vendorType?: { id: string; name: string; color: string; order: number } | null;
}

export function VendorTypeDialog({ open, onClose, vendorType }: Props) {
  const [isPending, startTransition] = useTransition();
  const [color, setColor] = useState(vendorType?.color ?? COLOR_OPTIONS[0].value);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    formData.set("color", color);

    startTransition(async () => {
      const result = vendorType
        ? await updateVendorType(vendorType.id, formData)
        : await createVendorType(formData);

      if (result.error) {
        toast.error(result.error);
      } else {
        toast.success(vendorType ? "סוג ספק עודכן" : "סוג ספק נוצר");
        form.reset();
        onClose();
      }
    });
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{vendorType ? "עריכת סוג ספק" : "סוג ספק חדש"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="name">שם</Label>
            <Input id="name" name="name" required defaultValue={vendorType?.name} placeholder="לדוגמה: קייטרינג" />
          </div>

          <div className="space-y-1.5">
            <Label>צבע</Label>
            <div className="flex flex-wrap gap-2">
              {COLOR_OPTIONS.map((c) => (
                <button
                  key={c.value}
                  type="button"
                  onClick={() => setColor(c.value)}
                  className={`rounded-full px-3 py-1 text-xs font-medium border-2 transition-all ${c.value} ${
                    color === c.value ? "border-gray-800 scale-110" : "border-transparent"
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="order">סדר תצוגה</Label>
            <Input id="order" name="order" type="number" defaultValue={vendorType?.order ?? 0} className="w-24" />
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>ביטול</Button>
            <Button type="submit" disabled={isPending} className="bg-rose-600 hover:bg-rose-700 text-white">
              {isPending ? "שומר..." : "שמור"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
