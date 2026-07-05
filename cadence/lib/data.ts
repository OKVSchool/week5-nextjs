import type { Task } from "@/lib/types";

export const tasks: Task[] = [
  { id: 1, task: "Deep-clean the garage",      area: "home",   status: "not-started", priority: 2, due: "2026-07-12", notes: "" },
  { id: 2, task: "Finish Q3 report",           area: "work",   status: "in-progress", priority: 1, due: "2026-07-08", notes: "Check figures with manager first" },
  { id: 3, task: "Study for midterm",          area: "school", status: "on-hold",     priority: 3, due: "2026-07-20", notes: "" },
  { id: 4, task: "Book dentist appointment",   area: "other",  status: "complete",    priority: 2, due: "N/A",        notes: "Rescheduled twice already" },
];
