# DIAGNOSA LENGKAP: BERITA TIDAK MUNCUL DI WEBSITE

## Status Sekarang
- ✓ Firebase terhubung dengan benar (project: website-desa-sembon)
- ✓ Firestore rules sudah benar
- ✓ Query frontend sudah benar
- ✓ Debug logging sudah ditambahkan

## Penyebab Kemungkinan

### 1️⃣ PALING MUNGKIN: Status tidak tersimpan benar
**Gejala**: Form menunjukkan "Dipublikasikan" tapi di Firestore statusnya "Draft" atau ada typo

**Cek**:
- Buka Firebase Console → Firestore → collection "berita"
- Klik berita yang Anda buat
- Lihat field `status` - apa valuenya?

**Kalau masalah**: Nilai status tidak persis sama "Dipublikasikan"
- Bisa jadi: `"Draft"`, `"dipublikasikan"` (d kecil), `"Dipublikasikan "` (spasi), dll

**Solusi**: Edit berita di Firestore console, ubah status field ke: `Dipublikasikan`

---

### 2️⃣ MUNGKIN: Query filter tidak match
**Gejala**: Berita tersimpan benar tapi console warning: "⚠️ TIDAK ADA BERITA DIPUBLIKASIKAN"

**Penyebab**: 
- Composite index belum di-create
- Atau perlu refresh page/clear cache

**Solusi**:
```
1. Buka Browser Console (F12)
2. Cari link "Create index" (jika ada)
3. Klik dan tunggu Firebase membuat index
4. Refresh page (Ctrl+R)
```

---

### 3️⃣ KURANG MUNGKIN: Permission denied saat simpan
**Gejala**: Ada error di browser console: "PERMISSION_DENIED"

**Penyebab**: 
- Tidak login sebagai admin
- Atau Firestore rules block operation

**Solusi**:
```
1. Cek apakah Anda sudah login sebagai admin
2. Lihat error message di console (F12)
3. Share error message untuk debug lebih lanjut
```

---

## ⚙️ INSTRUKSI DEBUG LENGKAP

### STEP 1: Ambil Debug Info dari Browser
```
1. Buka http://localhost:5173/home (atau production URL)
2. Tekan F12 (buka Developer Tools)
3. Tab → Console
4. Cari warning "⚠️"
5. Copy SEMUA output (Ctrl+A, Ctrl+C)
```

### STEP 2: Cek Firebase Console
```
1. Buka https://console.firebase.google.com/
2. Pilih project "website-desa-sembon"
3. Firestore Database → Collection "berita"
4. Klik berita paling baru
5. Screenshot atau catat nilai field:
   - status: ?
   - judul: ?
   - kategori: ?
   - tanggal: ?
```

### STEP 3: Cek Berita yang Ada
```
Di Firebase Firestore collection "berita":
- Total berita: ? (berapa document?)
- Berita dengan status "Dipublikasikan": ? (berapa?)
- Berita dengan status "Draft": ? (berapa?)
```

---

## 📋 CHECKLIST YANG PERLU DIBERIKAN

Setelah debugging, beritahu saya:

- [ ] Console warning apa yang muncul? (copy-paste output)
- [ ] Field `status` di Firestore berisi apa? (copy valuenya)
- [ ] Total berita di Firestore: ___
- [ ] Berita dengan status "Dipublikasikan": ___
- [ ] Berita dengan status "Draft": ___
- [ ] Ada error message di console? Apa?
- [ ] Apakah Anda login sebagai admin saat buat berita?
- [ ] Saat klik "Tambah Berita", apakah ada alert sukses?

---

## 🚀 QUICK FIX JIKA SUDAH TAHU MASALAHNYA

**Jika status di Firestore bukan "Dipublikasikan":**
```
1. Firebase Console → Firestore → collection "berita"
2. Klik berita yang bermasalah
3. Edit field "status"
4. Ubah nilai ke: Dipublikasikan (persis seperti ini, no typo!)
5. Klik Save
6. Tunggu 2-3 detik
7. Refresh website - berita seharusnya muncul
```

---

## 📞 SIAP UNTUK NEXT STEP

Saya sudah siapkan debug logging. Sekarang Anda tinggal:
1. Run debugging sesuai instruksi di atas
2. Kumpulkan informasi (console output + Firebase screenshot)
3. Beritahu saya hasilnya
4. Saya akan langsung identifikasi root cause dan fix

**Jangan ragu untuk share informasi detail - semakin detail semakin cepat fix! 🔧**
