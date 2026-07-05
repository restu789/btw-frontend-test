import {
  useSortable,
} from "@dnd-kit/sortable";

import { CSS } from "@dnd-kit/utilities";
import { GripVertical } from "lucide-react";

import TaskItem from "../TaskItem";

import type { Task } from "../../types/task";

type Props = {
  task: Task;
};

export default function SortableTaskItem({
  task,
}: Props) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: task.id,
  });

  const style = {
    transform: CSS.Transform.toString(
      transform
    ),

    transition,

    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      className="sortable-task-row"
      ref={setNodeRef}
      style={style}
    >
      <button
        className="drag-handle"
        type="button"
        aria-label={`Reorder ${task.title}`}
        {...attributes}
        {...listeners}
      >
        <GripVertical size={18} />
      </button>

      <TaskItem task={task} />
    </div>
  );
}
