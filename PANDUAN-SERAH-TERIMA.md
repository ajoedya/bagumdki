# Panduan serah terima Layanan Bagian Umum

Panduan ini untuk pengelola berikutnya situs Layanan Bagian Umum Kanwil DJKN DKI Jakarta (`umum.in`). Isinya: apa saja yang membuat situs ini berjalan, akses yang harus diserahkan, pekerjaan rutin, dan cara memulihkan bila ada yang putus.

Repo ini terbuka untuk umum. **Jangan menulis kunci, kata sandi, alamat spreadsheet, atau nama akun pribadi di berkas ini.** Catat semua itu di dokumen serah terima internal kantor.

## 0. Penyiapan awal

Situs ini dimulai tanpa data. Kerjakan sekali, berurutan:

1. Tayangkan situs: Settings > Pages > Source: Deploy from a branch, cabang `main`, folder `/ (root)`.
2. Buat spreadsheet penyimpan baru dan pasang `apps-script/AdminBeranda.gs` menurut petunjuk di awal berkas itu (setel kunci admin, lalu deploy sebagai aplikasi web). Tempel alamat `/exec`-nya ke `ALAMAT_SKRIP` di `konten.js`.
3. Buat spreadsheet Monitoring E-Perjadin. Baris pertama memuat judul kolom: Kelompok, Surat Tugas, Peserta, Tanggal, Tahap, Keterangan/Bukti Bayar. Jangan menulis NIP. Terbitkan tabnya sebagai CSV (File > Bagikan > Publikasikan ke web), lalu tempel alamatnya ke `SUMBER_CSV_PERJADIN` di `konten.js`.
4. Bila tombol unduh bukti bayar dipakai, pasang `apps-script/TautanBukti.gs` di spreadsheet itu dan isi `ID_TAB`.
5. Isi kolom Kelompok dengan kode `umum`, `pkn`, `penilaian`, `pn`, `lelang`, atau `kihi` supaya surat tugas muncul di unit yang tepat pada halaman Prognosa. Bila nama unit berubah, sesuaikan `PETA_KELOMPOK` di `prognosa/index.html` dan `urutanUnit` di `realisasi/index.html` serta `realisasi/pembaca-fa.js`.
6. Impor Laporan Fa pertama di dasbor admin > Monev anggaran, petakan setiap rincian output ke unitnya, periksa target penyerapan, lalu terbitkan.
7. Isi pengumuman dan tautan layanan di dasbor admin, lalu ganti banner sementara dengan foto Jakarta.

## 1. Bagian yang membuat situs berjalan

| Bagian | Fungsinya | Bila putus |
|---|---|---|
| Repo GitHub `bagumdki` | Seluruh halaman situs. Setiap perubahan di cabang `main` langsung tayang lewat GitHub Pages | Situs tidak bisa diperbarui. Halaman yang sudah tayang tetap jalan |
| Domain `umum.in` | Alamat situs. Catatan DNS-nya mengarah ke GitHub Pages, dan namanya tertulis di berkas `CNAME` serta di Settings > Pages | Situs tidak bisa dibuka lewat alamat itu bila domain tidak diperpanjang |
| Spreadsheet penyimpan beserta Apps Script `AdminBeranda.gs` | Isi beranda, pop up, data realisasi, prognosa, statistik, daftar penyunting, dan log. Dasbor admin menyimpan ke sini | Beranda memakai isi cadangan di `konten.js`. Dasbor admin, Monitoring Realisasi (data terbaru), dan Prognosa tidak bisa dipakai |
| Spreadsheet Monitoring E-Perjadin beserta `TautanBukti.gs` | Data status pembayaran surat tugas. Tab E-Perjadin diterbitkan sebagai CSV (Publish to web) | Halaman Perjadin kosong dan daftar ST di Prognosa tidak muncul |
| Olah PDF (`bengkelpdf/`) | Seluruhnya berjalan di peramban, tanpa server | Tidak bergantung pada akun mana pun selain repo |

