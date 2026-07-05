'use client'

import Link from "next/link";
import { useState } from "react";
import type { Task } from "@/lib/types";

type Filter = 'all' | 'todo' | 'doing' | 'done';
type Sort   = 'priority' | 'due' | 'recent';
type View   = 'list' | 'board';

const STATUS_MAP: Record<Exclude<Filter, 'all'>, Task['status']> = {
  todo:  'not-started',
  doing: 'in-progress',
  done:  'complete',
};

function applyFilterAndSort(tasks: Task[], filter: Filter, sort: Sort): Task[] {
  const filtered = filter === 'all'
    ? [...tasks]
    : tasks.filter((t) => t.status === STATUS_MAP[filter]);

  return filtered.sort((a, b) => {
    if (sort === 'priority') return a.priority - b.priority;
    if (sort === 'due') {
      if (a.due === 'N/A') return 1;
      if (b.due === 'N/A') return -1;
      return a.due.localeCompare(b.due);
    }
    return b.id - a.id; // recent: higher id = newer
  });
}

interface Props {
  tasks: Task[];
}

export default function TaskView({ tasks }: Props) {
  const [filter, setFilter] = useState<Filter>('all');
  const [sort,   setSort]   = useState<Sort>('priority');
  const [view,   setView]   = useState<View>('list');

  const visible = applyFilterAndSort(tasks, filter, sort);

  return (
    <main className="briefings">
      <h2 className="section-title">All Tasks</h2>

      <div className="task-controls">
        <div className="control-group">
          {(['all', 'todo', 'doing', 'done'] as Filter[]).map((f) => (
            <button
              key={f}
              className={`ctrl-btn${filter === f ? ' ctrl-btn-active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="control-group">
          {(['priority', 'due', 'recent'] as Sort[]).map((s) => (
            <button
              key={s}
              className={`ctrl-btn${sort === s ? ' ctrl-btn-active' : ''}`}
              onClick={() => setSort(s)}
            >
              {s}
            </button>
          ))}
        </div>

        <div className="control-group">
          {(['list', 'board'] as View[]).map((v) => (
            <button
              key={v}
              className={`ctrl-btn${view === v ? ' ctrl-btn-active' : ''}`}
              onClick={() => setView(v)}
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      <div
        className="task-grid"
        style={view === 'list' ? { gridTemplateColumns: '1fr' } : undefined}
      >
        {visible.map((task) => (
          <Link key={task.id} href={`/tasks/${task.id}`}>
            <div className="task-card">
              <p className="task-name">{task.task}</p>
              <div className="task-selects">
                <span className="pill area-select">{task.area}</span>
                <span className={`pill status-${task.status}`}>{task.status}</span>
              </div>
              <div className="task-meta">
                <span className={`priority-pill priority-${task.priority}`}>P{task.priority}</span>
                <span className="task-due">{task.due}</span>
              </div>
              {task.notes && <p className="task-notes">{task.notes}</p>}
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
