"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { TaskDialog } from "@/components/forms/TaskDialog";

interface EventOption { id: string; title: string; }

export function TasksToolbar({ events }: { events: EventOption[] }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex items-center justify-end">
      <Button onClick={() => setOpen(true)} className="bg-rose-600 hover:bg-rose-700 text-white">
        <Plus className="h-4 w-4 ms-2" />
        משימה חדשה
      </Button>
      <TaskDialog open={open} onClose={() => setOpen(false)} events={events} />
    </div>
  );
}
