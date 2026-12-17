# HematMenu
Aplikasi web edukasi untuk menyusun simulasi menu harian berdasarkan target energi dan anggaran menggunakan heuristik algoritma Greedy. Dibangun dengan Node.js, Express, EJS, Sequelize, dan SQLite.

## Fitur
- Form target energi, anggaran, jumlah waktu makan, dan toleransi.
- Algoritma Greedy memilih porsi dari katalog makanan berdasarkan peningkatan kedekatan target per rupiah.
- Hasil estimasi energi, biaya, dan rincian menu.
- Riwayat simulasi.
- CRUD rencana (buat, baca, ubah nama, hapus).
- Pengelolaan katalog makanan (tambah, baca, nonaktifkan).
- Relasi Sequelize: MealPlan hasMany PlanItem; Food hasMany PlanItem.

## Prasyarat
Node.js 20 LTS atau lebih baru dan npm. Browser modern. Internet diperlukan saat pertama kali memasang dependency; server setelah terpasang berjalan lokal.

## Instalasi
```bash
git clone https://github.com/USERNAME/hematmenu.git
cd hematmenu
npm install
```
Salin `.env.example` menjadi `.env` jika ingin mengubah konfigurasi. Jalankan:
```bash
npm start
```
Buka http://localhost:3000. Hentikan server dengan Ctrl+C.

## Struktur utama
- `src/classes`: class MenuItem dan GreedyMenuItem (inheritance).
- `src/services`: algoritma Greedy.
- `src/models`: model Sequelize dan relasi.
- `src/app.js`: route, middleware, sinkronisasi database.
- `views`: halaman EJS dan layout.
- `public/css`: styling.
- `docs`: laporan dan dokumentasi teknis.

## Rumus / logika
Efisiensi kandidat = kalori per porsi / harga per porsi. Pada setiap iterasi, sistem memilih porsi yang paling meningkatkan kedekatan total energi terhadap target per tambahan rupiah, selama biaya tidak melewati anggaran dan batas toleransi belum dilampaui. Setiap item dibatasi maksimal tiga porsi. Ini heuristik greedy, bukan jaminan optimum global.

## Catatan data
Nilai kalori dan harga pada seed merupakan angka ilustratif untuk demonstrasi. Nilai aktual bergantung pada ukuran porsi, resep, merek, dan harga lokal. Pengguna dapat mengelola katalog di menu Data Makanan.

## Batasan penggunaan
HematMenu adalah demonstrasi algoritma untuk tugas pemrograman, bukan alat diagnosis, terapi, atau konsultasi gizi. Target energi harus ditetapkan oleh orang tua/wali atau tenaga kesehatan yang sesuai. Jangan gunakan untuk membatasi asupan atau menurunkan berat badan, khususnya pada anak dan remaja.

## Troubleshooting
- `node is not recognized`: instal Node.js lalu tutup dan buka ulang terminal.
- `npm install` gagal: periksa internet dan versi Node; jalankan ulang `npm install`.
- Port 3000 terpakai: set `PORT=3001` di `.env`, lalu jalankan ulang.
- Database lokal: file `database.sqlite` dibuat otomatis saat server pertama kali dijalankan.
