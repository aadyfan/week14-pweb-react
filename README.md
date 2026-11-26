# 📚 Task Manager — React + Tailwind + Express + Prisma + Neon

**Abhista Athallah Dyfan**  
Kelas B – Teknologi Informasi  
Institut Teknologi Sepuluh Nopember  
Semester 3

---

Aplikasi web untuk mencatat tugas kuliah (judul, mata kuliah, deadline).

- **Backend (Week 9/10):** Express.js, database PostgreSQL di **Neon**, diakses lewat **Prisma ORM**.
- **Frontend (Tugas Week 14):** **React + TypeScript + Vite**, ditata dengan **Tailwind CSS**, terhubung ke backend memakai **Fetch API**.

Alur data: **React → Express → Prisma → Neon**.

Halaman HTML/CSS/JS murni dari Week 10 tetap ada di folder `public/` dan dapat dibuka di `http://localhost:3000`.

## Daftar Isi

1. [Fitur](#fitur)
2. [Teknologi](#teknologi)
3. [Struktur Proyek](#struktur-proyek)
4. [Cara Menjalankan](#cara-menjalankan)
5. [Variabel Lingkungan](#variabel-lingkungan)
6. [Skenario Pengujian](#skenario-pengujian)
7. [Langkah Pengerjaan](#langkah-pengerjaan)
8. [Skema Database](#skema-database)
9. [Dokumentasi API](#dokumentasi-api)
10. [Catatan](#catatan)
11. [Dokumentasi Pengujian API (Week 9)](#dokumentasi-pengujian-api-week-9)
12. [Screenshot Aplikasi React (Week 14)](#screenshot-aplikasi-react-week-14)

## Fitur

- **Read** – menampilkan seluruh tugas dari API dalam bentuk kartu
- **Create** – menambah tugas baru lewat form React
- **Update** – mengubah tugas (form terisi otomatis dengan data yang dipilih)
- **Delete** – menghapus tugas dengan konfirmasi
- Daftar diperbarui otomatis setelah operasi berhasil, dan perubahan tetap tersimpan di Neon setelah halaman dimuat ulang
- Pesan error tampil saat permintaan ke API gagal
- Tampilan responsif: 1 kolom di ponsel, 2 kolom di layar menengah, 3 kolom di layar lebar
- Validasi input di sisi server (field wajib dan format tanggal)

## Teknologi

| Bagian         | Teknologi                                |
| -------------- | ---------------------------------------- |
| Backend        | Node.js, Express 4, CORS                 |
| Database       | PostgreSQL (Neon)                        |
| ORM            | Prisma 6                                 |
| Frontend       | React, TypeScript, Vite, Tailwind CSS v4 |
| Koneksi        | Fetch API                                |
| Halaman Week 9 | HTML, CSS, JavaScript (fetch API)        |

## Struktur Proyek

```
.
├── server.js                       # Server Express + endpoint REST API
├── package.json
├── .env.example                    # Contoh variabel lingkungan backend
├── data.json                       # Data lama (tidak dipakai lagi)
├── prisma/
│   ├── schema.prisma               # Definisi model Task
│   └── migrations/                 # Riwayat migrasi database
├── public/                         # Halaman HTML murni (Week 9)
├── frontend/                       # Aplikasi React + Tailwind (Week 14)
│   ├── .env.example                # Contoh VITE_API_URL
│   ├── index.html
│   ├── vite.config.ts
│   └── src/
│       ├── api.ts                  # Fungsi Fetch: GET, POST, PUT, DELETE
│       ├── App.tsx                 # Daftar, form tambah/ubah, tombol hapus
│       ├── main.tsx
│       └── index.css               # Impor Tailwind
├── screenshots/                    # Screenshot aplikasi React (Week 14)
└── Dokumentasi(GET, POST, PUT, DELETE)/   # Screenshot pengujian API (Week 9)
```

## Cara Menjalankan

Backend dan frontend berjalan di dua terminal terpisah. **Jalankan backend lebih dulu.**

### 1. Prasyarat

- Node.js (disarankan versi 18 ke atas)
- Database PostgreSQL, misalnya akun gratis di [Neon](https://neon.tech)
- Git

### 2. Ambil kode

```bash
git clone <url-repositori-ini>
cd <nama-folder-repositori>
```

### 3. Backend (Express + Prisma) — Terminal 1

Dari folder utama proyek:

```bash
npm install
cp .env.example .env     # lalu isi DATABASE_URL dan DIRECT_URL dengan data dari Neon
npx prisma generate
npx prisma migrate deploy
npm start                # http://localhost:3000
```

Terminal akan menampilkan `Server jalan di http://localhost:3000`. Untuk mengecek API, buka `http://localhost:3000/api/tasks`; respons berupa array JSON (boleh kosong).

Untuk pengembangan lokal, bisa juga memakai `npx prisma migrate dev`.

### 4. Frontend (React + Tailwind) — Terminal 2

```bash
cd frontend
npm install
cp .env.example .env     # isinya VITE_API_URL=http://localhost:3000/api
npm run dev              # http://localhost:5173
```

Buka **http://localhost:5173** di browser.

Beberapa catatan:

- Backend mengizinkan origin `http://localhost:5173` lewat middleware CORS, sehingga frontend dapat membaca respons API.
- Setelah mengubah `frontend/.env`, hentikan `npm run dev` (Ctrl + C) lalu jalankan ulang.
- Jika pesan error merah muncul di halaman, periksa bahwa backend sedang berjalan dan portnya sama dengan `VITE_API_URL`.

### 5. Build frontend (opsional)

```bash
cd frontend
npm run build
```

## Variabel Lingkungan

Kredensial asli disimpan di file `.env` lokal yang **tidak** ikut di-commit. Repositori hanya menyertakan `.env.example` berisi nilai contoh.

**Backend** (`.env` di folder utama):

| Variabel       | Keterangan                                                             |
| -------------- | ---------------------------------------------------------------------- |
| `DATABASE_URL` | Connection string Neon untuk query aplikasi (biasanya alamat *pooled*) |
| `DIRECT_URL`   | Connection string Neon langsung, dipakai Prisma saat migrasi           |
| `PORT`         | Opsional, bawaan 3000                                                  |

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST/DBNAME?sslmode=require"
DIRECT_URL="postgresql://USER:PASSWORD@HOST/DBNAME?sslmode=require"
PORT=3000
```

**Frontend** (`frontend/.env`):

| Variabel       | Keterangan                                    |
| -------------- | --------------------------------------------- |
| `VITE_API_URL` | Alamat dasar API, tanpa garis miring di akhir |

```env
VITE_API_URL=http://localhost:3000/api
```

## Skenario Pengujian

Pengujian dilakukan dengan satu data contoh ("tugas 1"). Bukti tiap langkah ada di bagian [Screenshot Aplikasi React (Week 14)](#screenshot-aplikasi-react-week-14).

1. Membuka halaman utama saat belum ada data.
2. Menambah satu tugas dari form React.
3. Mengubah tanggal deadline tugas tersebut dari tanggal 26 menjadi tanggal 28.
4. Memuat ulang halaman untuk memastikan perubahan tetap tersimpan di Neon.
5. Mematikan backend (Ctrl + C) untuk memeriksa pesan error di frontend.
6. Menghapus tugas contoh.
7. Memuat ulang halaman untuk memastikan data tetap hilang.

## Langkah Pengerjaan

### Backend (Week 9)

#### 1. Membuat proyek dan memasang dependensi

```bash
mkdir tugas-crud
cd tugas-crud
npm init -y
npm install express dotenv @prisma/client
npm install -D prisma
```

#### 2. Menyiapkan database di Neon

Buat project baru di [Neon](https://neon.tech), lalu salin *connection string*-nya. Simpan di file `.env` sebagai `DATABASE_URL` (alamat *pooled*) dan `DIRECT_URL` (alamat langsung). Pastikan `.env` masuk ke `.gitignore`.

#### 3. Menginisialisasi Prisma

```bash
npx prisma init
```

Perintah ini membuat folder `prisma/` beserta file `schema.prisma`.

#### 4. Membuat model dan migrasi

Isi `prisma/schema.prisma` dengan model `Task` (lihat bagian [Skema Database](#skema-database)), lalu jalankan migrasi:

```bash
npx prisma migrate dev --name init
```

Prisma membuat tabel `tasks` di Neon sekaligus men-generate Prisma Client.

#### 5. Membuat server dan endpoint API

Buat `server.js`, lalu tambahkan secara berurutan:

1. Konfigurasi Express, `express.json()`, dan penyajian folder `public` sebagai file statis.
2. Fungsi `parseBody` untuk validasi input (field wajib dan format tanggal).
3. Endpoint **GET** `/api/tasks` untuk menampilkan seluruh data.
4. Endpoint **POST** `/api/tasks` untuk menambah data.
5. Endpoint **PUT** `/api/tasks/:id` untuk mengubah data.
6. Endpoint **DELETE** `/api/tasks/:id` untuk menghapus data.

#### 6. Membuat tampilan HTML murni

Di folder `public/`, buat `index.html`, `style.css`, dan `app.js` (form tambah/edit, tabel daftar tugas, dan pemanggilan API dengan `fetch`).

#### 7. Menjalankan dan menguji

```bash
npm start
```

Buka `http://localhost:3000`, uji keempat operasi, dan simpan screenshot hasilnya ke folder `Dokumentasi(GET, POST, PUT, DELETE)/`.

### Frontend React + Tailwind (Week 14)

#### 1. Mengaktifkan CORS di backend

```bash
npm install cors
```

Di `server.js`, impor `cors` lalu pasang sebelum `express.json()` dan sebelum route:

```js
const cors = require('cors');
app.use(cors({ origin: 'http://localhost:5173' }));
```

Tanpa langkah ini, browser memblokir frontend membaca respons API karena origin berbeda (port 5173 dan 3000).

#### 2. Membuat proyek React dan memasang Tailwind

```bash
npm create vite@latest frontend -- --template react-ts
cd frontend
npm install
npm install tailwindcss@4 @tailwindcss/vite@4
```

Tambahkan `tailwindcss()` ke array `plugins` di `vite.config.ts`, lalu isi `src/index.css` dengan `@import "tailwindcss";`.

#### 3. Menyimpan alamat API di `.env`

```env
VITE_API_URL=http://localhost:3000/api
```

#### 4. Menulis kode frontend

- `src/api.ts` berisi fungsi `getTasks`, `createTask`, `updateTask`, dan `deleteTask` yang memakai Fetch API. Jika respons tidak OK, fungsi melempar error berisi pesan dari API. Tanggal dari input `type="date"` diubah ke format ISO sebelum dikirim.
- `src/App.tsx` memuat daftar saat halaman dibuka (`useEffect`), menampilkan form tambah/ubah, menampilkan kartu tugas, dan menghubungkan tombol Ubah serta Hapus ke fungsi API. Setelah operasi berhasil, daftar dimuat ulang. Jika gagal, pesan error ditampilkan.
- Tata letak, form, dan tombol memakai utility class Tailwind (`grid`, `md:grid-cols-2`, `lg:grid-cols-3`, `rounded-2xl`, `hover:bg-emerald-900`, dan seterusnya) agar tampilan terbaca di ponsel maupun desktop.

#### 5. Pengujian

Ikuti [Skenario Pengujian](#skenario-pengujian), lalu simpan screenshot ke folder `screenshots/`.

## Skema Database

Model `Task` (tabel `tasks`):

| Kolom       | Tipe      | Keterangan                   |
| ----------- | --------- | ---------------------------- |
| `id`        | Integer   | Primary key, auto increment  |
| `title`     | String    | Judul tugas                  |
| `course`    | String    | Nama mata kuliah             |
| `deadline`  | Date      | Tanggal batas pengumpulan    |
| `createdAt` | Timestamp | Waktu data dibuat (otomatis) |

## Dokumentasi API

Base URL: `http://localhost:3000`

| Method   | Endpoint         | Fungsi                   |
| -------- | ---------------- | ------------------------ |
| `GET`    | `/api/tasks`     | Menampilkan seluruh data |
| `POST`   | `/api/tasks`     | Menambah data baru       |
| `PUT`    | `/api/tasks/:id` | Mengubah data            |
| `DELETE` | `/api/tasks/:id` | Menghapus data           |

### Format body (POST dan PUT)

```json
{
  "title": "Tugas CRUD Express",
  "course": "Pemrograman Web",
  "deadline": "2026-11-05"
}
```

Seluruh field wajib diisi. Format `deadline` adalah `YYYY-MM-DD`.

### GET `/api/tasks`

Respons `200 OK`:

```json
[
  {
    "id": 1,
    "title": "Tugas CRUD Express",
    "course": "Pemrograman Web",
    "deadline": "2026-11-05"
  }
]
```

### POST `/api/tasks`

Respons `201 Created`:

```json
{
  "id": 2,
  "title": "Tugas CRUD Express",
  "course": "Pemrograman Web",
  "deadline": "2026-11-05"
}
```

### PUT `/api/tasks/:id`

Respons `200 OK` berisi data yang sudah diperbarui (format sama seperti POST).

### DELETE `/api/tasks/:id`

Respons `200 OK`:

```json
{ "message": "Data berhasil dihapus" }
```

### Kode status error

| Status | Penyebab                                                 |
| ------ | -------------------------------------------------------- |
| `400`  | Field kosong, format tanggal salah, atau ID bukan angka  |
| `404`  | Data dengan ID tersebut tidak ditemukan (PUT dan DELETE) |
| `500`  | Kesalahan di server atau database                        |

## Catatan

- File `.env` (backend dan frontend) tidak di-commit karena berisi kredensial dan konfigurasi lokal. Repositori hanya menyertakan `.env.example` dengan nilai contoh.
- `data.json` merupakan sisa versi awal yang menyimpan data di file; versi sekarang menyimpan data di PostgreSQL (Neon).
- Setelah mengubah `.env` frontend, jalankan ulang `npm run dev` agar nilainya terbaca.
- Backend memakai CORS dengan origin `http://localhost:5173`. Jika frontend dijalankan di port lain, ubah nilai origin di `server.js`.

## Dokumentasi Pengujian API (Week 9)

Screenshot pengujian GET, POST, PUT, dan DELETE tersimpan di folder `Dokumentasi(GET, POST, PUT, DELETE)/`.

![Dokumentasi 1](Dokumentasi%28GET,%20POST,%20PUT,%20DELETE%29/Screenshot%202026-11-04%20at%2000.17.14.png)
![Dokumentasi 2](Dokumentasi%28GET,%20POST,%20PUT,%20DELETE%29/Screenshot%202026-11-04%20at%2000.17.46.png)
![Dokumentasi 3](Dokumentasi%28GET,%20POST,%20PUT,%20DELETE%29/Screenshot%202026-11-04%20at%2000.18.17.png)
![Dokumentasi 4](Dokumentasi%28GET,%20POST,%20PUT,%20DELETE%29/Screenshot%202026-11-04%20at%2000.36.48.png)
![Dokumentasi 5](Dokumentasi%28GET,%20POST,%20PUT,%20DELETE%29/Screenshot%202026-11-04%20at%2000.39.08.png)
![Dokumentasi 6](Dokumentasi%28GET,%20POST,%20PUT,%20DELETE%29/Screenshot%202026-11-04%20at%2000.41.57.png)
![Dokumentasi 7](Dokumentasi%28GET,%20POST,%20PUT,%20DELETE%29/Screenshot%202026-11-04%20at%2000.42.26.png)
![Dokumentasi 8](Dokumentasi%28GET,%20POST,%20PUT,%20DELETE%29/Screenshot%202026-11-04%20at%2000.42.45.png)
![Dokumentasi 9](Dokumentasi%28GET,%20POST,%20PUT,%20DELETE%29/Screenshot%202026-11-04%20at%2000.43.10.png)
![Dokumentasi 10](Dokumentasi%28GET,%20POST,%20PUT,%20DELETE%29/Screenshot%202026-11-04%20at%2000.43.17.png)

## Screenshot Aplikasi React (Week 14)

Screenshot berikut diambil dari aplikasi React di `http://localhost:5173` dan tersimpan di folder `screenshots/`. Urutannya mengikuti [Skenario Pengujian](#skenario-pengujian).

### 1. Halaman utama (belum ada data)

Tampilan awal aplikasi saat daftar tugas masih kosong.

![Halaman utama saat belum ada data](screenshots/home.png)

### 2. Tambah tugas 1

Form diisi dengan data "tugas 1" sebelum tombol Tambah ditekan.

![Form tambah tugas 1](screenshots/addtugas1.png)

### 3. Tambah tugas 1 berhasil

Tugas 1 berhasil ditambahkan dan muncul di daftar.

![Tugas 1 berhasil ditambahkan](screenshots/addtugas1%28success%29.png)

### 4. Edit tanggal deadline tugas 1

Form dalam mode ubah: deadline tugas 1 diubah dari tanggal 26 menjadi tanggal 28.

![Form edit deadline tugas 1](screenshots/editdeadlinetugas1.png)

### 5. Edit tanggal deadline tugas 1 berhasil

Perubahan deadline berhasil disimpan dan tampil di daftar.

![Edit deadline tugas 1 berhasil](screenshots/editdeadlinetugas1%28success%29.png)

### 6. Backend mati (pesan error)

Backend dimatikan dengan Ctrl + C. Frontend menampilkan pesan error karena permintaan ke API gagal.

![Pesan error saat backend mati](screenshots/backenddown.png)

### 7. Hapus tugas 1

Tugas 1 dihapus lewat tombol Hapus.

![Hapus tugas 1](screenshots/deletetugas1.png)

### 8. Hapus tugas 1 berhasil

Tugas 1 berhasil dihapus dan sudah tidak ada di daftar.

![Tugas 1 berhasil dihapus](screenshots/deletetugas1%28success%29.png)