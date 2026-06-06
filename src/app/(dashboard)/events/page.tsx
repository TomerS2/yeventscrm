export const dynamic = "force-dynamic";

import { Header } from "@/components/layout/Header";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CalendarDays, MapPin, Users } from "lucide-react";
import Link from "next/link";
import { getEvents } from "@/lib/actions/events";
import { getClients } from "@/lib/actions/clients";
import { EVENT_STATUS_COLORS, EVENT_STATUS_LABELS, EVENT_TYPE_LABELS } from "@/lib/constants";
import { EventsToolbar } from "./EventsToolbar";

export default async function EventsPage() {
  const [events, clients] = await Promise.all([getEvents(), getClients()]);

  return (
    <div>
      <Header title="אירועים" />
      <div className="p-6 space-y-4">
        <EventsToolbar clients={clients} />

        {events.length === 0 ? (
          <div className="text-center py-16 text-gray-400">
            <CalendarDays className="h-10 w-10 mx-auto mb-3 opacity-40" />
            <p>עדיין אין אירועים. צור אירוע ראשון!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {events.map((event) => (
              <Link key={event.id} href={`/events/${event.id}`}>
                <Card className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <p className="font-semibold text-gray-900">{event.title}</p>
                        <p className="text-xs text-gray-500 mt-0.5">
                          {event.client.firstName} {event.client.lastName}
                        </p>
                      </div>
                      <Badge className={EVENT_STATUS_COLORS[event.status]}>
                        {EVENT_STATUS_LABELS[event.status]}
                      </Badge>
                    </div>
                    <div className="space-y-1.5 text-sm text-gray-500">
                      <div className="flex items-center gap-2">
                        <CalendarDays className="h-3.5 w-3.5 shrink-0" />
                        {new Date(event.date).toLocaleDateString("he-IL", {
                          weekday: "long", month: "long", day: "numeric", year: "numeric",
                        })}
                      </div>
                      {event.venueName && (
                        <div className="flex items-center gap-2">
                          <MapPin className="h-3.5 w-3.5 shrink-0" />
                          {event.venueName}
                        </div>
                      )}
                      {event.guestCount && (
                        <div className="flex items-center gap-2">
                          <Users className="h-3.5 w-3.5 shrink-0" />
                          {event.guestCount} אורחים
                        </div>
                      )}
                    </div>
                    <div className="mt-3 flex items-center justify-between border-t pt-3">
                      <Badge variant="outline" className="text-xs">
                        {EVENT_TYPE_LABELS[event.type]}
                      </Badge>
                      {event.totalBudget && (
                        <span className="text-sm font-medium text-gray-700">
                          ₪{event.totalBudget.toLocaleString("he-IL")}
                        </span>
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
