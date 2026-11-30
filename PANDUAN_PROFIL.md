
# Panduan Profil Desa - Setup & Penggunaan

## 📋 Ringkasan Perubahan

Saya telah memperbaiki tampilan halaman profil website user dan memverifikasi admin dashboard. Berikut yang telah dilakukan:

### ✅ 1. Halaman Profil User (/profil) - DIPERBAIKI
Halaman sekarang menampilkan:

#### Bagian-Bagian:
1. **Header Gradien** - Menampilkan nama desa, lokasi, dan alamat dengan tampilan menarik
2. **Kontak Info** - Telepon, email, website (muncul otomatis jika ada data)
3. **Tentang Desa** - Sejarah dan latar belakang desa
4. **Visi & Misi** - Ditampilkan dalam box yang menonjol
5. **Data Statistik** - Jumlah penduduk, KK, dusun, RT
6. **Data Wilayah** - Luas wilayah, RW, dan statistik administratif lainnya
7. **Pemerintahan Desa** - Struktur organisasi dengan foto (jika ada)

#### Improvement Fitur:
- Responsive design (mobile, tablet, desktop)
- Card dengan hover effect
- Fallback untuk data yang belum ada
- Placeholder user icon untuk perangkat tanpa foto
- Gradient background yang professional
- Better typography dan spacing

---

### ✅ 2. Admin Dashboard - Profil Desa (/admin/profildesaadmin) - VERIFIED
Admin dashboard sudah lengkap dengan:

#### Field-Field yang Tersedia:
- **Informasi Umum**: Nama Desa, Kecamatan, Kabupaten, Provinsi, Kode Pos, Alamat, Telepon, Email, Website
- **Pemerintahan**: Nama Kepala Desa, Jabatan
- **Visi & Misi**: Visi desa, Misi desa
- **Data Wilayah**: Luas Wilayah, Jumlah Dusun, Jumlah RW, Jumlah RT, Jumlah Penduduk, Jumlah KK
- **Sejarah**: Informasi sejarah desa

Semua field sudah berfungsi dengan edit mode toggle.

---

## 🌱 Setup Data Sample (PENTING!)

Untuk menguji profil dengan data yang lengkap, Anda perlu seed data ke Firestore.

### Cara 1: Import di Admin Page

1. Buka halaman `/admin/profildesaadmin` (setelah login sebagai admin)
2. Klik "Edit Profil"
3. Isi semua field dengan data desa Anda
4. Klik "Simpan Perubahan"

### Cara 2: Gunakan Script Seed Data

#### Step 1: Buka Browser Developer Console
- Tekan `F12` atau `Ctrl+Shift+I`
- Pilih tab "Console"

#### Step 2: Jalankan Script
```javascript
// Copy-paste kode ini di console:
import { seedAllData } from '/src/utils/seedData.js';
await seedAllData();
```

Atau jika tidak bisa langsung import, gunakan alternatif:

#### Cara Manual via Firebase Console:
1. Buka https://console.firebase.google.com
2. Pilih project "website-desa-sembon"
3. Buka Firestore Database
4. Buat collection baru: `pengaturan`
5. Buat document: `profilDesa`
6. Copy-paste data sample dari `src/utils/seedData.js` ke field-field Firestore

---

## 📝 Format Data Sample

Data sample sudah disiapkan di `src/utils/seedData.js`:

```javascript
{
  namaDesa: "Desa Sembon",
  kecamatan: "Kecamatan Karangampel",
  kabupaten: "Kabupaten Indramayu",
  provinsi: "Jawa Barat",
  kodePos: "45252",
  alamat: "Jl. Raya Sembon No. 1, ...",
  telepon: "(0234) 275-XXX",
  email: "desasembon@example.com",
  website: "www.desasembon.go.id",
  kepalaDesa: "Bapak H. Syaiful Anwar, S.Pd",
  jabatan: "Kepala Desa",
  visi: "Terwujudnya Desa Sembon yang maju...",
  misi: "1. Meningkatkan kualitas pendidikan...",
  sejarah: "Desa Sembon memiliki sejarah panjang...",
  luasWilayah: "15,25 km²",
  jumlahDusun: "5",
  jumlahRW: "12",
  jumlahRT: "48",
  jumlahPenduduk: "8.450",
  jumlahKK: "2.100"
}
```

