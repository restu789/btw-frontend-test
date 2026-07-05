import { create } from "zustand";

import {
  createTask,
  deleteTask,
  getTasks,
  updateTask,
  updateTaskOrder,
} from "../services/taskService";

import type {
  Task,
  TaskFormData,
} from "../types/task";

type TaskStore = {
  tasks: Task[];
  isLoading: boolean;
  error: string | null;

  fetchTasks: () => Promise<void>;
  addTask: (data: TaskFormData) => Promise<void>;
  editTask: (
    id: string,
    data: TaskFormData
  ) => Promise<void>;
  removeTask: (id: string) => Promise<void>;

  reorderTasks: (
    activeId: string,
    overId: string
  ) => Promise<void>;
};

export const useTaskStore = create<TaskStore>(
  (set) => ({
    tasks: [],
    isLoading: false,
    error: null,

    fetchTasks: async () => {
      set({
        isLoading: true,
        error: null,
      });

      try {
        const tasks = await getTasks();

        set({
          tasks,
          isLoading: false,
        });
      } catch {
        set({
          error: "Failed to load tasks.",
          isLoading: false,
        });
      }
    },

    addTask: async (data) => {
      try {
        const task: Task = {
          id: crypto.randomUUID(),
          ...data,
          created_at: new Date().toISOString(),
          order: Date.now(),
        };

        const newTask =
          await createTask(task);

        set((state) => ({
          tasks: [
            newTask,
            ...state.tasks,
          ],
        }));
      } catch (error) {
        console.error(error);
      }
    },

    editTask: async (id, data) => {
      try {
        const currentTask =
          useTaskStore
            .getState()
            .tasks.find(
              (task) => task.id === id
            );

        if (!currentTask) {
          return;
        }

        const updatedTask: Task = {
          ...currentTask,
          ...data,
        };

        const result =
          await updateTask(
            id,
            updatedTask
          );

        set((state) => ({
          tasks: state.tasks.map(
            (task) =>
              task.id === id
                ? result
                : task
          ),
        }));
      } catch (error) {
        console.error(error);
      }
    },

    removeTask: async (id) => {
      try {
        await deleteTask(id);

        set((state) => ({
          tasks: state.tasks.filter(
            (task) =>
              task.id !== id
          ),
        }));
      } catch (error) {
        console.error(error);
      }
    },

    reorderTasks: async (
      activeId,
      overId
    ) => {
      const state =
        useTaskStore.getState();

      const oldIndex =
        state.tasks.findIndex(
          (task) =>
            task.id === activeId
        );

      const newIndex =
        state.tasks.findIndex(
          (task) =>
            task.id === overId
        );

      if (
        oldIndex === -1 ||
        newIndex === -1
      ) {
        return;
      }

      const tasks = [...state.tasks];

      const [movedTask] =
        tasks.splice(oldIndex, 1);

      tasks.splice(
        newIndex,
        0,
        movedTask
      );

      const reorderedTasks =
        tasks.map(
          (task, index) => ({
            ...task,
            order: index,
          })
        );

      set({
        tasks: reorderedTasks,
      });

      try {
        await Promise.all(
          reorderedTasks.map(
            (task) =>
              updateTaskOrder(
                task.id,
                task.order
              )
          )
        );
      } catch (error) {
        console.error(error);
      }
    },
  })
);