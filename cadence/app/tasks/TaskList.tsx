'use client'

import Link from "next/link";
import type { Task } from "@/lib/types";

interface Props {
  tasks: Task[];
}

const STATUS_DOT: Record<Task['status'], string> = {
  'not-started': '#94a3b8',
  'in-progress': '#3b82f6',
  'on-hold':     '#f59e0b',
  'complete':    '#22c55e',
};

const PRIORITY_STYLE: Record<Task['priority'], { background: string; color: string }> = {
  1: { background: '#fee2e2', color: '#991b1b' },
  2: { background: '#fef3c7', color: '#92400e' },
  3: { background: '#dbeafe', color: '#1e40af' },
};

export default function TaskList({ tasks }: Props) {
  return (
    <>
      <style>{`
        .tl-wrap {
          border: 1px solid #e2e8f0;
          border-radius: 10px;
          overflow: hidden;
        }
        .tl-row {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.75rem 1.25rem;
          border-bottom: 1px solid #e2e8f0;
          transition: background 0.1s;
        }
        .tl-row:last-child { border-bottom: none; }
        .tl-row:hover { background: #f7f8fc; }
        .tl-dot {
          flex-shrink: 0;
          width: 10px;
          height: 10px;
          border-radius: 50%;
        }
        .tl-title {
          flex: 1;
          font-size: 0.9rem;
          font-weight: 500;
          color: #1a1a2e;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .tl-priority {
          flex-shrink: 0;
          font-size: 0.72rem;
          font-weight: 700;
          border-radius: 999px;
          padding: 0.15rem 0.55rem;
        }
        .tl-due {
          flex-shrink: 0;
          font-size: 0.78rem;
          color: #64748b;
          min-width: 5.5rem;
          text-align: right;
        }
        .tl-empty {
          padding: 1.5rem;
          text-align: center;
          font-size: 0.9rem;
          color: #94a3b8;
        }
      `}</style>
      <div className="tl-wrap">
        {tasks.length === 0 ? (
          <p className="tl-empty">No tasks match this filter.</p>
        ) : (
          tasks.map((task) => (
            <div key={task.id} className="tl-row">
              <span
                className="tl-dot"
                style={{ background: STATUS_DOT[task.status] }}
              />
              <Link href={`/tasks/${task.id}`} prefetch={false} className="tl-title">
                {task.task}
              </Link>
              <span className="tl-priority" style={PRIORITY_STYLE[task.priority]}>
                P{task.priority}
              </span>
              <span className="tl-due">{task.due}</span>
            </div>
          ))
        )}
      </div>
    </>
  );
}
