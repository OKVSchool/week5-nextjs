"use client";

import { useState, useEffect } from "react";
import type { Task } from "@/lib/types";

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/tasks")
      .then((res) => {
        if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
        return res.json();
      })
      .then((data: Task[]) => setTasks(data))
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="status-message">Loading tasks…</p>;
  if (error) return <p className="status-message status-error">Error: {error}</p>;

  return (
    <>
      <header className="site-header">
        <span className="logo">taskList</span>
        <span className="tagline">Organize the tasks ahead</span>
      </header>

      <section className="hero">
        <h1>Your week, under control.</h1>
        <p className="hero-sub">
          taskList keeps every task — home, work, school, and everything in
          between — visible, prioritized, and off your mind.
        </p>
        <button className="btn-primary">Get started</button>
      </section>

      <section className="briefings">
        <h2 className="section-title">Briefings</h2>
        <div className="task-grid">
          {tasks.map((t) => (
            <div key={t.id} className="task-card">
              <h3 className="task-name">{t.task}</h3>

              <div className="task-selects">
                <select className="pill area-select" defaultValue={t.area} aria-label="Area">
                  <option value="home">Home</option>
                  <option value="work">Work</option>
                  <option value="school">School</option>
                  <option value="other">Other</option>
                </select>

                <select
                  className={`pill status-select status-${t.status}`}
                  defaultValue={t.status}
                  aria-label="Status"
                >
                  <option value="not-started">Not Started</option>
                  <option value="in-progress">In Progress</option>
                  <option value="on-hold">On Hold</option>
                  <option value="complete">Complete</option>
                </select>
              </div>

              <div className="task-meta">
                <span className={`priority-pill priority-${t.priority}`}>P{t.priority}</span>
                <span className="task-due">Due: {t.due}</span>
              </div>

              {t.notes && <p className="task-notes">{t.notes}</p>}
            </div>
          ))}
        </div>
      </section>

      <footer className="site-footer">
        <p>&copy; 2026 taskList. All rights reserved.</p>
      </footer>
    </>
  );
}
