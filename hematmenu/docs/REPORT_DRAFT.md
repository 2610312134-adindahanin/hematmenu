# LAPORAN PROYEK BESAR LOGIKA PEMROGRAMAN
## HematMenu: Aplikasi Optimasi Menu Harian Berdasarkan Target Kalori dan Anggaran dengan Algoritma Greedy

**Mata Kuliah:** Logika Pemrograman  
**Program Studi:** S1 Teknik Industri  
**Nama anggota:** [Isi nama anggota, maksimal 3 orang]  
**Dosen:** [Isi nama dosen]  
**Universitas:** [Isi nama universitas]  
**Tahun:** [Isi tahun]

---

# BAB I PENDAHULUAN

## 1.1 Latar Belakang
Perencanaan menu harian melibatkan beberapa pertimbangan, antara lain nilai energi makanan, harga, dan batas anggaran. Pemilihan kombinasi secara manual dapat membutuhkan waktu, terutama ketika jumlah alternatif makanan cukup banyak. Oleh karena itu, proyek ini mengembangkan HematMenu, sebuah aplikasi web edukasi yang mendemonstrasikan penerapan algoritma Greedy untuk memilih kombinasi porsi makanan dari katalog berdasarkan target energi simulasi dan anggaran.

## 1.2 Tujuan
1. Menerapkan algoritma Greedy pada masalah pemilihan kombinasi makanan.
2. Mengembangkan aplikasi web dengan Node.js, EJS, dan Sequelize.
3. Menerapkan OOP, inheritance, Promise/async-await, serta operasi CRUD.
4. Menyimpan data rencana dan rincian menu pada basis data relasional.

## 1.3 Deskripsi Aplikasi
HematMenu menerima nama rencana, target energi, anggaran, jumlah waktu makan, dan toleransi target. Sistem memilih porsi makanan dari katalog contoh, menghitung estimasi energi dan biaya, kemudian menyimpan hasil simulasi. Pengguna dapat melihat riwayat, mengubah nama rencana, menghapus rencana, dan mengelola katalog makanan.

# BAB II PERANCANGAN DAN ALGORITMA

## 2.1 Input dan Output
Input: nama rencana, target energi (kkal), anggaran (rupiah), jumlah waktu makan, toleransi (%), serta katalog makanan yang memuat energi dan harga per porsi.

Output: daftar makanan terpilih, jumlah porsi, pembagian slot makan, total estimasi energi, total biaya, sisa anggaran, selisih terhadap target, dan status hasil.

## 2.2 Algoritma Greedy
Algoritma melakukan pemilihan bertahap. Pada setiap iterasi, sistem mengevaluasi kandidat yang belum mencapai batas tiga porsi dan tidak menyebabkan anggaran terlampaui. Skor kandidat dihitung dari penurunan selisih absolut terhadap target energi dibagi tambahan biaya. Kandidat dengan skor terbesar dipilih. Proses berhenti ketika energi mencapai batas bawah toleransi atau tidak ada kandidat yang memenuhi batas.

Metode ini termasuk heuristik greedy karena keputusan terbaik dipilih berdasarkan kondisi lokal saat itu. Metode ini tidak menjamin solusi optimal global. Kompleksitas implementasi secara kasar O(I×N), dengan N jumlah jenis makanan dan I jumlah iterasi/porsi yang dipilih; sorting awal menambah O(N log N).

## 2.3 Contoh Perhitungan
Misalkan energi saat ini 1.500 kkal dan target 2.000 kkal. Kandidat A memberi 150 kkal dengan harga Rp3.000; kandidat B memberi 100 kkal dengan harga Rp1.000.
- Sebelum memilih A: selisih 500; sesudah A: 350; peningkatan 150.
- Skor A = 150/(3.000+1).
- Sebelum memilih B: selisih 500; sesudah B: 400; peningkatan 100.
- Skor B = 100/(1.000+1).
Skor B lebih tinggi, sehingga B dipilih pada iterasi tersebut, selama batas lainnya terpenuhi. Contoh ini menggambarkan keputusan lokal; keputusan berikutnya dihitung ulang.

