# CHECKLIST DEBUGGING BERITA TIDAK MUNCUL

## ✓ Sudah Dilakukan
- [x] Tambah debug logging di home.jsx dan berita.jsx
- [x] Build project - BERHASIL (✓ built in 1.31s)
- [x] Periksa Firestore rules - SUDAH BENAR

## → LANGKAH BERIKUTNYA

Sekarang Anda perlu **menjalankan di browser** untuk cek:

### A. Buka Console Browser (F12)
1. **Restart dev server** (atau akses website yang sudah di-build)
2. Ke halaman `/home` atau `/berita`
3. Tekan **F12** → Tab **Console**
4. **Cari warning yang dimulai dengan `⚠️`**
5. **Copy semua output** (termasuk data berita yang ditampilkan)

### B. Cek Firebase Firestore Console
1. Buka https://console.firebase.google.com/
2. Pilih project → Firestore Database
3. Klik collection **"berita"**
4. Lihat **berita paling baru** (yang Anda buat)
5. **Catat/screenshot** field `status` - apa nilainya?

### C. Informasi Penting
Perlu tahu:
- **Berapa total berita di Firestore?**
- **Berapa berita dengan status "Dipublikasikan"?**
- **Apakah status tepat sama "Dipublikasikan" (tanpa typo/spasi)?**

---

## KEMUNGKINAN MASALAH

| Masalah | Gejala | Solusi |
|---------|--------|--------|
| Status = "Draft" | Berita tersimpan tapi tidak muncul | Edit berita, ubah status ke "Dipublikasikan" |
| Status typo/spasi | Console warning: totalBerita 0 | Cek status di Firestore, pastikan persis "Dipublikasikan" |
| Permission denied | Error di console | Cek Firestore rules atau re-login |
| Belum ada berita | Console menampilkan berita: [] | Buat berita baru dengan status "Dipublikasikan" |

---

## NEXT ACTION

**Jalankan debugging dan beritahu:**
1. Screenshot/output dari Console browser (F12)
2. Screenshot dari Firebase Firestore - field status berita
3. Jumlah total berita di Firestore
4. Apakah ada error message?

Setelah dapat informasi ini, saya bisa langsung identifikasi dan fix masalahnya! 🔧
