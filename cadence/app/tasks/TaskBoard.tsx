'use client'

import Link from "next/link";
import type { Task } from "@/lib/types";

interface Props {
  tasks: Task[];
}

const COLUMNS: { label: string; statuses: Task['status'][] }[] = [
  { label: 'To do',       statuses: ['not-started'] },
  { label: 'In progress', statuses: ['in-progress', 'on-hold'] },
  { label: 'Done',        statuses: ['complete'] },
];

const PRIORITY_STYLE: Record<Task['priority'], { background: string; color: string }> = {
  1: { background: '#fee2e2', color: '#991b1b' },
  2: { background: '#fef3c7', color: '#92400e' },
  3: { background: '#dbeafe', color: '#1e40af' },
};

export default function TaskBoard({ tasks }: Props) {
  return (
    <>
      <style>{`
        .tb-board {
          display: flex;
          gap: 1.25rem;
          align-items: flex-start;
        }
        .tb-col {
          flex: 1;
          min-width: 0;
          background: #f7f8fc;
          border: 1px solid #e2e8f0;
          border-radius: 10px;
          padding: 1rem;
        }
        .tb-col-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: #64748b;
          margin-bottom: 0.75rem;
        }
        .tb-count {
          background: #e2e8f0;
          color: #64748b;
          border-radius: 999px;
          padding: 0.1rem 0.5rem;
          font-size: 0.7rem;
        }
        .tb-card {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          background: #fff;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          padding: 0.75rem;
          margin-bottom: 0.6rem;
          transition: box-shadow 0.1s;
        }
        .tb-card:last-child { margin-bottom: 0; }
        .tb-card:hover { box-shadow: 0 2px 8px rgba(0,0,0,0.08); }
        .tb-title {
          font-size: 0.88rem;
          font-weight: 600;
          color: #1a1a2e;
          line-height: 1.35;
        }
        .tb-meta {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .tb-priority {
          font-size: 0.7rem;
          font-weight: 700;
          border-radius: 999px;
          padding: 0.1rem 0.5rem;
        }
        .tb-due {
          font-size: 0.75rem;
          color: #64748b;
        }
        .tb-empty {
          font-size: 0.82rem;
          color: #cbd5e1;
          text-align: center;
          padding: 1.5rem 0;
        }
      `}</style>
      <div className="tb-board">
        {COLUMNS.map(({ label, statuses }) => {
          const col = tasks.filter((t) => statuses.includes(t.status));
          return (
            <div key={label} className="tb-col">
              <h3 className="tb-col-header">
                {label}
                <span className="tb-count">{col.length}</span>
              </h3>
              {col.length === 0 ? (
                <p className="tb-empty">No tasks</p>
              ) : (
                col.map((task) => (
                  <div key={task.id} className="tb-card">
                    <Link href={`/tasks/${task.id}`} prefetch={false} className="tb-title">
                      {task.task}
                    </Link>
                    <div className="tb-meta">
                      <span className="tb-priority" style={PRIORITY_STYLE[task.priority]}>
                        P{task.priority}
                      </span>
                      <span className="tb-due">{task.due}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          );
        })}
      </div>
    </>
  );
}
