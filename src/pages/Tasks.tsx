import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  DndContext,
  closestCenter,
  type DragEndEvent,
} from "@dnd-kit/core";

import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";

import SortableTaskItem from "../components/dnd/SortableTaskItem";

import { useTaskStore } from "../store/taskStore";

export default function Tasks() {
  const navigate = useNavigate();

  const [keyword, setKeyword] = useState("");

  const {
    tasks,
    fetchTasks,
    isLoading,
    reorderTasks,
  } = useTaskStore();

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  function handleDragEnd(
    event: DragEndEvent
  ) {
    const { active, over } = event;

    if (!over) {
      return;
    }

    if (active.id === over.id) {
      return;
    }

    reorderTasks(
      String(active.id),
      String(over.id)
    );
  }

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) =>
      task.title
        .toLowerCase()
        .includes(keyword.toLowerCase())
    );
  }, [tasks, keyword]);

  if (isLoading) {
    return <p>Loading...</p>;
  }

  return (
    <main className="tasks-page">
      <div className="page-header">
        <div>
          <h1>Tasks</h1>
        </div>

        <button
          className="primary-button"
          onClick={() => navigate("/tasks/new")}
        >
          + New Task
        </button>
      </div>

      <input
        className="search-input"
        placeholder="Search task..."
        value={keyword}
        onChange={(event) =>
          setKeyword(event.target.value)
        }
      />

      {filteredTasks.length === 0 ? (
        <p>No task found.</p>
      ) : (
        <DndContext
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext
            items={filteredTasks.map(
              (task) => task.id
            )}
            strategy={
              verticalListSortingStrategy
            }
          >
            {filteredTasks.map((task) => (
              <SortableTaskItem
                key={task.id}
                task={task}
              />
            ))}
          </SortableContext>
        </DndContext>
      )}
    </main>
  );
}