---

## 🔄 Sinkronisasi Data

✅ **Data Sync Otomatis**:
- Ketika admin mengubah data di `/admin/profildesaadmin` → data langsung ter-update di Firestore
- Halaman `/profil` user akan menampilkan data terbaru secara real-time (menggunakan onSnapshot)

⚙️ **Teknologi yang Digunakan**:
- Firebase Firestore real-time listener (`useFirestoreDocument` hook)
- Setiap perubahan di admin langsung ter-reflect di halaman user

---

## 📱 Halaman User - Preview

### Desktop View:
```
┌──────────────────────────────────────────┐
│  [Gradient Header]                       │
│  Desa Sembon                             │
│  Kecamatan Karangampel, Kabupaten ...   │
│  Jl. Raya Sembon No. 1, ...              │
└──────────────────────────────────────────┘

┌─────────────────────────────────────────────┐
│  ☎ Telepon          📧 Email      🌍 Website │
│  (0234) 275-XXX     email@...     www...    │
└─────────────────────────────────────────────┘

┌────────────────────┬────────────────────┐
│  Tentang Desa      │  Visi & Misi       │
│  (Sejarah)         │  (Visi & Misi)     │
└────────────────────┴────────────────────┘

[Data Statistik - 4 Cards]
[Data Wilayah - 4 Cards]
[Pemerintahan Desa - Grid Cards]
```

---

## 🛠️ Troubleshooting

### ❌ Data tidak muncul di halaman profil?

1. **Check Firestore**: Buka Firebase Console → Firestore → cek apakah collection `pengaturan` dan document `profilDesa` sudah ada
2. **Check Console**: Buka browser console (F12) dan cek error messages
3. **Seed Data**: Jalankan script seed data atau input manual via admin
4. **Refresh**: Refresh halaman profil user

### ❌ Admin tidak bisa edit profil?

1. Pastikan sudah login sebagai admin
2. Cek apakah Firestore rules mengizinkan write untuk admin
3. Buka `/admin/debug-profil` untuk verifikasi data

---

## 📂 File-File yang Dimodifikasi

### Dibuat/Diubah:
- ✅ `src/pages/profil.jsx` - Halaman profil user (PERBAIKAN BESAR)
- ✅ `src/utils/seedData.js` - Data sample & seed functions (BARU)

### Sudah Ada & Terverifikasi:
- ✅ `src/pages/admin/profildesaadmin.jsx` - Admin profil (OK)
- ✅ `src/pages/admin/debug-profil.jsx` - Debug tool
- ✅ `src/hooks/useFirestoreDocument.js` - Real-time listener
- ✅ `src/hooks/useFirestoreCollection.js` - Collection listener

---

## 🚀 Next Steps

1. **Seed Data**: Gunakan script untuk menambahkan data sample ke Firestore
2. **Test di Admin**: Edit beberapa field di `/admin/profildesaadmin`
3. **Check User Page**: Buka `/profil` dan verifikasi data ter-update
4. **Add Perangkat Desa**: Isi data perangkat/pemerintahan desa di collection `perangkatDesa`

---

## 💡 Tips

- Data profil disimpan di collection: `pengaturan` → document: `profilDesa`
- Data perangkat disimpan di collection: `perangkatDesa` → multiple documents
- Semua perubahan di admin langsung ter-sync ke halaman user (real-time)
- Screenshot/foto kepala desa bisa ditambahkan melalui field `foto` di perangkat desa

