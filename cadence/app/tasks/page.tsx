import { tasks } from "@/lib/data";
import TaskView from "./TaskView";

export default async function TasksPage() {
  return <TaskView tasks={tasks} />;
}
