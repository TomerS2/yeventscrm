"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { ClientDialog } from "@/components/forms/ClientDialog";

export function ClientsToolbar() {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex items-center justify-end">
      <Button onClick={() => setOpen(true)} className="bg-rose-600 hover:bg-rose-700 text-white">
        <Plus className="h-4 w-4 ms-2" />
        לקוח חדש
      </Button>
      <ClientDialog open={open} onClose={() => setOpen(false)} />
    </div>
  );
}
