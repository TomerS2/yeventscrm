"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { VendorDialog } from "@/components/forms/VendorDialog";

interface VendorType { id: string; name: string; color: string; }

export function VendorsToolbar({ vendorTypes }: { vendorTypes: VendorType[] }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex items-center justify-end">
      <Button onClick={() => setOpen(true)} className="bg-rose-600 hover:bg-rose-700 text-white">
        <Plus className="h-4 w-4 ms-2" />
        ספק חדש
      </Button>
      <VendorDialog open={open} onClose={() => setOpen(false)} vendorTypes={vendorTypes} />
    </div>
  );
}
