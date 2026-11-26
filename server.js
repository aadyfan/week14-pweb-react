require('dotenv/config'); // baca .env
const express = require('express');
const cors = require('cors');
const path = require('path');
const { PrismaClient } = require('@prisma/client'); // library Prisma

const prisma = new PrismaClient(); // objek buat query ke DB
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// ubah data dari DB jadi bentuk yang dikirim ke front-end
const toDto = (t) => ({
  id: t.id,
  title: t.title,
  course: t.course,
  deadline: t.deadline.toISOString().slice(0, 10), // Date -> string "YYYY-MM-DD" biar app.js tidak perlu diubah
});

// validasi input untuk POST dan PUT
function parseBody(body) {
  const { title, course, deadline } = body || {}; // ambil 3 field dari body, aman kalau body kosong
  if (!title || !course || !deadline)
    return { error: 'title, course, dan deadline wajib diisi' }; // salah satu kosong -> error
  const date = new Date(deadline); // ubah string jadi objek Date
  if (Number.isNaN(date.getTime()))
    return { error: 'Format deadline tidak valid (gunakan YYYY-MM-DD)' }; // tanggal ngawur -> error
  return { data: { title: String(title).trim(), course: String(course).trim(), deadline: date } }; // data bersih siap masuk DB
}

// GET: tampilkan seluruh data
app.get('/api/tasks', async (req, res) => { // async karena query Prisma butuh await
  try { // tangkap error kalau DB bermasalah
    const tasks = await prisma.task.findMany({ orderBy: { id: 'asc' } }); // ambil semua baris, urut dari id terkecil
    res.json(tasks.map(toDto)); // tiap baris lewat toDto dulu
  } catch (err) {
    console.error(err); // tampilkan error di terminal
    res.status(500).json({ message: 'Gagal mengambil data' }); // 500 = error di server
  }
});

// POST: tambah data
app.post('/api/tasks', async (req, res) => {
  const { data, error } = parseBody(req.body); // validasi input dulu
  if (error) return res.status(400).json({ message: error }); // 400 = input dari client salah
  try {
    const task = await prisma.task.create({ data }); // insert satu baris baru ke tabel tasks
    res.status(201).json(toDto(task)); // 201 = berhasil dibuat
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Gagal menambah data' });
  }
});

// PUT: ubah data
app.put('/api/tasks/:id', async (req, res) => {
  const id = Number(req.params.id); // id dari URL itu string, ubah jadi angka
  if (!Number.isInteger(id)) return res.status(400).json({ message: 'ID tidak valid' }); // cegah /api/tasks/abc
  const { data, error } = parseBody(req.body);
  if (error) return res.status(400).json({ message: error });
  try {
    const task = await prisma.task.update({ where: { id }, data }); // update baris yang id-nya cocok
    res.json(toDto(task));
  } catch (err) {
    if (err.code === 'P2025') return res.status(404).json({ message: 'Data tidak ditemukan' }); // P2025 = record tidak ada
    console.error(err);
    res.status(500).json({ message: 'Gagal mengubah data' });
  }
});


// DELETE: hapus data
app.delete('/api/tasks/:id', async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) return res.status(400).json({ message: 'ID tidak valid' });
  try {
    await prisma.task.delete({ where: { id } }); // hapus baris yang id-nya cocok
    res.json({ message: 'Data berhasil dihapus' });
  } catch (err) {
    if (err.code === 'P2025') return res.status(404).json({ message: 'Data tidak ditemukan' }); // id tidak ada di DB
    console.error(err);
    res.status(500).json({ message: 'Gagal menghapus data' });
  }
});

app.listen(PORT, () => console.log(`Server jalan di http://localhost:${PORT}`));

// menutup koneksi ke server pas ctrl + c
process.on('SIGINT', async () => {
  await prisma.$disconnect(); // putus koneksi ke Neon dengan rapi
  process.exit(0); // matikan proses
});