# 📋 RENCANA & IMPLEMENTASI: Edit Halaman Layanan Dari Admin Dashboard

## ✅ STATUS: SELESAI - SIAP TESTING

---

## 🎯 APA YANG SUDAH DIBUAT

### **FASE 1: Firestore Collection Setup**
- ✅ Collection baru: `layanan` 
- ✅ Structure setiap dokumen:
  ```json
  {
    "title": "Surat Keterangan",
    "description": "Deskripsi layanan...",
    "icon": "document",
    "items": ["Item 1", "Item 2", "Item 3", "Item 4"],
    "createdAt": timestamp,
    "updatedAt": timestamp
  }
  ```

### **FASE 2: Admin Page - Kelola Layanan**
- ✅ Path: `/admin/layanan-manage`
- ✅ Fitur:
  - ✅ Tampilkan semua layanan dalam tabel
  - ✅ Cari layanan (search by title)
  - ✅ Tambah layanan baru (modal form)
  - ✅ Edit layanan yang sudah ada
  - ✅ Hapus layanan
  - ✅ Drag-and-drop items (add/remove sub-items)
  - ✅ Pilih icon dari 6 pilihan (document, user, home, building, users, clipboard)
  - ✅ Real-time update ke Firestore

### **FASE 3: Halaman Publik - Dynamic Layanan**
- ✅ Path: `/layanan`
- ✅ Perubahan:
  - ✅ Baca data dari Firestore collection `layanan`
  - ✅ Fallback ke default 6 layanan jika belum ada di Firestore
  - ✅ Real-time update saat admin ubah
  - ✅ Tetap tampil dengan form pengajuan online

### **FASE 4: Logging & Debugging**
- ✅ Console logging di halaman admin saat save
- ✅ Console logging di halaman publik saat load
- ✅ Monitor di browser console (F12)

---

## 📝 INSTRUKSI TESTING

### **STEP 1: Jalankan Aplikasi**
```bash
cd "C:\Users\sania\WEB DESA SEMBON"
npm run dev
```

Akses: `http://localhost:5173`

---

### **STEP 2: Login sebagai Admin**
1. Buka: `http://localhost:5173/login`
2. Pilih **Admin**
3. Masukkan email & password admin
4. Klik **Masuk ke Dashboard**

---

### **STEP 3: Akses Halaman Kelola Layanan**
1. Dari dashboard, di sidebar klik **Kelola Layanan**
   - ATAU buka langsung: `http://localhost:5173/admin/layanan-manage`

2. Di halaman ini Anda akan lihat:
   - ✅ Statistik (Total Layanan, Total Sub-Items)
   - ✅ Search box untuk cari layanan
   - ✅ Tabel dengan 4 kolom: Judul | Icon | Items | Aksi
   - ✅ Tombol **"Tambah Layanan"** di atas kanan

---

### **STEP 4: Tambah Layanan Baru**
1. Klik tombol **"Tambah Layanan"**
2. Modal form terbuka, isi:
   - **Judul**: "Test Layanan 1"
   - **Deskripsi**: "Ini adalah layanan untuk testing"
   - **Icon**: Pilih "document"
   - **Sub-Items**: Tambah 3 item
     - Ketik "Item 1", tekan Enter
     - Ketik "Item 2", tekan Enter
     - Ketik "Item 3", tekan Enter
3. Klik **"Tambah Layanan"**
4. Alert: "Layanan berhasil ditambahkan."
5. **Lihat Console (F12)** → harus ada log:
   ```
   📤 [Admin] Data disimpan...
   ✅ Layanan berhasil ditambahkan
   ```

---

### **STEP 5: Verifikasi di Halaman Publik**
1. Buka tab baru: `http://localhost:5173/layanan`
2. **Scroll ke atas** ke section "Layanan yang Tersedia di Desa Sembon"
3. **Lihat Console (F12)** → harus ada log:
   ```
   📦 [Layanan Page] Loading: false
   📦 [Layanan Page] Data dari Firestore: [{title: "Test Layanan 1", ...}, ...]
   ```
4. **Lihat halaman** → apakah "Test Layanan 1" muncul di grid?
   - Jika **YA** ✅ → Fitur bekerja!
   - Jika **TIDAK** ❌ → Cek console untuk error

---

### **STEP 6: Edit Layanan**
1. Kembali ke `/admin/layanan-manage`
2. Di tabel, cari "Test Layanan 1"
3. Klik tombol **"Edit"**
4. Modal terbuka dengan data terisi
5. Ubah:
   - **Judul**: Ubah jadi "Test Layanan 1 - UPDATED"
   - **Tambah item baru**: "Item 4"
6. Klik **"Simpan Perubahan"**
7. Alert: "Layanan berhasil diperbarui."
8. Refresh halaman publik → apakah judul & item terupdate?

---

### **STEP 7: Hapus Layanan**
1. Di `/admin/layanan-manage`, cari "Test Layanan 1"
2. Klik tombol **"Hapus"**
3. Konfirmasi: "Apakah yakin ingin menghapus?"
4. Klik **"OK"**
5. Alert: "Layanan berhasil dihapus."
6. Refresh halaman publik → apakah hilang dari grid?

---

## 🔍 TROUBLESHOOTING

| Gejala | Penyebab | Solusi |
|--------|---------|--------|
| Form tidak bisa disimpan | Validasi error | Pastikan judul & minimal 1 item diisi |
| Layanan tidak muncul di publik | Data belum tersimpan di Firestore | Cek console admin saat save |
| Tetap menampilkan default 6 | Belum ada data di collection `layanan` | Tambah minimal 1 layanan baru dari admin |
| Console error | Missing dependency | Pastikan sudah `npm install` |
| Build error | Syntax error | Jalankan `npm run lint` untuk cek |

---

## 📂 FILE YANG DIBUAT/DIUBAH

### **File Baru:**
- `src/pages/admin/layanan-manage.jsx` - Admin page CRUD layanan

### **File Yang Dimodifikasi:**
- `src/App.jsx` - Tambah route `/admin/layanan-manage`
- `src/pages/layanan.jsx` - Ubah dari hardcode ke Firestore dynamic

---

## 🚀 LANGKAH SELANJUTNYA (Optional)

Jika sudah testing berhasil, bisa ditambah:

1. **Bulk Import** - Upload CSV layanan
2. **Reorder** - Drag-drop untuk ubah urutan layanan
3. **Archive** - Hide layanan tanpa hapus
4. **Category** - Group layanan per kategori
5. **Analytics** - Statistik pengajuan per layanan

---

## 📞 CATATAN

- Collection `layanan` akan otomatis dibuat saat pertama kali admin save
- Data lama (hardcoded) tetap ada sebagai fallback
- Jika ingin pre-populate, admin harus tambah manual dari dashboard
- Semua perubahan real-time (tidak perlu refresh halaman publik)

---

## ✨ READY TO GO!

Tinggal run:
```bash
npm run dev
```

Dan mulai testing! 🎉

Kirim ke saya:
- Screenshot admin page saat tambah layanan
- Screenshot halaman publik setelah layanan terupdate
- Screenshot console log
- Lapor apakah berhasil atau ada error

