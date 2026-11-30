# PANDUAN LENGKAP: Sinkronisasi Data Firestore ke Website & Dashboard

## 📋 Ringkasan Perubahan

Website Desa Sembon sudah diperbarui untuk sinkronisasi real-time dengan Firebase Firestore:

### ✅ Yang Telah Diimplementasikan:

1. **Dashboard Kepala Desa** - Sekarang membaca data dari Firestore
   - Statistik desa (penduduk, KK, dusun, RT) dari `pengaturan/profilDesa`
   - Semua angka otomatis update saat admin mengubah data

2. **Website Utama** - Terhubung penuh ke Firestore
   - Halaman Profil: Menampilkan data profil desa real-time
   - Halaman Berita: Menampilkan berita yang dipublikasikan
   - Halaman Transparansi: Menampilkan data transparansi/anggaran
   - Halaman Layanan: Menampilkan layanan yang tersedia

3. **Admin Dashboard** - Sekarang dilengkapi halaman "Buat Data Sample"
   - Memudahkan membuat data awal di Firestore
   - Dapat membuat data secara individual atau sekaligus

---

## 🚀 Cara Menggunakan

### LANGKAH 1: Login ke Admin Dashboard
```
1. Buka browser: http://localhost:5173/login
2. Masukkan kredensial admin
3. Klik "Masuk"
```

### LANGKAH 2: Buat Data Sample Awal
```
1. Di sidebar admin, klik "Buat Data Sample"
2. Pilih salah satu opsi:
   - 📄 Profil Desa: Buat data profil desa
   - 📰 Berita Desa: Buat 3 berita sample
   - 📋 Layanan Desa: Buat 3 layanan sample
   - 💰 Transparansi Desa: Buat 3 data transparansi
3. ATAU klik "✨ Buat Semua Data" untuk membuat semuanya

3. Tunggu proses selesai (muncul status hijau "✅")
```

### LANGKAH 3: Lihat Data di Website
```
Buka halaman publik:
- http://localhost:5173/home → Lihat berita di home
- http://localhost:5173/profil → Lihat profil desa + statistik
- http://localhost:5173/transparansi → Lihat data transparansi
- http://localhost:5173/layanan → Lihat daftar layanan
```

### LANGKAH 4: Lihat Data di Dashboard Kepala Desa
```
1. Login sebagai kepala desa
2. Buka http://localhost:5173/kades
3. Lihat Ringkasan Desa (statistik dari profil desa)
4. Klik menu untuk melihat berita, transparansi, dll
```

---

## 📁 Struktur Data Firestore

Data disimpan di Firestore dengan struktur berikut:

### Collection: `pengaturan`
```
pengaturan/
└── profilDesa
    ├── namaDesa: "Desa Sembon"
    ├── kecamatan: "Kecamatan Sembon"
    ├── kabupaten: "Kabupaten Tulungagung"
    ├── provinsi: "Jawa Timur"
    ├── jumlahPenduduk: "5.240"
    ├── jumlahKK: "1.680"
    ├── jumlahDusun: "4"
    ├── jumlahRT: "24"
    ├── telepon: "0355-XXXXXX"
    ├── email: "desasembon@gmail.com"
    ├── visi: "..."
    ├── misi: "..."
    └── [field lainnya...]
```

### Collection: `berita`
```
berita/
├── dokumen-1
│   ├── judul: "Rapat Koordinasi Pemerintah Desa Sembon"
│   ├── kategori: "Pemerintahan"
│   ├── isi: "..."
│   ├── gambar: "https://..."
│   ├── tanggal: "25 Agustus 2026"
│   ├── status: "Dipublikasikan"
│   └── createdAt: timestamp
└── dokumen-2, dokumen-3, ...
```

### Collection: `layanan`
```
layanan/
├── dokumen-1
│   ├── nama: "Surat Keterangan Domisili"
│   ├── kategori: "Surat Keterangan"
│   ├── deskripsi: "..."
│   ├── syarat: "KTP, KK, Surat dari RT/RW"
│   ├── biaya: "Gratis"
│   ├── waktu: "1 hari kerja"
│   ├── status: "Aktif"
│   └── createdAt: timestamp
└── dokumen-2, dokumen-3, ...
```

