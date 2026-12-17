# Penjelasan Algoritma Greedy

## Masalah
Memilih kombinasi porsi makanan dari katalog untuk mendekati target energi simulasi, tanpa melewati anggaran dan dengan toleransi target tertentu.

## Data
Setiap makanan memiliki nama, kategori, energi per porsi (kkal), dan harga per porsi (rupiah). Input pengguna: target energi T, anggaran B, jumlah waktu makan m, toleransi p%.

## Kriteria
Untuk kandidat makanan i:
- energi tambahan: c_i
- biaya tambahan: b_i
- skor peningkatan kedekatan: (|T-C sekarang| - |T-(C+c_i)|)/(b_i+1)
Algoritma memilih kandidat dengan skor terbesar yang masih memenuhi anggaran, belum melewati batas atas toleransi, dan jumlah porsinya belum mencapai 3.

## Langkah
1. Saring makanan aktif dan valid.
2. Urutkan kandidat berdasarkan efisiensi energi/biaya.
3. Selama energi belum mencapai batas bawah toleransi, evaluasi kandidat.
4. Pilih kandidat dengan skor peningkatan kedekatan target per rupiah tertinggi.
5. Tambahkan porsi, biaya, dan energi.
6. Berhenti jika batas target tercapai atau tidak ada kandidat yang memenuhi batas.
7. Simpan hasil dan detail item ke database.

## Pseudocode
```
C = 0; K = 0; selected = []
while C < T*(1-p/100):
    best = null
    for food in foods:
        if count(food) < 3 and K + price(food) <= B:
            score = (abs(T-C)-abs(T-(C+cal(food))))/(price(food)+1)
            pilih score terbesar
    if best == null: break
    selected.add(best)
    C += calories(best)
    K += price(best)
return selected, C, K
```

## Keterbatasan
Greedy membuat keputusan lokal pada setiap iterasi dan tidak mengevaluasi seluruh kombinasi. Karena itu hasil tidak dijamin optimal global. Kualitas hasil dipengaruhi katalog, harga, takaran, dan aturan batas porsi. Model ini tidak mempertimbangkan mikronutrien, alergi, variasi kebutuhan individu, maupun kecukupan gizi.
