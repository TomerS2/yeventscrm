"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  CalendarDays,
  Users,
  Store,
  CheckSquare,
  BarChart3,
  Settings,
  Heart,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", label: "לוח בקרה", icon: LayoutDashboard },
  { href: "/events", label: "אירועים", icon: CalendarDays },
  { href: "/clients", label: "לקוחות", icon: Users },
  { href: "/vendors", label: "ספקים", icon: Store },
  { href: "/calendar", label: "יומן", icon: CalendarDays },
  { href: "/tasks", label: "משימות", icon: CheckSquare },
  { href: "/reports", label: "דוחות", icon: BarChart3 },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex h-full w-64 flex-col border-s bg-white">
      <div className="flex h-16 items-center gap-2 border-b px-6">
        <Heart className="h-6 w-6 text-rose-500" />
        <span className="text-lg font-semibold tracking-tight">Omri Events</span>
      </div>
      <nav className="flex-1 space-y-1 p-4">
        {navItems.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
              pathname === href || pathname.startsWith(href + "/")
                ? "bg-rose-50 text-rose-700"
                : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
            )}
          >
            <Icon className="h-4 w-4 shrink-0" />
            {label}
          </Link>
        ))}
      </nav>
      <div className="border-t p-4">
        <Link
          href="/settings"
          className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900"
        >
          <Settings className="h-4 w-4 shrink-0" />
          הגדרות
        </Link>
      </div>
    </aside>
  );
}
