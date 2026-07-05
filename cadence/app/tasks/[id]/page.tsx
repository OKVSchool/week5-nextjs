import { notFound } from "next/navigation";
import type { Task } from "@/lib/types";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function TaskPage({ params }: Props) {
  const { id } = await params;

  const base = process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000";
  const res = await fetch(`${base}/api/tasks/${id}`);

  if (!res.ok) notFound();

  const task = (await res.json()) as Task;

  return (
    <main className="task-detail">
      <h1 className="task-detail-title">{task.task}</h1>
      <dl className="task-detail-meta">
        <dt>Area</dt>
        <dd>{task.area}</dd>
        <dt>Status</dt>
        <dd><span className={`priority-pill status-${task.status}`}>{task.status}</span></dd>
        <dt>Priority</dt>
        <dd><span className={`priority-pill priority-${task.priority}`}>P{task.priority}</span></dd>
        <dt>Due</dt>
        <dd>{task.due}</dd>
        {task.notes && (
          <>
            <dt>Notes</dt>
            <dd>{task.notes}</dd>
          </>
        )}
      </dl>
    </main>
  );
}
