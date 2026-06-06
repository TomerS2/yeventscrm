"use client";

import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronRight, ChevronLeft } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import { EVENT_TYPE_LABELS } from "@/lib/constants";

const mockEvents = [
  { id: "1", title: "חתונת כהן & לוי", date: "2026-06-14", type: "WEDDING", status: "CONFIRMED" },
  { id: "2", title: "גאלה ארגונית גולדמן", date: "2026-06-20", type: "CORPORATE", status: "IN_PROGRESS" },
  { id: "3", title: "בר מצווה שפירו", date: "2026-07-05", type: "BAR_MITZVAH", status: "CONFIRMED" },
  { id: "4", title: "חתונת בן דוד & מזרחי", date: "2026-07-12", type: "WEDDING", status: "PROPOSAL_SENT" },
  { id: "5", title: "יום שנה לוי", date: "2026-08-01", type: "ANNIVERSARY", status: "INQUIRY" },
];

const eventTypeColors: Record<string, string> = {
  WEDDING: "bg-rose-100 text-rose-700 border-rose-200",
  CORPORATE: "bg-blue-100 text-blue-700 border-blue-200",
  BIRTHDAY: "bg-yellow-100 text-yellow-700 border-yellow-200",
  BAR_MITZVAH: "bg-purple-100 text-purple-700 border-purple-200",
  BAT_MITZVAH: "bg-pink-100 text-pink-700 border-pink-200",
  ANNIVERSARY: "bg-green-100 text-green-700 border-green-200",
  GRADUATION: "bg-orange-100 text-orange-700 border-orange-200",
  OTHER: "bg-gray-100 text-gray-700 border-gray-200",
};

const hebrewDays = ["א'", "ב'", "ג'", "ד'", "ה'", "ו'", "ש'"];

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year: number, month: number) {
  return new Date(year, month, 1).getDay();
}

export default function CalendarPage() {
  const today = new Date();
  const [current, setCurrent] = useState({ year: today.getFullYear(), month: today.getMonth() });

  const daysInMonth = getDaysInMonth(current.year, current.month);
  const firstDay = getFirstDayOfMonth(current.year, current.month);

  const monthName = new Date(current.year, current.month).toLocaleDateString("he-IL", {
    month: "long",
    year: "numeric",
  });

  const eventsThisMonth = mockEvents.filter((e) => {
    const d = new Date(e.date);
    return d.getFullYear() === current.year && d.getMonth() === current.month;
  });

  const eventsByDay: Record<number, typeof mockEvents> = {};
  eventsThisMonth.forEach((e) => {
    const day = new Date(e.date).getDate();
    if (!eventsByDay[day]) eventsByDay[day] = [];
    eventsByDay[day].push(e);
  });

  function prev() {
    setCurrent((c) => {
      if (c.month === 0) return { year: c.year - 1, month: 11 };
      return { year: c.year, month: c.month - 1 };
    });
  }

  function next() {
    setCurrent((c) => {
      if (c.month === 11) return { year: c.year + 1, month: 0 };
      return { year: c.year, month: c.month + 1 };
    });
  }

  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  return (
    <div>
      <Header title="יומן" />
      <div className="p-6 space-y-4">
        {/* Month navigation */}
        <div className="flex items-center justify-between">
          <Button variant="outline" size="icon" onClick={next}>
            <ChevronRight className="h-4 w-4" />
          </Button>
          <h2 className="text-lg font-semibold text-gray-900">{monthName}</h2>
          <Button variant="outline" size="icon" onClick={prev}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
        </div>

        {/* Day headers */}
        <div className="grid grid-cols-7 text-center text-xs font-medium text-gray-500 mb-1">
          {hebrewDays.map((d) => (
            <div key={d} className="py-2">{d}</div>
          ))}
        </div>

        {/* Calendar grid */}
        <div className="grid grid-cols-7 border-r border-t">
          {cells.map((day, i) => {
            const isToday =
              day === today.getDate() &&
              current.month === today.getMonth() &&
              current.year === today.getFullYear();
            const dayEvents = day ? (eventsByDay[day] ?? []) : [];

            return (
              <div key={i} className="min-h-[90px] border-b border-l p-1.5">
                {day && (
                  <>
                    <p className={`text-xs font-medium mb-1 h-6 w-6 flex items-center justify-center rounded-full ${
                      isToday ? "bg-rose-600 text-white" : "text-gray-500"
                    }`}>
                      {day}
                    </p>
                    <div className="space-y-0.5">
                      {dayEvents.map((e) => (
                        <Link key={e.id} href={`/events/${e.id}`}>
                          <div className={`rounded px-1.5 py-0.5 text-xs truncate border ${eventTypeColors[e.type]}`}>
                            {e.title}
                          </div>
                        </Link>
                      ))}
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>

        {/* Legend */}
        <Card>
          <CardContent className="flex flex-wrap gap-3 p-4">
            {Object.entries(eventTypeColors).map(([type, cls]) => (
              <div key={type} className="flex items-center gap-1.5">
                <div className={`h-3 w-3 rounded-sm border ${cls}`} />
                <span className="text-xs text-gray-600">{EVENT_TYPE_LABELS[type]}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
