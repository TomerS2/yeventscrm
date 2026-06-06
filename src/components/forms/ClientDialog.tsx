"use client";

import { useTransition } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { createClient, updateClient } from "@/lib/actions/clients";

interface ClientData {
  id: string;
  firstName: string;
  lastName: string;
  email: string | null;
  phone: string | null;
  address: string | null;
  notes: string | null;
}

interface Props {
  open: boolean;
  onClose: () => void;
  client?: ClientData | null;
}

export function ClientDialog({ open, onClose, client }: Props) {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    startTransition(async () => {
      const result = client
        ? await updateClient(client.id, formData)
        : await createClient(formData);

      if (result.error) {
        toast.error(result.error);
      } else {
        toast.success(client ? "לקוח עודכן" : "לקוח נוצר");
        onClose();
        if (!client && "id" in result) router.push(`/clients/${result.id}`);
      }
    });
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{client ? "עריכת לקוח" : "לקוח חדש"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="firstName">שם פרטי *</Label>
              <Input id="firstName" name="firstName" required defaultValue={client?.firstName} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="lastName">שם משפחה *</Label>
              <Input id="lastName" name="lastName" required defaultValue={client?.lastName} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="phone">טלפון</Label>
              <Input id="phone" name="phone" type="tel" defaultValue={client?.phone ?? ""} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="email">אימייל</Label>
              <Input id="email" name="email" type="email" defaultValue={client?.email ?? ""} />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="address">כתובת</Label>
            <Input id="address" name="address" defaultValue={client?.address ?? ""} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="notes">הערות</Label>
            <Textarea id="notes" name="notes" rows={3} defaultValue={client?.notes ?? ""} />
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
