import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  Controller,
  useForm,
} from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import RichTextEditor from "../components/RichTextEditor";
import { useTaskStore } from "../store/taskStore";
import type { TaskFormData } from "../types/task";

const taskSchema = z.object({
  title: z
    .string()
    .min(3, "Title minimal 3 karakter"),

  description: z
    .string()
    .min(10, "Description minimal 10 karakter"),

  due_date: z
    .string()
    .min(1, "Due date wajib diisi"),

  status: z.enum([
    "Pending",
    "In Progress",
    "Completed",
  ]),
});

export default function TaskForm() {
  const navigate = useNavigate();

  const { id } = useParams();

  const isEdit = Boolean(id);

  const tasks = useTaskStore(
    (state) => state.tasks
  );

  const addTask = useTaskStore(
    (state) => state.addTask
  );

  const editTask = useTaskStore(
    (state) => state.editTask
  );

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<TaskFormData>({
    resolver: zodResolver(taskSchema),

    defaultValues: {
      title: "",
      description: "",
      due_date: "",
      status: "Pending",
    },
  });

  useEffect(() => {
    if (!isEdit) {
      return;
    }

    const task = tasks.find(
      (item) => item.id === id
    );

    if (!task) {
      return;
    }

    reset({
      title: task.title,
      description: task.description,
      due_date: task.due_date.slice(0, 16),
      status: task.status,
    });
  }, [id, isEdit, tasks, reset]);

  async function handleSave(
    data: TaskFormData
  ) {
    if (isEdit && id) {
      await editTask(id, data);
    } else {
      await addTask(data);
    }

    navigate("/tasks");
  }

  return (
    <main className="task-form-page">
      <div className="page-header">
        <div>
          <p className="page-label">
            Task Management
          </p>

          <h1>
            {isEdit
              ? "Edit Task"
              : "Create Task"}
          </h1>
        </div>
      </div>

      <form
        className="task-form"
        onSubmit={handleSubmit(handleSave)}
      >
        <label>
          <span>Title</span>

          <input
            {...register("title")}
            placeholder="Task title"
          />

          {errors.title && (
            <small className="form-error">
              {errors.title.message}
            </small>
          )}
        </label>

        <label>
          <span>Description</span>

          <Controller
            name="description"
            control={control}
            render={({ field }) => (
              <RichTextEditor
                value={field.value}
                onChange={field.onChange}
              />
            )}
          />

          {errors.description && (
            <small className="form-error">
              {errors.description.message}
            </small>
          )}
        </label>

        <label>
          <span>Due Date</span>

          <input
            type="datetime-local"
            {...register("due_date")}
          />

          {errors.due_date && (
            <small className="form-error">
              {errors.due_date.message}
            </small>
          )}
        </label>

        <label>
          <span>Status</span>

          <select
            {...register("status")}
          >
            <option value="Pending">
              Pending
            </option>

            <option value="In Progress">
              In Progress
            </option>

            <option value="Completed">
              Completed
            </option>
          </select>
        </label>

        <button
          type="submit"
          className="primary-button"
        >
          {isEdit
            ? "Update Task"
            : "Save Task"}
        </button>
      </form>
    </main>
  );
}