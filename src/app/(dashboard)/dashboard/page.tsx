export const dynamic = "force-dynamic";

import { Header } from "@/components/layout/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CalendarDays, Users, DollarSign, CheckSquare, Clock } from "lucide-react";
import Link from "next/link";

const stats = [
  {
    title: "אירועים קרובים",
    value: "12",
    change: "+2 החודש",
    icon: CalendarDays,
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    title: "לקוחות פעילים",
    value: "34",
    change: "+5 החודש",
    icon: Users,
    color: "text-green-600",
    bg: "bg-green-50",
  },
  {
    title: "הכנסות (שנה עד כה)",
    value: "₪ 284,000",
    change: "+18% לעומת אשתקד",
    icon: DollarSign,
    color: "text-rose-600",
    bg: "bg-rose-50",
  },
  {
    title: "משימות פתוחות",
    value: "28",
    change: "6 באיחור",
    icon: CheckSquare,
    color: "text-orange-600",
    bg: "bg-orange-50",
  },
];

const upcomingEvents = [
  {
    id: "1",
    title: "חתונת כהן & לוי",
    date: "2026-06-14",
    type: "WEDDING",
    status: "CONFIRMED",
    venue: "וילה מרינה, תל אביב",
  },
  {
    id: "2",
    title: "גאלה ארגונית גולדמן",
    date: "2026-06-20",
    type: "CORPORATE",
    status: "IN_PROGRESS",
    venue: "הילטון תל אביב",
  },
  {
    id: "3",
    title: "בר מצווה שפירו",
    date: "2026-07-05",
    type: "BAR_MITZVAH",
    status: "CONFIRMED",
    venue: "כפר המכביה",
  },
  {
    id: "4",
    title: "חתונת בן דוד & מזרחי",
    date: "2026-07-12",
    type: "WEDDING",
    status: "PROPOSAL_SENT",
    venue: "מרינה הרצליה",
  },
];

const recentTasks = [
  { id: "1", title: "שליחת חוזה למשפחת כהן", eventId: "1", dueDate: "05/06/2026", priority: "URGENT" },
  { id: "2", title: "אישור תפריט קייטרינג לגאלה גולדמן", eventId: "2", dueDate: "08/06/2026", priority: "HIGH" },
  { id: "3", title: "הזמנת צלם לבר מצווה שפירו", eventId: "3", dueDate: "10/06/2026", priority: "HIGH" },
  { id: "4", title: "שליחת חשבונית מקדמה — בן דוד", eventId: "4", dueDate: "12/06/2026", priority: "MEDIUM" },
];

const statusColors: Record<string, string> = {
  INQUIRY: "bg-gray-100 text-gray-700",
  PROPOSAL_SENT: "bg-blue-100 text-blue-700",
  CONFIRMED: "bg-green-100 text-green-700",
  IN_PROGRESS: "bg-yellow-100 text-yellow-700",
  COMPLETED: "bg-purple-100 text-purple-700",
  CANCELLED: "bg-red-100 text-red-700",
};

const statusLabels: Record<string, string> = {
  INQUIRY: "פנייה",
  PROPOSAL_SENT: "הצעה נשלחה",
  CONFIRMED: "מאושר",
  IN_PROGRESS: "בתהליך",
  COMPLETED: "הושלם",
  CANCELLED: "בוטל",
};

const priorityColors: Record<string, string> = {
  LOW: "bg-gray-100 text-gray-600",
  MEDIUM: "bg-blue-100 text-blue-700",
  HIGH: "bg-orange-100 text-orange-700",
  URGENT: "bg-red-100 text-red-700",
};

const priorityLabels: Record<string, string> = {
  LOW: "נמוכה",
  MEDIUM: "בינונית",
  HIGH: "גבוהה",
  URGENT: "דחוף",
};

export default function DashboardPage() {
  return (
    <div>
      <Header title="לוח בקרה" />
      <div className="p-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <Card key={stat.title}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">{stat.title}</p>
                    <p className="mt-1 text-2xl font-bold text-gray-900">{stat.value}</p>
                    <p className="mt-1 text-xs text-gray-400">{stat.change}</p>
                  </div>
                  <div className={`rounded-lg p-3 ${stat.bg}`}>
                    <stat.icon className={`h-5 w-5 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Upcoming Events */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-base font-semibold">אירועים קרובים</CardTitle>
              <Link href="/events" className="text-sm text-rose-600 hover:underline">
                הצג הכל
              </Link>
            </CardHeader>
            <CardContent className="space-y-3">
              {upcomingEvents.map((event) => (
                <Link
                  key={event.id}
                  href={`/events/${event.id}`}
                  className="flex items-center justify-between rounded-lg border p-3 hover:bg-gray-50 transition-colors"
                >
                  <div>
                    <p className="text-sm font-medium text-gray-900">{event.title}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{event.venue}</p>
                    <p className="text-xs text-gray-400 mt-0.5 flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {new Date(event.date).toLocaleDateString("he-IL", {
                        month: "long",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                  <Badge className={statusColors[event.status]}>
                    {statusLabels[event.status]}
                  </Badge>
                </Link>
              ))}
            </CardContent>
          </Card>

          {/* Open Tasks */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-base font-semibold">משימות פתוחות</CardTitle>
              <Link href="/tasks" className="text-sm text-rose-600 hover:underline">
                הצג הכל
              </Link>
            </CardHeader>
            <CardContent className="space-y-3">
              {recentTasks.map((task) => (
                <div
                  key={task.id}
                  className="flex items-center justify-between rounded-lg border p-3"
                >
                  <div>
                    <p className="text-sm font-medium text-gray-900">{task.title}</p>
                    <p className="text-xs text-gray-400 mt-0.5">עד {task.dueDate}</p>
                  </div>
                  <Badge className={priorityColors[task.priority]}>
                    {priorityLabels[task.priority]}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
