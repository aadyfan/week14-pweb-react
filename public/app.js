const API = '/api/tasks';
const form = document.getElementById('task-form');
const body = document.getElementById('task-body');
const empty = document.getElementById('empty');
const idInput = document.getElementById('task-id');
const titleInput = document.getElementById('title');
const courseInput = document.getElementById('course');
const deadlineInput = document.getElementById('deadline');
const formTitle = document.getElementById('form-title');
const submitBtn = document.getElementById('submit-btn');
const cancelBtn = document.getElementById('cancel-btn');

let tasks = [];

// GET: tampilkan seluruh data
async function loadTasks() {
  const res = await fetch(API);
  tasks = await res.json();
  render();
}

function render() {
  body.innerHTML = '';
  empty.hidden = tasks.length > 0;
  tasks.forEach((t, i) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${i + 1}</td>
      <td>${escapeHtml(t.title)}</td>
      <td>${escapeHtml(t.course)}</td>
      <td>${t.deadline}</td>
      <td class="aksi">
        <button class="btn edit" data-id="${t.id}">Edit</button>
        <button class="btn delete" data-id="${t.id}">Hapus</button>
      </td>`;
    body.appendChild(tr);
  });
}

function escapeHtml(str) {
  const d = document.createElement('div');
  d.textContent = str;
  return d.innerHTML;
}

// POST (tambah) atau PUT (edit) via form
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const payload = {
    title: titleInput.value.trim(),
    course: courseInput.value.trim(),
    deadline: deadlineInput.value,
  };
  const editing = idInput.value !== '';
  const res = await fetch(editing ? `${API}/${idInput.value}` : API, {
    method: editing ? 'PUT' : 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const err = await res.json();
    return alert(err.message || 'Terjadi kesalahan');
  }
  resetForm();
  loadTasks();
});

// Klik tombol Edit / Hapus
body.addEventListener('click', async (e) => {
  const id = e.target.dataset.id;
  if (!id) return;

  if (e.target.classList.contains('edit')) {
    const t = tasks.find((x) => x.id === Number(id));
    idInput.value = t.id;
    titleInput.value = t.title;
    courseInput.value = t.course;
    deadlineInput.value = t.deadline;
    formTitle.textContent = 'Edit Tugas';
    submitBtn.textContent = 'Simpan Perubahan';
    cancelBtn.hidden = false;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // DELETE: hapus data lewat tombol Hapus
  if (e.target.classList.contains('delete')) {
    if (!confirm('Yakin mau hapus tugas ini?')) return;
    await fetch(`${API}/${id}`, { method: 'DELETE' });
    loadTasks();
  }
});

cancelBtn.addEventListener('click', resetForm);

function resetForm() {
  form.reset();
  idInput.value = '';
  formTitle.textContent = 'Tambah Tugas';
  submitBtn.textContent = 'Tambah';
  cancelBtn.hidden = true;
}

loadTasks();
