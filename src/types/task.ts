export type TaskStatus = "Pending" | "In Progress" | "Completed";

export interface Task {
  id: string;
  title: string;
  description: string;
  due_date: string;
  status: TaskStatus;
  created_at: string;
  order: number;
}

export interface TaskFormData {
  title: string;
  description: string;
  due_date: string;
  status: TaskStatus;
}