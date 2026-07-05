export interface Task {
  id: number;
  task: string;
  area: "home" | "work" | "school" | "other";
  status: "not-started" | "in-progress" | "on-hold" | "complete";
  priority: 1 | 2 | 3;
  due: string;
  notes: string;
}
