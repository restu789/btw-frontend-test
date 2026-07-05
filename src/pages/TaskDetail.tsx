import {
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useNavigate, useParams } from "react-router-dom";

import ConfirmDialog from "../components/ConfirmDialog";

import { formatToWIB } from "../lib/date";
import { useTaskStore } from "../store/taskStore";

export default function TaskDetail() {
  const { id } = useParams();

  const navigate = useNavigate();

  const [openDialog, setOpenDialog] = useState(false);
  const hasRequestedTask = useRef(false);

  const tasks = useTaskStore((state) => state.tasks);
  const fetchTasks = useTaskStore(
    (state) => state.fetchTasks
  );
  const isLoading = useTaskStore(
    (state) => state.isLoading
  );

  const removeTask = useTaskStore(
    (state) => state.removeTask
  );

  const task = useMemo(() => {
    return tasks.find(
      (item) => item.id === id
    );
  }, [tasks, id]);

  useEffect(() => {
    if (
      !task &&
      !isLoading &&
      !hasRequestedTask.current
    ) {
      hasRequestedTask.current = true;
      void fetchTasks();
    }
  }, [fetchTasks, isLoading, task]);

  async function handleDelete() {
    if (!task) {
      return;
    }

    await removeTask(task.id);

    navigate("/tasks");
  }

  if (isLoading && !task) {
    return (
      <main className="detail-page">
        <p>Loading task...</p>
      </main>
    );
  }

  if (!task) {
    return (
      <main className="detail-page">
        <h2>Task not found.</h2>

        <button
          onClick={() => navigate("/tasks")}
        >
          Back
        </button>
      </main>
    );
  }

  return (
    <>
      <main className="detail-page">
        <button
          className="back-button"
          onClick={() => navigate("/tasks")}
        >
          ← Back
        </button>

        <h1>{task.title}</h1>

        <p className="detail-status">
          {task.status}
        </p>

        <section className="detail-card">
          <h3>Description</h3>

          <p>{task.description}</p>
        </section>

        <section className="detail-card">
          <h3>Due Date</h3>

          <p>
            {formatToWIB(task.due_date)}
          </p>
        </section>

        <section className="detail-card">
          <h3>Created At</h3>

          <p>
            {formatToWIB(task.created_at)}
          </p>
        </section>

        <div className="detail-actions">
          <button
            className="primary-button"
            onClick={() =>
              navigate(`/tasks/${task.id}/edit`)
            }
          >
            Edit Task
          </button>

          <button
            className="danger-button"
            onClick={() =>
              setOpenDialog(true)
            }
          >
            Delete Task
          </button>
        </div>
      </main>

      <ConfirmDialog
        open={openDialog}
        title="Delete Task"
        description="Are you sure you want to delete this task?"
        onCancel={() =>
          setOpenDialog(false)
        }
        onConfirm={handleDelete}
      />
    </>
  );
}
