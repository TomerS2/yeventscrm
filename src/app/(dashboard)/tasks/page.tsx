export const dynamic = "force-dynamic";

import { Header } from "@/components/layout/Header";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CalendarDays, CheckSquare } from "lucide-react";
import { TASK_STATUS_COLORS, TASK_STATUS_LABELS, PRIORITY_COLORS, PRIORITY_LABELS } from "@/lib/constants";
import Link from "next/link";
import { getTasks } from "@/lib/actions/tasks";
import { getEvents } from "@/lib/actions/events";
import { TasksToolbar } from "./TasksToolbar";

export default async function TasksPage() {
  const [tasks, events] = await Promise.all([getTasks(), getEvents()]);

  const groups = [
    { label: "דחוף", tasks: tasks.filter((t) => t.priority === "URGENT" && t.status !== "DONE") },
    { label: "בתהליך", tasks: tasks.filter((t) => t.status === "IN_PROGRESS" && t.priority !== "URGENT") },
    { label: "לביצוע", tasks: tasks.filter((t) => t.status === "TODO" && t.priority !== "URGENT") },
    { label: "הושלם", tasks: tasks.filter((t) => t.status === "DONE") },
  ];

  return (
    <div>
      <Header title="משימות" />
      <div className="p-6 space-y-4">
        <TasksToolbar events={events} />

        {tasks.length === 0 ? (
          <div className="text-center py-16 text-gray-400">
            <CheckSquare className="h-10 w-10 mx-auto mb-3 opacity-40" />
            <p>אין משימות פתוחות!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {groups.map((group) => {
              if (group.tasks.length === 0) return null;
              return (
                <Card key={group.label}>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm flex items-center gap-2">
                      {group.label}
                      <Badge variant="outline" className="text-xs">{group.tasks.length}</Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {group.tasks.map((task) => (
                      <div key={task.id} className="flex items-center justify-between rounded-lg border p-3">
                        <div>
                          <p className={`text-sm font-medium ${task.status === "DONE" ? "line-through text-gray-400" : "text-gray-900"}`}>
                            {task.title}
                          </p>
                          <div className="flex items-center gap-3 mt-0.5 text-xs text-gray-500">
                            {task.event && (
                              <Link href={`/events/${task.eventId}`} className="hover:text-rose-600 hover:underline">
                                {task.event.title}
                              </Link>
                            )}
                            {task.dueDate && (
                              <span className="flex items-center gap-1">
                                <CalendarDays className="h-3 w-3" />
                                עד {new Date(task.dueDate).toLocaleDateString("he-IL")}
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge className={PRIORITY_COLORS[task.priority]}>{PRIORITY_LABELS[task.priority]}</Badge>
                          <Badge className={TASK_STATUS_COLORS[task.status]}>{TASK_STATUS_LABELS[task.status]}</Badge>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
