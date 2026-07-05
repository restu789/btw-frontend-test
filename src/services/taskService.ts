import api from "../lib/api";
import type { Task } from "../types/task";

// mengambil seluruh task
export async function getTasks() {
  const response =
    await api.get<Task[]>("/tasks");

  return response.data.sort(
    (a, b) => a.order - b.order
  );
}

// menambah task baru
export async function createTask(data: Task) {
  const response = await api.post<Task>("/tasks", data);
  return response.data;
}

// mengubah task
export async function updateTask(
    id:string,
    data:Task
) {
  const response = await api.put<Task>(
    `/tasks/${id}`,
    data
  );
  return response.data;
}

// menghapus task
export async function deleteTask(id: string) {
  await api.delete(`/tasks/${id}`);
}

// mengubah urutan task
export async function updateTaskOrder(
  id: string,
  order: number
) {
  await api.patch(`/tasks/${id}`, {
    order,
  });
}