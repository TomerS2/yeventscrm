export const dynamic = "force-dynamic";

import { Header } from "@/components/layout/Header";
import { getVendorTypes } from "@/lib/actions/vendorTypes";
import { VendorTypesManager } from "./VendorTypesManager";

export default async function SettingsPage() {
  const vendorTypes = await getVendorTypes();

  return (
    <div>
      <Header title="הגדרות" />
      <div className="p-6 max-w-2xl space-y-8">

        <section>
          <h2 className="text-base font-semibold text-gray-900 mb-1">סוגי ספקים</h2>
          <p className="text-sm text-gray-500 mb-4">
            נהל את הקטגוריות של הספקים שלך. שינויים כאן ישפיעו על כל הספקים במערכת.
          </p>
          <VendorTypesManager vendorTypes={vendorTypes} />
        </section>

      </div>
    </div>
  );
}
