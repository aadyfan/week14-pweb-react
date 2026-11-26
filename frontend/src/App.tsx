import { useEffect, useState } from "react";
import { createTask, deleteTask, getTasks, updateTask } from "./api";
import type { Task, TaskInput } from "./api";

const kosong: TaskInput = { title: "", course: "", deadline: "" };

function tanggal(iso: string) {
  return new Date(iso).toLocaleDateString("id-ID", {
    day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
  });
}

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [form, setForm] = useState<TaskInput>(kosong);
  const [editId, setEditId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function muat() {
    try {
      setTasks(await getTasks());
      setError("");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Gagal memuat data");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void muat();
  }, []);

  async function simpan(e: React.SyntheticEvent) {
    e.preventDefault();
    try {
      if (editId === null) await createTask(form);
      else await updateTask(editId, form);
      setForm(kosong);
      setEditId(null);
      await muat();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Gagal menyimpan data");
    }
  }

  async function hapus(id: number) {
    if (!confirm("Hapus tugas ini?")) return;
    try {
      await deleteTask(id);
      await muat();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Gagal menghapus data");
    }
  }

  function mulaiEdit(t: Task) {
    setEditId(t.id);
    setForm({ title: t.title, course: t.course, deadline: t.deadline.slice(0, 10) });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function batal() {
    setEditId(null);
    setForm(kosong);
  }

  const input =
    "w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-200";

  return (
    <div className="min-h-screen">
      <header className="border-b border-stone-200 bg-white">
        <div className="mx-auto max-w-5xl px-4 py-4">
          <strong className="text-lg text-emerald-950">Task Manager</strong>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-8">
        <h1 className="text-3xl font-bold tracking-tight">Daftar Tugas Kuliah</h1>

        {error && (
          <p role="alert" className="mt-4 rounded-lg bg-red-100 px-4 py-3 text-sm text-red-800">
            {error}
          </p>
        )}

        <form
          onSubmit={simpan}
          className="mt-6 grid gap-3 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm sm:grid-cols-2"
        >
          <h2 className="font-semibold sm:col-span-2">
            {editId === null ? "Tambah tugas" : "Ubah tugas #" + editId}
          </h2>
          <input className={input + " sm:col-span-2"} placeholder="Judul tugas" required
            value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <input className={input} placeholder="Mata kuliah" required
            value={form.course} onChange={(e) => setForm({ ...form, course: e.target.value })} />
          <input className={input} type="date" required
            value={form.deadline} onChange={(e) => setForm({ ...form, deadline: e.target.value })} />
          <div className="flex flex-wrap gap-2 sm:col-span-2">
            <button type="submit"
              className="rounded-lg bg-emerald-800 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-900">
              {editId === null ? "Tambah" : "Simpan perubahan"}
            </button>
            {editId !== null && (
              <button type="button" onClick={batal}
                className="rounded-lg border border-stone-300 bg-white px-4 py-2 text-sm font-semibold hover:bg-stone-100">
                Batal
              </button>
            )}
          </div>
        </form>

        {loading && <p className="mt-6">Memuat…</p>}
        {!loading && tasks.length === 0 && !error && (
          <p className="mt-6 text-stone-600">Belum ada tugas.</p>
        )}

        <ul className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {tasks.map((t) => (
            <li key={t.id}
              className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
              <div>
                <p className="text-sm font-semibold text-emerald-800">{t.course}</p>
                <h3 className="mt-1 text-lg font-bold">{t.title}</h3>
                <p className="mt-1 text-sm text-stone-600">Deadline: {tanggal(t.deadline)}</p>
              </div>
              <div className="mt-4 flex gap-2">
                <button onClick={() => mulaiEdit(t)}
                  className="rounded-lg border border-stone-300 px-3 py-1.5 text-sm font-semibold hover:bg-stone-100">
                  Ubah
                </button>
                <button onClick={() => void hapus(t.id)}
                  className="rounded-lg bg-red-700 px-3 py-1.5 text-sm font-semibold text-white hover:bg-red-800">
                  Hapus
                </button>
              </div>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
