export const dynamic = "force-dynamic";

import { Header } from "@/components/layout/Header";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Mail, Phone, MapPin, CalendarDays } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getClient } from "@/lib/actions/clients";
import { EVENT_STATUS_COLORS, EVENT_STATUS_LABELS, EVENT_TYPE_LABELS } from "@/lib/constants";
import { ClientDetailActions } from "./ClientDetailActions";

export default async function ClientDetailPage({ params }: { params: { id: string } }) {
  const client = await getClient(params.id);
  if (!client) notFound();

  return (
    <div>
      <Header title={`${client.firstName} ${client.lastName}`} />
      <div className="p-6 space-y-4">
        <div className="flex items-center justify-between">
          <Link href="/clients" className="text-gray-400 hover:text-gray-600">
            <ArrowRight className="h-5 w-5" />
          </Link>
          <ClientDetailActions client={client} />
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {/* Client info */}
          <Card className="md:col-span-1">
            <CardHeader><CardTitle className="text-sm">פרטי קשר</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-rose-100 text-rose-700 font-bold text-xl mx-auto">
                {client.firstName[0]}{client.lastName[0]}
              </div>
              <p className="text-center font-semibold text-gray-900">
                {client.firstName} {client.lastName}
              </p>
              <div className="space-y-2 text-sm text-gray-600">
                {client.email && (
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-gray-400 shrink-0" />
                    {client.email}
                  </div>
                )}
                {client.phone && (
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-gray-400 shrink-0" />
                    {client.phone}
                  </div>
                )}
                {client.address && (
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-gray-400 shrink-0" />
                    {client.address}
                  </div>
                )}
              </div>
              {client.notes && (
                <div className="rounded-lg bg-gray-50 p-3 text-xs text-gray-600">{client.notes}</div>
              )}
            </CardContent>
          </Card>

          <div className="md:col-span-2 space-y-4">
            {/* Events */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-sm">אירועים ({client.events.length})</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {client.events.length === 0 ? (
                  <p className="text-sm text-gray-400 text-center py-4">אין אירועים ללקוח זה</p>
                ) : client.events.map((event) => (
                  <Link key={event.id} href={`/events/${event.id}`}>
                    <div className="flex items-center justify-between rounded-lg border p-3 hover:bg-gray-50 transition-colors">
                      <div>
                        <p className="text-sm font-medium text-gray-900">{event.title}</p>
                        <div className="flex items-center gap-3 mt-0.5 text-xs text-gray-500">
                          <span className="flex items-center gap-1">
                            <CalendarDays className="h-3 w-3" />
                            {new Date(event.date).toLocaleDateString("he-IL", { month: "long", day: "numeric", year: "numeric" })}
                          </span>
                          {event.venueName && (
                            <span className="flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              {event.venueName}
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="text-xs">{EVENT_TYPE_LABELS[event.type]}</Badge>
                        <Badge className={EVENT_STATUS_COLORS[event.status]}>{EVENT_STATUS_LABELS[event.status]}</Badge>
                      </div>
                    </div>
                  </Link>
                ))}
              </CardContent>
            </Card>

            {/* Notes */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-sm">הערות ותיעוד תקשורת</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {client.notes_?.length === 0 ? (
                  <p className="text-sm text-gray-400 text-center py-4">אין הערות</p>
                ) : client.notes_?.map((note) => (
                  <div key={note.id} className="rounded-lg border p-3">
                    <p className="text-sm text-gray-700">{note.content}</p>
                    <p className="text-xs text-gray-400 mt-1">
                      {note.author.name ?? note.author.email} · {new Date(note.createdAt).toLocaleDateString("he-IL")}
                    </p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
