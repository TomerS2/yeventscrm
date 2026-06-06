"use client";

import { useTransition } from "react";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { createVendor, updateVendor } from "@/lib/actions/vendors";

interface VendorType {
  id: string;
  name: string;
  color: string;
}

interface VendorData {
  id: string;
  name: string;
  categoryId: string | null;
  contactName: string | null;
  email: string | null;
  phone: string | null;
  website: string | null;
  notes: string | null;
  rating: number | null;
}

interface Props {
  open: boolean;
  onClose: () => void;
  vendor?: VendorData | null;
  vendorTypes: VendorType[];
}

export function VendorDialog({ open, onClose, vendor, vendorTypes }: Props) {
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    startTransition(async () => {
      const result = vendor
        ? await updateVendor(vendor.id, formData)
        : await createVendor(formData);

      if (result.error) {
        toast.error(result.error);
      } else {
        toast.success(vendor ? "ספק עודכן" : "ספק נוצר");
        onClose();
      }
    });
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{vendor ? "עריכת ספק" : "ספק חדש"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="name">שם הספק *</Label>
            <Input id="name" name="name" required defaultValue={vendor?.name} />
          </div>

          <div className="space-y-1.5">
            <Label>סוג ספק</Label>
            <Select name="categoryId" defaultValue={vendor?.categoryId ?? ""}>
              <SelectTrigger>
                <SelectValue placeholder="בחר סוג..." />
              </SelectTrigger>
              <SelectContent>
                {vendorTypes.map((vt) => (
                  <SelectItem key={vt.id} value={vt.id}>{vt.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="contactName">איש קשר</Label>
              <Input id="contactName" name="contactName" defaultValue={vendor?.contactName ?? ""} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="phone">טלפון</Label>
              <Input id="phone" name="phone" type="tel" defaultValue={vendor?.phone ?? ""} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="email">אימייל</Label>
              <Input id="email" name="email" type="email" defaultValue={vendor?.email ?? ""} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="website">אתר</Label>
              <Input id="website" name="website" defaultValue={vendor?.website ?? ""} />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="rating">דירוג (1-5)</Label>
            <Select name="rating" defaultValue={vendor?.rating?.toString() ?? ""}>
              <SelectTrigger className="w-32">
                <SelectValue placeholder="בחר..." />
              </SelectTrigger>
              <SelectContent>
                {[1, 2, 3, 4, 5].map((r) => (
                  <SelectItem key={r} value={r.toString()}>{"★".repeat(r)}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="notes">הערות</Label>
            <Textarea id="notes" name="notes" rows={2} defaultValue={vendor?.notes ?? ""} />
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
