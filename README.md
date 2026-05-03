# Sistem Monitor Medis (Hospital To-Do List)

Sistem Monitor Medis adalah aplikasi web sederhana yang dibangun dengan **React** dan **Vite** untuk membantu perawat atau staf medis dalam memonitor, mencatat, dan mengelola daftar tindakan medis pasien di rumah sakit.

## Fitur Utama

- **Input Tugas Medis Baru**: Memasukkan nama pasien, tindakan medis yang perlu dilakukan, nomor ruangan, serta tingkat prioritas (Rendah atau Tinggi).
- **Manajemen Status**: Menandai tindakan medis yang sudah selesai dilakukan, atau membatalkan status selesai tersebut.
- **Hapus Data**: Menghapus daftar tindakan yang sudah tidak relevan atau salah input.
- **Penyimpanan Lokal (Local Storage)**: Semua data tindakan pasien otomatis tersimpan di dalam browser (_localStorage_). Data tidak akan hilang meskipun halaman web di-_refresh_ atau di-_reload_.
- **Desain Modern**: Menggunakan desain antarmuka yang bersih dan terang (_Light Mode_) menggunakan standar palet warna Google, dibuat menggunakan Tailwind CSS v4.

## 🛠️ Teknologi yang Digunakan

- **React** (v19) - Library UI
- **Vite** - Build tool yang sangat cepat
- **Tailwind CSS** (v4) - Framework CSS _utility-first_ untuk styling

## Cara Menjalankan Proyek Secara Lokal

Ikuti langkah-langkah di bawah ini untuk menjalankan aplikasi di komputer Anda:

1. **Pastikan Node.js sudah terinstal**
   Anda membutuhkan Node.js terinstal di komputer. Jika belum, unduh dari [situs resmi Node.js](https://nodejs.org/).

2. **Buka Terminal dan arahkan ke direktori proyek**
   Pastikan Anda berada di folder `HospitalToDoList`.

3. **Instal dependensi**
   Jalankan perintah berikut untuk menginstal semua _library_ yang dibutuhkan:

   ```bash
   npm install
   ```

4. **Jalankan Development Server**
   Setelah proses instalasi selesai, mulai _development server_ dengan:

   ```bash
   npm run dev
   ```

5. **Buka di Browser**
   Terminal akan menampilkan tautan _local server_, biasanya di `http://localhost:5173/`. Buka tautan tersebut di browser Anda untuk melihat aplikasi yang sedang berjalan.

## Build untuk Produksi

Jika Anda ingin membangun aplikasi ini ke versi produksi (yang lebih ringan dan cepat), jalankan:

```bash
npm run build
```

Hasil _build_ akan tersedia di dalam folder `dist/` dan siap untuk di-_hosting_ atau di-_deploy_.

---