## 2.4 Batasan Model
Data energi dan harga merupakan data ilustratif per porsi, bukan hasil analisis laboratorium atau harga pasar real-time. Model tidak mengevaluasi keseimbangan zat gizi, alergi, kondisi medis, atau kebutuhan energi individual. Aplikasi ditujukan untuk demonstrasi algoritma, bukan panduan diet atau rekomendasi medis.

# BAB III IMPLEMENTASI TEKNOLOGI

## 3.1 Teknologi
Node.js menjalankan JavaScript di sisi server; Express menangani routing; EJS membentuk tampilan dinamis; Sequelize menjadi ORM; SQLite menyimpan database lokal.

## 3.2 OOP
Class `MenuItem` mempunyai properti food dan quantity, serta getter calories dan cost dan method describe. Class `GreedyMenuItem` mewarisi `MenuItem` dan menambahkan mealSlot serta efficiency. Diagram class terdapat pada `CLASS_DIAGRAM.md`.

## 3.3 Promise dan Async-Await
Route Express menggunakan fungsi `async` dan `await` untuk query Sequelize seperti `findAll`, `findByPk`, `create`, `update`, `destroy`, `count`, dan `bulkCreate`. Proses sinkronisasi database juga menggunakan `await`. Operasi tersebut bersifat asynchronous sehingga server tidak perlu memblokir alur event loop saat menunggu database.

## 3.4 EJS
Halaman menggunakan EJS: beranda, form rencana, hasil, riwayat, edit, dan katalog makanan. `layout.ejs` digunakan sebagai kerangka tampilan bersama melalui include.

## 3.5 Sequelize dan Relasi
Tabel MealPlan menyimpan rencana; Food menyimpan katalog; PlanItem menyimpan rincian makanan terpilih. MealPlan hasMany PlanItem dan Food hasMany PlanItem. CRUD MealPlan tersedia melalui create, read, update nama, dan delete. Diagram ERD terdapat pada `ERD.md`.

## 3.6 Pemanfaatan AI/alat bantu modern
[Isi secara jujur sesuai proses pengerjaan kelompok: misalnya AI digunakan untuk membantu brainstorming struktur, menjelaskan error, atau meninjau kode. Cantumkan alat yang benar-benar digunakan, bagian yang dibantu, dan proses verifikasi manual. Jangan mengklaim aplikasi memiliki AI generatif jika tidak diintegrasikan.]

# BAB IV PENGUJIAN

Isi tabel berikut berdasarkan pengujian nyata di laptop:
| No | Skenario | Hasil yang diharapkan | Hasil aktual |
|---|---|---|---|
| 1 | Membuka halaman utama | Dashboard tampil | [Isi] |
| 2 | Membuat rencana dengan input valid | Hasil simulasi tersimpan | [Isi] |
| 3 | Membuat rencana dengan anggaran terlalu rendah | Status menjelaskan target belum tercapai | [Isi] |
| 4 | Melihat riwayat | Rencana tersimpan tampil | [Isi] |
| 5 | Mengubah nama rencana | Nama berubah | [Isi] |
| 6 | Menghapus rencana | Rencana dan detailnya terhapus | [Isi] |
| 7 | Menambah makanan | Data makanan muncul di katalog | [Isi] |

Lampirkan screenshot aktual halaman beranda, form, hasil, riwayat, dan katalog makanan.

# BAB V KESIMPULAN
HematMenu menunjukkan penerapan algoritma Greedy untuk memilih kombinasi menu berdasarkan target energi simulasi dan anggaran. Proyek mengintegrasikan OOP dengan inheritance, asynchronous database access menggunakan async-await, EJS untuk antarmuka, dan Sequelize untuk pengelolaan basis data relasional. Karena menggunakan pendekatan greedy dan data contoh, hasil merupakan estimasi heuristik dan bukan jaminan solusi optimal maupun rekomendasi gizi.

---
**Catatan finalisasi:** lengkapi identitas, screenshot, hasil uji aktual, sumber data yang dipakai kelompok, dan penjelasan pemanfaatan AI yang benar-benar dilakukan.
