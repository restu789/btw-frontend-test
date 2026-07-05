import { useEffect, useMemo } from "react";

import {
  CheckCircle2,
  Clock3,
  ListTodo,
  LoaderCircle,
} from "lucide-react";

import StatCard from "../components/StatCard";

import { useTaskStore } from "../store/taskStore";

export default function Dashboard() {
  const {
    tasks,
    fetchTasks,
  } = useTaskStore();

  useEffect(() => {
    if (tasks.length === 0) {
      fetchTasks();
    }
  }, [tasks.length, fetchTasks]);

  const stats = useMemo(() => {
    return {
      total: tasks.length,

      pending: tasks.filter(
        (task) => task.status === "Pending"
      ).length,

      inProgress: tasks.filter(
        (task) =>
          task.status === "In Progress"
      ).length,

      completed: tasks.filter(
        (task) =>
          task.status === "Completed"
      ).length,
    };
  }, [tasks]);

  return (
    <main className="dashboard">
      <div className="page-header">
        <div>
          <h1>Dashboard</h1>
        </div>
      </div>

      <section className="stats-grid">
        <StatCard
          icon={ListTodo}
          title="Total Task"
          value={stats.total}
        />

        <StatCard
          icon={Clock3}
          title="Pending"
          value={stats.pending}
        />

        <StatCard
          icon={LoaderCircle}
          title="In Progress"
          value={stats.inProgress}
        />

        <StatCard
          icon={CheckCircle2}
          title="Completed"
          value={stats.completed}
        />
      </section>
    </main>
  );
}