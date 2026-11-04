# 📚 Daftar Tugas Kuliah (CRUD Express + Prisma)

**Abhista Athallah Dyfan**  
Kelas B – Teknologi Informasi  
Institut Teknologi Sepuluh Nopember  
Semester 3

---

Aplikasi web sederhana untuk mencatat tugas kuliah. Backend dibuat dengan **Express.js**, database **PostgreSQL (Neon)** diakses lewat **Prisma ORM**, dan frontend memakai **HTML, CSS, dan JavaScript** murni.

Tugas Week 9 – Pemrograman Web.

## Fitur

- **Create** – menambah tugas baru (judul, mata kuliah, deadline)
- **Read** – menampilkan seluruh tugas dalam tabel
- **Update** – mengubah tugas yang sudah ada
- **Delete** – menghapus tugas (dengan konfirmasi)
- Validasi input di sisi server (field wajib dan format tanggal)

## Teknologi

| Bagian   | Teknologi                        |
| -------- | -------------------------------- |
| Backend  | Node.js, Express 4               |
| Database | PostgreSQL (Neon)                |
| ORM      | Prisma 6                         |
| Frontend | HTML, CSS, JavaScript (fetch API)|

## Struktur Proyek

```
.
├── server.js                 # Server Express + endpoint REST API
├── package.json
├── data.json                 # Data lama (tidak dipakai lagi, sudah diganti database)
├── .env                      # Konfigurasi database (tidak ikut di-commit)
├── prisma/
│   ├── schema.prisma         # Definisi model Task
│   └── migrations/           # Riwayat migrasi database
├── public/
│   ├── index.html            # Tampilan halaman
│   ├── style.css             # Styling
│   └── app.js                # Logika front-end (memanggil API)
└── Dokumentasi(GET, POST, PUT, DELETE)/   # Screenshot pengujian
```

## Langkah Pengerjaan

### 1. Membuat proyek dan memasang dependensi

```bash
mkdir tugas-crud
cd tugas-crud
npm init -y
npm install express dotenv @prisma/client
npm install -D prisma
```

### 2. Menyiapkan database di Neon

Buat project baru di [Neon](https://neon.tech), lalu salin *connection string*-nya. Simpan di file `.env` sebagai `DATABASE_URL` (alamat *pooled*) dan `DIRECT_URL` (alamat langsung). Pastikan `.env` masuk ke `.gitignore`.

### 3. Menginisialisasi Prisma

```bash
npx prisma init
```

Perintah ini membuat folder `prisma/` beserta file `schema.prisma`.

### 4. Membuat model dan migrasi

Isi `prisma/schema.prisma` dengan model `Task` (lihat bagian *Skema Database*), lalu jalankan migrasi:

```bash
npx prisma migrate dev --name init
```

Prisma membuat tabel `tasks` di Neon sekaligus men-generate Prisma Client.

### 5. Membuat server dan endpoint API

Buat `server.js`, lalu tambahkan secara berurutan:

1. Konfigurasi Express, `express.json()`, dan penyajian folder `public` sebagai file statis.
2. Fungsi `parseBody` untuk validasi input (field wajib dan format tanggal).
3. Endpoint **GET** `/api/tasks` untuk menampilkan seluruh data.
4. Endpoint **POST** `/api/tasks` untuk menambah data.
5. Endpoint **PUT** `/api/tasks/:id` untuk mengubah data.
6. Endpoint **DELETE** `/api/tasks/:id` untuk menghapus data.

### 6. Membuat tampilan front-end

Di folder `public/`, buat tiga file:

- `index.html` berisi form tambah/edit tugas dan tabel daftar tugas.
- `style.css` berisi styling halaman.
- `app.js` berisi pemanggilan API dengan `fetch` (GET, POST, PUT, DELETE) dan proses render tabel.

### 7. Menjalankan dan menguji

```bash
npm start
```

Buka `http://localhost:3000`, lalu uji keempat operasi (tambah, tampilkan, ubah, hapus) dan simpan screenshot hasilnya ke folder `Dokumentasi(GET, POST, PUT, DELETE)/`.

## Cara Menjalankan

### 1. Prasyarat

- Node.js (disarankan versi 18 ke atas)
- Database PostgreSQL, misalnya akun gratis di [Neon](https://neon.tech)

### 2. Instal dependensi

```bash
npm install
```

### 3. Buat file `.env`

Buat file `.env` di folder utama proyek:

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST/DBNAME?sslmode=require"
DIRECT_URL="postgresql://USER:PASSWORD@HOST/DBNAME?sslmode=require"
PORT=3000
```

> `DATABASE_URL` dipakai aplikasi untuk query, sedangkan `DIRECT_URL` dipakai Prisma saat migrasi. Pada Neon, `DATABASE_URL` biasanya memakai alamat *pooled*, sedangkan `DIRECT_URL` memakai alamat koneksi langsung. `PORT` bersifat opsional (bawaan: 3000).

### 4. Jalankan migrasi dan generate Prisma Client

```bash
npx prisma migrate deploy
npx prisma generate
```

Untuk pengembangan lokal, bisa juga memakai `npx prisma migrate dev`.

### 5. Jalankan server

```bash
npm start
```

Buka **http://localhost:3000** di browser.

## Skema Database

Model `Task` (tabel `tasks`):

| Kolom       | Tipe      | Keterangan                        |
| ----------- | --------- | --------------------------------- |
| `id`        | Integer   | Primary key, auto increment       |
| `title`     | String    | Judul tugas                       |
| `course`    | String    | Nama mata kuliah                  |
| `deadline`  | Date      | Tanggal batas pengumpulan         |
| `createdAt` | Timestamp | Waktu data dibuat (otomatis)      |

## Dokumentasi API

Base URL: `http://localhost:3000`

| Method   | Endpoint         | Fungsi                  |
| -------- | ---------------- | ----------------------- |
| `GET`    | `/api/tasks`     | Menampilkan seluruh data|
| `POST`   | `/api/tasks`     | Menambah data baru      |
| `PUT`    | `/api/tasks/:id` | Mengubah data           |
| `DELETE` | `/api/tasks/:id` | Menghapus data          |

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

| Status | Penyebab                                                        |
| ------ | --------------------------------------------------------------- |
| `400`  | Field kosong, format tanggal salah, atau ID bukan angka         |
| `404`  | Data dengan ID tersebut tidak ditemukan (PUT dan DELETE)        |
| `500`  | Kesalahan di server atau database                               |

## Dokumentasi Pengujian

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

## Catatan

- File `.env` tidak boleh di-commit karena berisi kredensial database (sudah tercantum di `.gitignore`).
- `data.json` merupakan sisa versi awal yang menyimpan data di file; versi sekarang menyimpan data di PostgreSQL.