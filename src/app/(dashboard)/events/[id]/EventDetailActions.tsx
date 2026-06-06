"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Edit } from "lucide-react";
import { EventDialog } from "@/components/forms/EventDialog";
import { TaskDialog } from "@/components/forms/TaskDialog";

interface Props {
  event: {
    id: string; title: string; type: string; status: string;
    clientId: string; date: Date; venueName: string | null;
    venueAddress: string | null; guestCount: number | null;
    totalBudget: number | null; notes: string | null;
  };
  clients: { id: string; firstName: string; lastName: string }[];
  allEvents: { id: string; title: string }[];
}

export function EventDetailActions({ event, clients, allEvents }: Props) {
  const [editOpen, setEditOpen] = useState(false);

  return (
    <>
      <Button variant="outline" size="sm" onClick={() => setEditOpen(true)}>
        <Edit className="h-4 w-4 ms-2" />
        עריכת אירוע
      </Button>
      <EventDialog open={editOpen} onClose={() => setEditOpen(false)} event={event} clients={clients} />
    </>
  );
}
