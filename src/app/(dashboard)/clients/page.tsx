export const dynamic = "force-dynamic";

import { Header } from "@/components/layout/Header";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Mail, Phone, Users } from "lucide-react";
import Link from "next/link";
import { getClients } from "@/lib/actions/clients";
import { ClientsToolbar } from "./ClientsToolbar";

export default async function ClientsPage() {
  const clients = await getClients();

  return (
    <div>
      <Header title="לקוחות" />
      <div className="p-6 space-y-4">
        <ClientsToolbar />

        {clients.length === 0 ? (
          <div className="text-center py-16 text-gray-400">
            <Users className="h-10 w-10 mx-auto mb-3 opacity-40" />
            <p>עדיין אין לקוחות. צור לקוח ראשון!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {clients.map((client) => (
              <Link key={client.id} href={`/clients/${client.id}`}>
                <Card className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-rose-100 text-rose-700 font-semibold text-sm shrink-0">
                          {client.firstName[0]}{client.lastName[0]}
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900">
                            {client.firstName} {client.lastName}
                          </p>
                          <Badge variant="outline" className="text-xs mt-0.5">
                            {client._count.events} אירוע{client._count.events !== 1 ? "ים" : ""}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-1.5 text-sm text-gray-500">
                      {client.email && (
                        <div className="flex items-center gap-2">
                          <Mail className="h-3.5 w-3.5 shrink-0" />
                          {client.email}
                        </div>
                      )}
                      {client.phone && (
                        <div className="flex items-center gap-2">
                          <Phone className="h-3.5 w-3.5 shrink-0" />
                          {client.phone}
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
