"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { EventDialog } from "@/components/forms/EventDialog";

interface Client { id: string; firstName: string; lastName: string; }

export function EventsToolbar({ clients }: { clients: Client[] }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex items-center justify-end">
      <Button onClick={() => setOpen(true)} className="bg-rose-600 hover:bg-rose-700 text-white">
        <Plus className="h-4 w-4 ms-2" />
        אירוע חדש
      </Button>
      <EventDialog open={open} onClose={() => setOpen(false)} clients={clients} />
    </div>
  );
}