Alamat Apps Script (`ALAMAT_SKRIP`) dan alamat CSV Perjadin (`SUMBER_CSV_PERJADIN`) ada di `konten.js`. Hanya dua baris itu yang perlu diganti bila server atau sumber datanya pindah.

## 2. Akses yang harus diserahkan

Catat di dokumen internal siapa pemilik setiap akses berikut dan kapan diserahkan.

| Akses | Cara menyerahkan |
|---|---|
| Repo GitHub | Tambahkan pengelola baru sebagai *collaborator* (Settings > Collaborators), atau pindahkan repo ke akun organisasi kantor (Settings > Transfer). Setelah dipindah, periksa Settings > Pages: sumbernya cabang `main` |
| Domain `umum.in` | Serahkan akses ke akun penyedia domain, atau pindahkan kepemilikannya, dan catat tanggal perpanjangannya |
| Spreadsheet penyimpan dan Apps Script | Bagikan spreadsheet sebagai editor kepada pengelola baru. Aplikasi web berjalan **sebagai pemilik deployment**, jadi bila akun pemilik tidak aktif lagi, ikuti langkah di bagian 5 |
| Spreadsheet Monitoring E-Perjadin | Bagikan sebagai editor kepada pengelola baru. Pemicu `TautanBukti.gs` berjalan atas nama akun yang memasangnya, jadi pasang ulang pemicunya dari akun pengelola baru (fungsi `pasangPemicu`) |
| Kunci admin | Ganti lewat menu spreadsheet **Dasbor Beranda > Setel kunci admin**. Kunci lama langsung tidak berlaku |
| Kunci prognosa (bersama unit) | Ganti di dasbor admin, Monev anggaran > kotak Pengajuan TUP |
| Penyunting terdaftar | Nonaktifkan atau tambahkan di dasbor admin, tab Penyunting |

## 3. Pekerjaan rutin

### Setiap bulan

- Mulai tanggal 5, impor Laporan Ketersediaan Dana Detail (Fa) 16 Segmen bulan lalu di dasbor admin > Monev anggaran, periksa rekonsiliasinya, lalu terbitkan. Dasbor menampilkan pengingat bila data yang tayang sudah tertinggal. Pengingat surel bisa dipasang lewat menu **Dasbor Beranda > Pasang pengingat impor bulanan**.
- Bila syarat atau alur sebuah layanan berubah, perbarui kolom **Dipakai saat** dan **Yang perlu disiapkan** di dasbor admin, tab Tautan.
- Perbarui informasi dan pop up di beranda bila ada kabar baru. Beri tanggal **Tayang sampai** supaya kabar lama hilang sendiri.

### Setiap pergantian tahun anggaran (Desember sampai Februari)

Buka dasbor admin > **Tahun baru**. Mulai 1 Desember dasbor menampilkan pengingat sampai butir otomatisnya beres. Daftar periksanya:

1. Terbitkan data realisasi TA baru (Laporan Fa Januari). Sampai data ini terbit, halaman Monitoring tetap menampilkan TA sebelumnya. Grafik tren otomatis hanya menampilkan bulan-bulan TA yang sedang tayang.
2. Periksa target dan ambang penyerapan sesuai ketentuan Ditjen Perbendaharaan TA baru, di Monev anggaran > Target.
3. Arsipkan prognosa TA lalu dengan tombol di modul Tahun baru, setelah pengajuan TUP TA lalu selesai. Tombolnya baru aktif mulai 1 Januari. Tab prognosa diberi akhiran tahun di spreadsheet; tidak ada yang dihapus.
4. Atur prognosa TA baru (batas pengisian, batas kegiatan, saldo UP), lalu buka pengisian untuk unit.
5. Periksa sumber data Monitoring E-Perjadin. Bila TA baru memakai tab atau spreadsheet lain: terbitkan tab itu sebagai CSV, ganti `SUMBER_CSV_PERJADIN` di `konten.js`, lalu pasang `TautanBukti.gs` dan sesuaikan `ID_TAB` dengan gid tab baru.
6. Tinjau isi beranda yang menyebut tahun lalu. Modul Tahun baru mendaftar informasi, tautan, dan pop up yang masih tayang dan menyebut tahun sebelumnya, dengan tombol Sunting untuk masing-masing.
7. Perbarui halaman Standar Biaya Masukan (`sbm/`) setelah KMK untuk TA baru terbit. Ambil angkanya dari PDF KMK dengan skrip ke `sbm/data.js` (susunannya dijelaskan di awal berkas itu), cocokkan kembali dengan PDF, lalu ganti tahun, nomor KMK, dan tanggalnya di `sbm/index.html` dan `konten.js`.
8. Periksa akun dan kunci (bagian 2).

