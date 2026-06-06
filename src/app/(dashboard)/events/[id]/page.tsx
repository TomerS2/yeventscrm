export const dynamic = "force-dynamic";

import { Header } from "@/components/layout/Header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CalendarDays, MapPin, Users, DollarSign, ArrowRight } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getEvent } from "@/lib/actions/events";
import { getClients } from "@/lib/actions/clients";
import { getEvents } from "@/lib/actions/events";
import { EVENT_STATUS_COLORS, EVENT_STATUS_LABELS, EVENT_TYPE_LABELS, VENDOR_STATUS_COLORS, VENDOR_STATUS_LABELS, TASK_STATUS_COLORS, TASK_STATUS_LABELS } from "@/lib/constants";
import { EventDetailActions } from "./EventDetailActions";

export default async function EventDetailPage({ params }: { params: { id: string } }) {
  const [event, clients, allEvents] = await Promise.all([
    getEvent(params.id),
    getClients(),
    getEvents(),
  ]);

  if (!event) notFound();

  const totalEstimated = event.budgetItems.reduce((s, i) => s + i.estimated, 0);
  const totalActual = event.budgetItems.reduce((s, i) => s + (i.actual ?? 0), 0);
  const totalPaid = event.budgetItems.reduce((s, i) => s + i.paid, 0);

  return (
    <div>
      <Header title={event.title} />
      <div className="p-6 space-y-4">
        {/* Top bar */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/events" className="text-gray-400 hover:text-gray-600">
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Badge className={EVENT_STATUS_COLORS[event.status]}>
              {EVENT_STATUS_LABELS[event.status]}
            </Badge>
            <Badge variant="outline">{EVENT_TYPE_LABELS[event.type]}</Badge>
          </div>
          <EventDetailActions event={event} clients={clients} allEvents={allEvents} />
        </div>

        {/* Quick info */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Card>
            <CardContent className="flex items-center gap-3 p-4">
              <CalendarDays className="h-5 w-5 text-rose-500 shrink-0" />
              <div>
                <p className="text-xs text-gray-500">תאריך</p>
                <p className="text-sm font-medium">
                  {new Date(event.date).toLocaleDateString("he-IL", { month: "long", day: "numeric", year: "numeric" })}
                </p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex items-center gap-3 p-4">
              <MapPin className="h-5 w-5 text-rose-500 shrink-0" />
              <div>
                <p className="text-xs text-gray-500">מיקום</p>
                <p className="text-sm font-medium">{event.venueName ?? "לא הוזן"}</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex items-center gap-3 p-4">
              <Users className="h-5 w-5 text-rose-500 shrink-0" />
              <div>
                <p className="text-xs text-gray-500">אורחים</p>
                <p className="text-sm font-medium">{event.guestCount ?? "—"}</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex items-center gap-3 p-4">
              <DollarSign className="h-5 w-5 text-rose-500 shrink-0" />
              <div>
                <p className="text-xs text-gray-500">תקציב</p>
                <p className="text-sm font-medium">
                  {event.totalBudget ? `₪${event.totalBudget.toLocaleString("he-IL")}` : "—"}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="overview">
          <TabsList>
            <TabsTrigger value="overview">סקירה</TabsTrigger>
            <TabsTrigger value="vendors">ספקים ({event.vendors.length})</TabsTrigger>
            <TabsTrigger value="budget">תקציב</TabsTrigger>
            <TabsTrigger value="tasks">משימות ({event.tasks.length})</TabsTrigger>
            <TabsTrigger value="timeline">לו"ז</TabsTrigger>
          </TabsList>

          {/* Overview */}
          <TabsContent value="overview" className="mt-4">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <Card>
                <CardHeader><CardTitle className="text-sm">לקוח</CardTitle></CardHeader>
                <CardContent className="space-y-1 text-sm">
                  <Link href={`/clients/${event.clientId}`} className="font-medium text-rose-600 hover:underline">
                    {event.client.firstName} {event.client.lastName}
                  </Link>
                  {event.client.phone && <p className="text-gray-500">{event.client.phone}</p>}
                  {event.client.email && <p className="text-gray-500">{event.client.email}</p>}
                </CardContent>
              </Card>
              <Card>
                <CardHeader><CardTitle className="text-sm">מיקום</CardTitle></CardHeader>
                <CardContent className="space-y-1 text-sm">
                  <p className="font-medium">{event.venueName ?? "לא הוזן"}</p>
                  {event.venueAddress && <p className="text-gray-500">{event.venueAddress}</p>}
                </CardContent>
              </Card>
              {event.notes && (
                <Card className="md:col-span-2">
                  <CardHeader><CardTitle className="text-sm">הערות</CardTitle></CardHeader>
                  <CardContent className="text-sm text-gray-600">{event.notes}</CardContent>
                </Card>
              )}
            </div>
          </TabsContent>

          {/* Vendors */}
          <TabsContent value="vendors" className="mt-4">
            <Card>
              <CardHeader><CardTitle className="text-sm">ספקים</CardTitle></CardHeader>
              <CardContent>
                {event.vendors.length === 0 ? (
                  <p className="text-sm text-gray-400 text-center py-4">עדיין לא הוזמנו ספקים</p>
                ) : (
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b text-gray-500 text-right">
                        <th className="pb-2 font-medium">שם</th>
                        <th className="pb-2 font-medium">קטגוריה</th>
                        <th className="pb-2 font-medium">סטטוס</th>
                        <th className="pb-2 font-medium text-left">מחיר</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {event.vendors.map((ev) => (
                        <tr key={ev.id}>
                          <td className="py-2.5 font-medium">{ev.vendor.name}</td>
                          <td className="py-2.5 text-gray-500">
                            {ev.vendor.category ? (
                              <Badge className={ev.vendor.category.color}>{ev.vendor.category.name}</Badge>
                            ) : "—"}
                          </td>
                          <td className="py-2.5">
                            <Badge className={VENDOR_STATUS_COLORS[ev.status]}>{VENDOR_STATUS_LABELS[ev.status]}</Badge>
                          </td>
                          <td className="py-2.5 text-left">
                            {ev.agreedPrice ? `₪${ev.agreedPrice.toLocaleString("he-IL")}` : "—"}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Budget */}
          <TabsContent value="budget" className="mt-4">
            <Card>
              <CardHeader><CardTitle className="text-sm">פירוט תקציב</CardTitle></CardHeader>
              <CardContent>
                {event.budgetItems.length === 0 ? (
                  <p className="text-sm text-gray-400 text-center py-4">עדיין לא הוזנו סעיפי תקציב</p>
                ) : (
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b text-gray-500 text-right">
                        <th className="pb-2 font-medium">סעיף</th>
                        <th className="pb-2 font-medium text-left">הערכה</th>
                        <th className="pb-2 font-medium text-left">בפועל</th>
                        <th className="pb-2 font-medium text-left">שולם</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {event.budgetItems.map((item) => (
                        <tr key={item.id}>
                          <td className="py-2.5 font-medium">{item.name}</td>
                          <td className="py-2.5 text-left">₪{item.estimated.toLocaleString("he-IL")}</td>
                          <td className="py-2.5 text-left">{item.actual != null ? `₪${item.actual.toLocaleString("he-IL")}` : "—"}</td>
                          <td className="py-2.5 text-left text-green-700">₪{item.paid.toLocaleString("he-IL")}</td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot>
                      <tr className="border-t font-semibold">
                        <td className="pt-3">סה"כ</td>
                        <td className="pt-3 text-left">₪{totalEstimated.toLocaleString("he-IL")}</td>
                        <td className="pt-3 text-left">₪{totalActual.toLocaleString("he-IL")}</td>
                        <td className="pt-3 text-left text-green-700">₪{totalPaid.toLocaleString("he-IL")}</td>
                      </tr>
                    </tfoot>
                  </table>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tasks */}
          <TabsContent value="tasks" className="mt-4">
            <Card>
              <CardHeader><CardTitle className="text-sm">משימות</CardTitle></CardHeader>
              <CardContent className="space-y-2">
                {event.tasks.length === 0 ? (
                  <p className="text-sm text-gray-400 text-center py-4">אין משימות לאירוע זה</p>
                ) : event.tasks.map((task) => (
                  <div key={task.id} className="flex items-center justify-between rounded-lg border p-3">
                    <div>
                      <p className={`text-sm font-medium ${task.status === "DONE" ? "line-through text-gray-400" : "text-gray-900"}`}>
                        {task.title}
                      </p>
                      {task.dueDate && (
                        <p className="text-xs text-gray-400 mt-0.5">
                          עד {new Date(task.dueDate).toLocaleDateString("he-IL")}
                        </p>
                      )}
                    </div>
                    <Badge className={TASK_STATUS_COLORS[task.status]}>{TASK_STATUS_LABELS[task.status]}</Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Timeline */}
          <TabsContent value="timeline" className="mt-4">
            <Card>
              <CardHeader><CardTitle className="text-sm">לוח זמנים יום האירוע</CardTitle></CardHeader>
              <CardContent>
                {event.timeline.length === 0 ? (
                  <p className="text-sm text-gray-400 text-center py-4">עדיין לא נוצר לו"ז</p>
                ) : (
                  <div className="space-y-0">
                    {event.timeline.map((item, i) => (
                      <div key={item.id} className="flex gap-4">
                        <div className="flex flex-col items-center">
                          <div className="flex h-8 w-14 items-center justify-center text-xs font-mono text-gray-500 shrink-0">
                            {new Date(item.startTime).toLocaleTimeString("he-IL", { hour: "2-digit", minute: "2-digit" })}
                          </div>
                          {i < event.timeline.length - 1 && <div className="w-px flex-1 bg-gray-200 my-0.5" />}
                        </div>
                        <div className="pb-4">
                          <p className="text-sm font-medium text-gray-900">{item.title}</p>
                          {item.notes && <p className="text-xs text-gray-500 mt-0.5">{item.notes}</p>}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
