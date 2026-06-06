"use client";

import { useTransition } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { createEvent, updateEvent } from "@/lib/actions/events";
import { EVENT_TYPE_LABELS, EVENT_STATUS_LABELS } from "@/lib/constants";

interface ClientOption {
  id: string;
  firstName: string;
  lastName: string;
}

interface EventData {
  id: string;
  title: string;
  type: string;
  status: string;
  clientId: string;
  date: Date;
  venueName: string | null;
  venueAddress: string | null;
  guestCount: number | null;
  totalBudget: number | null;
  notes: string | null;
}

interface Props {
  open: boolean;
  onClose: () => void;
  event?: EventData | null;
  clients: ClientOption[];
}

export function EventDialog({ open, onClose, event, clients }: Props) {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    startTransition(async () => {
      const result = event
        ? await updateEvent(event.id, formData)
        : await createEvent(formData);

      if (result.error) {
        toast.error(result.error);
      } else {
        toast.success(event ? "אירוע עודכן" : "אירוע נוצר");
        onClose();
        if (!event && "id" in result) router.push(`/events/${result.id}`);
      }
    });
  };

  const dateValue = event?.date
    ? new Date(event.date).toISOString().split("T")[0]
    : "";

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{event ? "עריכת אירוע" : "אירוע חדש"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="title">כותרת האירוע *</Label>
            <Input id="title" name="title" required defaultValue={event?.title} placeholder="לדוגמה: חתונת כהן & לוי" />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="space-y-1.5">
              <Label>סוג אירוע</Label>
              <Select name="type" defaultValue={event?.type ?? "WEDDING"}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(EVENT_TYPE_LABELS).map(([k, v]) => (
                    <SelectItem key={k} value={k}>{v}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label>סטטוס</Label>
              <Select name="status" defaultValue={event?.status ?? "INQUIRY"}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(EVENT_STATUS_LABELS).map(([k, v]) => (
                    <SelectItem key={k} value={k}>{v}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="date">תאריך *</Label>
              <Input id="date" name="date" type="date" required defaultValue={dateValue} />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label>לקוח *</Label>
            <Select name="clientId" defaultValue={event?.clientId ?? ""}>
              <SelectTrigger>
                <SelectValue placeholder="בחר לקוח..." />
              </SelectTrigger>
              <SelectContent>
                {clients.map((c) => (
                  <SelectItem key={c.id} value={c.id}>
                    {c.firstName} {c.lastName}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="venueName">שם האולם/מקום</Label>
              <Input id="venueName" name="venueName" defaultValue={event?.venueName ?? ""} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="venueAddress">כתובת</Label>
              <Input id="venueAddress" name="venueAddress" defaultValue={event?.venueAddress ?? ""} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="guestCount">מספר אורחים</Label>
              <Input id="guestCount" name="guestCount" type="number" defaultValue={event?.guestCount ?? ""} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="totalBudget">תקציב כולל (₪)</Label>
              <Input id="totalBudget" name="totalBudget" type="number" defaultValue={event?.totalBudget ?? ""} />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="notes">הערות</Label>
            <Textarea id="notes" name="notes" rows={3} defaultValue={event?.notes ?? ""} />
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