Tema acara di beranda (hari besar, peringatan nasional, HUT Jakarta, Natal) berganti sendiri setiap tahun. Setelah SKB 3 Menteri tentang hari libur terbit, cocokkan tanggalnya dan tambahkan satu baris untuk tahun itu di `RESMI` pada `kalender-acara.js`. Tanpa baris itu tema tetap jalan, tetapi hari besar yang tanggalnya bergeser (Idulfitri, Iduladha, Nyepi, Waisak, dan seterusnya) dihitung otomatis dan bisa meleset sehari. Untuk memeriksa tampilan suatu tanggal, buka beranda dengan akhiran `?tanggal=2028-02-26`.

### Setiap tahun

- Pastikan akun pemilik deployment Apps Script masih aktif.

### Fitur yang tidak dipakai

Bagian yang tidak dipakai bisa dimatikan lewat tombol **Fitur** di bilah atas dasbor admin: Pengajuan TUP dan prognosa unit, tren penyerapan, editor target, modul Tahun baru, dan tab di bagian Beranda. Fitur yang dimatikan hanya disembunyikan (juga dari halaman Prognosa dan Monitoring); datanya tetap ada dan bisa dinyalakan lagi.

## 4. Mengubah kode

- Halaman situs: ubah berkas di repo lalu kirim ke cabang `main`. GitHub Pages memperbaruinya dalam sekitar 10 menit. Aturan teknis repo ada di `CLAUDE.md`.
- Apps Script tidak berjalan dari repo. Setiap kali `apps-script/AdminBeranda.gs` diubah, tempel isinya ke editor Apps Script, simpan, lalu **Terapkan > Kelola deployment > ikon pensil > Versi: Versi baru**. Jangan membuat deployment baru, karena alamat `/exec` akan berubah. Naikkan `VERSI_SKRIP` di kodenya; dasbor admin memeriksa versi ini dan memberi tahu bila deployment masih kode lama.
- Periksa versi yang tayang dengan membuka alamat Apps Script ditambah `?aksi=versi`.

## 5. Bila Apps Script harus pindah akun

1. Dari akun pengelola baru, buat salinan spreadsheet penyimpan (File > Buat salinan). Kode Apps Script ikut tersalin.
2. Di salinan itu, buka menu **Dasbor Beranda > Setel kunci admin** dan setel kunci baru.
3. Buka Ekstensi > Apps Script, lalu **Terapkan > Deployment baru > Aplikasi web**, dengan *Jalankan sebagai: Saya* dan *Yang memiliki akses: Siapa saja*. Salin alamat `/exec`-nya.
4. Ganti `window.ALAMAT_SKRIP` di `konten.js` dengan alamat baru, lalu kirim ke `main`.
5. Di dasbor admin, setel ulang kunci prognosa dan daftar penyunting bila perlu. Kunci prognosa dan aturan prognosa tersimpan di Properti Skrip, jadi tidak ikut tersalin.
6. Pasang ulang pengingat impor bulanan dari menu spreadsheet bila dipakai.

## 6. Aturan yang harus tetap dijaga

- Situs publik tidak boleh menautkan spreadsheet sumber.
- NIP tidak boleh tampil di web.
- Statistik hanya menyimpan hitungan harian, tanpa data pribadi.
- Olah PDF tidak boleh mengunggah berkas pengguna ke server.
- Teks antarmuka memakai bahasa Indonesia baku sesuai EYD Edisi V.
