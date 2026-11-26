export type Task = {
  id: number;
  title: string;
  course: string;
  deadline: string;
  createdAt: string;
};

export type TaskInput = { title: string; course: string; deadline: string };

const BASE = import.meta.env.VITE_API_URL + "/tasks";

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  if (!res.ok) {
    const body = await res.json().catch(() => null);
    throw new Error(body?.message ?? body?.error ?? "Permintaan gagal (HTTP " + res.status + ")");
  }

  return res.status === 204 ? (undefined as T) : res.json();
}

function kirim(d: TaskInput) {
  return JSON.stringify({ ...d, deadline: new Date(d.deadline).toISOString() });
}

export const getTasks = () => request<Task[]>(BASE);
export const createTask = (d: TaskInput) => request<Task>(BASE, { method: "POST", body: kirim(d) });
export const updateTask = (id: number, d: TaskInput) =>
  request<Task>(BASE + "/" + id, { method: "PUT", body: kirim(d) });
export const deleteTask = (id: number) => request<void>(BASE + "/" + id, { method: "DELETE" });
