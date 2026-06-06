"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Edit } from "lucide-react";
import { ClientDialog } from "@/components/forms/ClientDialog";

interface Props {
  client: {
    id: string; firstName: string; lastName: string;
    email: string | null; phone: string | null;
    address: string | null; notes: string | null;
  };
}

export function ClientDetailActions({ client }: Props) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="outline" size="sm" onClick={() => setOpen(true)}>
        <Edit className="h-4 w-4 ms-2" />
        עריכת לקוח
      </Button>
      <ClientDialog open={open} onClose={() => setOpen(false)} client={client} />
    </>
  );
}
