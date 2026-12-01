# Implementasi Status Aktif/Nonaktif Pegawai

## Urutan penerapan

1. Jalankan `database/migrations/20261201_status_pegawai.sql` pada database Neon yang dipakai aplikasi.
2. Deploy source code yang sudah diperbarui.
3. Buka `/admin/data-pegawai`, lalu gunakan tombol **Nonaktifkan/Aktifkan** pada baris pegawai.
4. Buka detail pegawai untuk melihat **Riwayat Status Pegawai**.

## Perilaku

- Seluruh pegawai yang sudah ada ditetapkan Aktif pada migrasi awal dan mendapat satu catatan riwayat awal.
- Pegawai baru otomatis Aktif dan mendapat catatan riwayat awal.
- Menonaktifkan pegawai mewajibkan keterangan dan tanggal berlaku.
- Mengaktifkan kembali pegawai membuat catatan riwayat baru; catatan lama tidak diubah.
- Daftar Data Pegawai tetap menampilkan pegawai aktif dan nonaktif.
- Dataset dashboard admin, dashboard utama, serta halaman detail dashboard difilter hanya untuk `status_aktif = TRUE`.

## Catatan

File ZIP yang diberikan tidak menyertakan `package.json` atau konfigurasi project di root, sehingga build/type-check penuh tidak dapat dijalankan dari arsip ini saja. Setelah menggabungkan folder `src` dan folder `database` ke repository lengkap, jalankan pemeriksaan build di project utama sebelum deploy.
