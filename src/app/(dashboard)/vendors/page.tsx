export const dynamic = "force-dynamic";

import { Header } from "@/components/layout/Header";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Phone, Globe, Star, Store } from "lucide-react";
import { getVendors } from "@/lib/actions/vendors";
import { getVendorTypes } from "@/lib/actions/vendorTypes";
import { VendorsToolbar } from "./VendorsToolbar";

export default async function VendorsPage() {
  const [vendors, vendorTypes] = await Promise.all([getVendors(), getVendorTypes()]);

  return (
    <div>
      <Header title="ספקים" />
      <div className="p-6 space-y-4">
        <VendorsToolbar vendorTypes={vendorTypes} />

        {vendors.length === 0 ? (
          <div className="text-center py-16 text-gray-400">
            <Store className="h-10 w-10 mx-auto mb-3 opacity-40" />
            <p>עדיין אין ספקים. צור ספק ראשון!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {vendors.map((vendor) => (
              <Card key={vendor.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="font-semibold text-gray-900">{vendor.name}</p>
                      {vendor.category && (
                        <Badge className={`mt-1 ${vendor.category.color}`}>
                          {vendor.category.name}
                        </Badge>
                      )}
                    </div>
                    {vendor.rating && (
                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`h-3.5 w-3.5 ${i < vendor.rating! ? "fill-yellow-400 text-yellow-400" : "text-gray-200"}`}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="space-y-1.5 text-sm text-gray-500">
                    {vendor.contactName && <p>{vendor.contactName}</p>}
                    {vendor.phone && (
                      <div className="flex items-center gap-2">
                        <Phone className="h-3.5 w-3.5 shrink-0" />
                        {vendor.phone}
                      </div>
                    )}
                    {vendor.website && (
                      <div className="flex items-center gap-2">
                        <Globe className="h-3.5 w-3.5 shrink-0" />
                        {vendor.website}
                      </div>
                    )}
                  </div>
                  <div className="mt-3 border-t pt-3 text-xs text-gray-400">
                    עבד איתנו ב-{vendor._count.events} אירועים
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
