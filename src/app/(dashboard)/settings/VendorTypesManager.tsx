"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { VendorTypeDialog } from "@/components/forms/VendorTypeDialog";
import { deleteVendorType } from "@/lib/actions/vendorTypes";

interface VendorType {
  id: string;
  name: string;
  color: string;
  order: number;
}

export function VendorTypesManager({ vendorTypes }: { vendorTypes: VendorType[] }) {
  const [createOpen, setCreateOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<VendorType | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleDelete = (id: string, name: string) => {
    if (!confirm(`למחוק את הקטגוריה "${name}"?`)) return;
    startTransition(async () => {
      const result = await deleteVendorType(id);
      if (result.error) toast.error(result.error);
      else toast.success("קטגוריה נמחקה");
    });
  };

  return (
    <>
      <Card>
        <CardContent className="p-0">
          <div className="divide-y">
            {vendorTypes.map((vt) => (
              <div key={vt.id} className="flex items-center justify-between px-4 py-3">
                <div className="flex items-center gap-3">
                  <span className="text-xs text-gray-400 w-6 text-center">{vt.order}</span>
                  <Badge className={vt.color}>{vt.name}</Badge>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => setEditTarget(vt)}
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-red-500 hover:text-red-700"
                    onClick={() => handleDelete(vt.id, vt.name)}
                    disabled={isPending}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            ))}

            {vendorTypes.length === 0 && (
              <p className="text-sm text-gray-400 text-center py-8">אין קטגוריות עדיין</p>
            )}
          </div>
        </CardContent>
      </Card>

      <Button
        onClick={() => setCreateOpen(true)}
        variant="outline"
        className="mt-3"
      >
        <Plus className="h-4 w-4 ms-2" />
        הוסף קטגוריה
      </Button>

      <VendorTypeDialog
        open={createOpen}
        onClose={() => setCreateOpen(false)}
      />
      <VendorTypeDialog
        open={!!editTarget}
        onClose={() => setEditTarget(null)}
        vendorType={editTarget}
      />
    </>
  );
}
