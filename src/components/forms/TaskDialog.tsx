"use client";

import { useTransition } from "react";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { createTask, updateTask } from "@/lib/actions/tasks";

interface TaskData {
  id: string;
  title: string;
  status: string;
  priority: string;
  dueDate: Date | null;
  eventId: string | null;
}

interface EventOption {
  id: string;
  title: string;
}

interface Props {
  open: boolean;
  onClose: () => void;
  task?: TaskData | null;
  events: EventOption[];
  defaultEventId?: string;
}

export function TaskDialog({ open, onClose, task, events, defaultEventId }: Props) {
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    startTransition(async () => {
      const result = task
        ? await updateTask(task.id, formData)
        : await createTask(formData);

      if (result.error) {
        toast.error(result.error);
      } else {
        toast.success(task ? "משימה עודכנה" : "משימה נוצרה");
        onClose();
      }
    });
  };

  const dueDateValue = task?.dueDate
    ? new Date(task.dueDate).toISOString().split("T")[0]
    : "";

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{task ? "עריכת משימה" : "משימה חדשה"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="title">כותרת *</Label>
            <Input id="title" name="title" required defaultValue={task?.title} />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label>עדיפות</Label>
              <Select name="priority" defaultValue={task?.priority ?? "MEDIUM"}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="LOW">נמוכה</SelectItem>
                  <SelectItem value="MEDIUM">בינונית</SelectItem>
                  <SelectItem value="HIGH">גבוהה</SelectItem>
                  <SelectItem value="URGENT">דחוף</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label>סטטוס</Label>
              <Select name="status" defaultValue={task?.status ?? "TODO"}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="TODO">לביצוע</SelectItem>
                  <SelectItem value="IN_PROGRESS">בתהליך</SelectItem>
                  <SelectItem value="DONE">הושלם</SelectItem>
                  <SelectItem value="CANCELLED">בוטל</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="dueDate">תאריך יעד</Label>
            <Input id="dueDate" name="dueDate" type="date" defaultValue={dueDateValue} />
          </div>

          <div className="space-y-1.5">
            <Label>אירוע קשור</Label>
            <Select name="eventId" defaultValue={task?.eventId ?? defaultEventId ?? ""}>
              <SelectTrigger>
                <SelectValue placeholder="ללא אירוע" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">ללא אירוע</SelectItem>
                {events.map((ev) => (
                  <SelectItem key={ev.id} value={ev.id}>{ev.title}</SelectItem>
                ))}
              </SelectContent>
            </Select>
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
