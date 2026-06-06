export const dynamic = "force-dynamic";

import { Header } from "@/components/layout/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, CalendarDays, DollarSign } from "lucide-react";

const revenueByMonth = [
  { month: "ינואר", revenue: 45000, events: 2 },
  { month: "פברואר", revenue: 32000, events: 1 },
  { month: "מרץ", revenue: 78000, events: 3 },
  { month: "אפריל", revenue: 55000, events: 2 },
  { month: "מאי", revenue: 92000, events: 4 },
  { month: "יוני", revenue: 110000, events: 4 },
];

const eventsByType = [
  { type: "חתונה", count: 18, revenue: 320000, pct: 62 },
  { type: "ארגוני", count: 5, revenue: 145000, pct: 19 },
  { type: "בר/בת מצווה", count: 6, revenue: 85000, pct: 12 },
  { type: "אחר", count: 4, revenue: 45000, pct: 7 },
];

const maxRevenue = Math.max(...revenueByMonth.map((m) => m.revenue));
const typeColors = ["bg-rose-500", "bg-blue-500", "bg-purple-500", "bg-gray-400"];

export default function ReportsPage() {
  const totalRevenue = revenueByMonth.reduce((s, m) => s + m.revenue, 0);
  const totalEvents = revenueByMonth.reduce((s, m) => s + m.events, 0);
  const avgRevenuePerEvent = Math.round(totalRevenue / totalEvents);

  return (
    <div>
      <Header title="דוחות" />
      <div className="p-6 space-y-6">
        {/* KPI row */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">הכנסות שנה עד כה</p>
                  <p className="text-2xl font-bold">₪{totalRevenue.toLocaleString("he-IL")}</p>
                  <div className="flex items-center gap-1 mt-1 text-xs text-green-600">
                    <TrendingUp className="h-3 w-3" />
                    +18% לעומת אשתקד
                  </div>
                </div>
                <div className="rounded-lg bg-rose-50 p-3">
                  <DollarSign className="h-5 w-5 text-rose-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">אירועים שנה עד כה</p>
                  <p className="text-2xl font-bold">{totalEvents}</p>
                  <div className="flex items-center gap-1 mt-1 text-xs text-green-600">
                    <TrendingUp className="h-3 w-3" />
                    +3 לעומת אשתקד
                  </div>
                </div>
                <div className="rounded-lg bg-blue-50 p-3">
                  <CalendarDays className="h-5 w-5 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">הכנסה ממוצעת לאירוע</p>
                  <p className="text-2xl font-bold">₪{avgRevenuePerEvent.toLocaleString("he-IL")}</p>
                  <div className="flex items-center gap-1 mt-1 text-xs text-green-600">
                    <TrendingUp className="h-3 w-3" />
                    +8% לעומת אשתקד
                  </div>
                </div>
                <div className="rounded-lg bg-green-50 p-3">
                  <TrendingUp className="h-5 w-5 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Revenue by month */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-semibold">הכנסות לפי חודש</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {revenueByMonth.map((m) => (
                  <div key={m.month} className="flex items-center gap-3">
                    <span className="w-14 text-xs text-gray-500 text-right">{m.month}</span>
                    <div className="flex-1 bg-gray-100 rounded-full h-6 overflow-hidden">
                      <div
                        className="h-full bg-rose-500 rounded-full flex items-center justify-start ps-2 transition-all"
                        style={{ width: `${(m.revenue / maxRevenue) * 100}%` }}
                      >
                        <span className="text-xs text-white font-medium">
                          ₪{(m.revenue / 1000).toFixed(0)}k
                        </span>
                      </div>
                    </div>
                    <span className="text-xs text-gray-400 w-16">{m.events} אירועים</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Events by type */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-semibold">אירועים לפי סוג</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {eventsByType.map((et, i) => (
                  <div key={et.type}>
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <div className={`h-2.5 w-2.5 rounded-full ${typeColors[i]}`} />
                        <span className="text-sm text-gray-700">{et.type}</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <span className="text-gray-500">{et.count} אירועים</span>
                        <span className="font-medium text-gray-900">₪{et.revenue.toLocaleString("he-IL")}</span>
                      </div>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${typeColors[i]}`}
                        style={{ width: `${et.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
