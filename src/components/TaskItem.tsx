import { useNavigate } from "react-router-dom";
import { formatToWIB } from "../lib/date";
import type { Task } from "../types/task";

type TaskItemProps = {
  task: Task;
};

export default function TaskItem({
  task,
}: TaskItemProps) {
  const navigate = useNavigate();

  return (
    <article
      className="task-item"
      onClick={() => navigate(`/tasks/${task.id}`)}
    >
      <div>
        <h3>{task.title}</h3>

        <span
          className={`status-badge ${task.status
            .toLowerCase()
            .replace(" ", "-")}`}
        >
          {task.status}
        </span>
      </div>

      <small>
        {formatToWIB(task.due_date)}
      </small>
    </article>
  );
}