### Collection: `transparansi`
```
transparansi/
├── dokumen-1
│   ├── judul: "Pendapatan Desa Tahun 2026"
│   ├── kategori: "Pendapatan"
│   ├── jumlah: "Rp 1.250.000.000"
│   ├── tahun: 2026
│   ├── keterangan: "..."
│   ├── status: "Dipublikasikan"
│   └── createdAt: timestamp
└── dokumen-2, dokumen-3, ...
```

---

## 🔄 Alur Data Real-Time

```
Admin Dashboard (Edit)
         ↓
    Firestore
         ↓
Dashboard Kepala Desa ← Real-time update
         ↓
   Website Utama ← Real-time update
```

**Proses:**
1. Admin mengedit data di dashboard admin → disimpan ke Firestore
2. Dashboard kepala desa & website otomatis update (real-time)
3. Tidak perlu refresh atau restart

---

## 📝 Menu Admin yang Tersedia

### Dashboard Admin:
- **Berita** → Tambah, edit, hapus berita
- **Layanan** → Kelola layanan administrasi
- **Pengajuan Warga** → Lihat pengajuan layanan masyarakat
- **Pesan Warga** → Lihat pesan dari formulir kontak
- **Transparansi** → Kelola data anggaran & pembangunan
- **Profil Desa** → Edit profil & statistik desa
- **Pemerintahan Desa** → Kelola struktur pemerintahan
- **Buat Data Sample** → Buat data awal untuk testing

---

## ⚙️ Pengaturan Publikasi Data

### Berita:
- Status: `"Dipublikasikan"` → Muncul di website
- Status: `"Draft"` → Tidak muncul di website

### Transparansi & Layanan:
- Status: `"Dipublikasikan"` atau `"Aktif"` → Muncul di website
- Status lain → Tidak muncul

---

## 🐛 Troubleshooting

### Masalah: Data tidak muncul di website
**Solusi:**
1. Pastikan status data = "Dipublikasikan" atau "Aktif"
2. Refresh halaman (Ctrl+R)
3. Periksa di `/admin/debug-profil` atau `/admin/debug-berita`
4. Lihat console browser (F12) untuk error

### Masalah: Statistik desa tidak update
**Solusi:**
1. Pastikan profil desa sudah dibuat di `/admin/data-seed`
2. Buka `/profil` → Scroll ke bawah untuk melihat statistik
3. Edit profil di `/admin/profildesaadmin` → Lihat update real-time

### Masalah: Gambar berita tidak muncul
**Solusi:**
1. Pastikan URL gambar valid dan dapat diakses
2. Format URL harus lengkap: `https://...`
3. Gunakan gambar dari Unsplash atau URL publik

---

## 📚 Halaman yang Sudah Terintegrasi

| Halaman | Lokasi URL | Data Firestore | Status |
|---------|-----------|-----------------|--------|
| Home | `/home` | Berita (published) | ✅ Live |
| Profil | `/profil` | profilDesa + perangkatDesa | ✅ Live |
| Berita | `/berita` | Berita (published) | ✅ Live |
| Layanan | `/layanan` | layanan | ✅ Live |
| Transparansi | `/transparansi` | transparansi (published) | ✅ Live |
| Dashboard Kades | `/kades` | profilDesa | ✅ Live |
| Admin Dashboard | `/admin` | berita | ✅ Live |

---

## 🎯 Next Steps (Opsional)

1. **Edit halaman yang sudah ada** - Update info kontak, alamat, dll
2. **Upload gambar ke Firebase Storage** - Bukan URL eksternal
3. **Tambah struktur pemerintahan** - Kelola perangkat desa di menu Pemerintahan Desa
4. **Setup email notifications** - Saat ada pengajuan layanan baru
5. **Custom branding** - Sesuaikan warna, logo, font

---

## 📞 Support

Jika ada pertanyaan atau masalah:
1. Cek console browser (F12)
2. Lihat file di `/admin/debug-profil` atau `/admin/debug-berita`
3. Buka halaman `/kontak` → Hubungi developer

---

**Dibuat:** 5 November 2026
**Status:** Production Ready ✅
