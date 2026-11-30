# Panduan Debugging: Berita Tidak Muncul di Website Desa

Saya sudah tambahkan debug logging. Ikuti langkah ini untuk cari tahu apa masalahnya:

## Langkah 1: Cek Browser Console

1. Buka website Desa Sembon → `/home`
2. Tekan **F12** (buka Developer Tools)
3. Ke tab **Console**
4. Cari pesan warning yang dimulai dengan `⚠️ TIDAK ADA BERITA DIPUBLIKASIKAN`
5. **Copy semua informasi yang ditampilkan** dan beritahu apa isinya

Contoh output yang akan terlihat:
```
⚠️ TIDAK ADA BERITA DIPUBLIKASIKAN {
  totalBerita: 0,
  filter: "status == 'Dipublikasikan'",
  error: "...",
  berita: []
}
```

## Langkah 2: Cek Firestore Console

1. Buka **Firebase Console** → https://console.firebase.google.com/
2. Pilih project Desa Sembon
3. Ke **Firestore Database**
4. Klik collection **"berita"**
5. Lihat daftar berita yang ada
6. **Klik satu berita yang Anda buat** (yang paling baru)
7. **Lihat field "status"** - apa valuenya? 
8. **Screenshot atau catat** semua field yang ada:
   - `id`
   - `judul`
   - `status` ← PENTING
   - `kategori`
   - `tanggal`
   - `isi`
   - `gambar`
   - `penulis`
   - `createdAt`

## Langkah 3: Perhatikan Typo/Spasi

Status harus **persis** seperti ini (case-sensitive):
- ✓ `Dipublikasikan` (dengan D besar)
- ✗ `dipublikasikan` (salah - d kecil)
- ✗ `Dipublikasikan ` (salah - ada spasi di belakang)
- ✗ `DipublikasikanX` (salah - ada karakter tambahan)

## Langkah 4: Cek Firestore Rules

Buka Firebase Console → Firestore → **Rules** tab

Pastikan ada baris ini:
```
allow get, list: if resource.data.status == 'Dipublikasikan' || isStaff();
```

## Informasi yang Perlu Diberikan

Setelah melakukan debugging, beritahu saya:

1. **Console warning apa yang muncul?** (copy dari step 1)
2. **Field "status" di Firestore berisi apa?** (dari step 2)
3. **Ada berita berapa total di collection "berita"?**
4. **Apakah Anda sudah buat berita dengan status "Dipublikasikan"?**
5. **Apakah ada error message di console browser?**

---

**Contoh skenario yang mungkin:**

### Skenario A: Status tidak tersimpan sebagai "Dipublikasikan"
- Berita tersimpan tapi statusnya masih "Draft"
- Solusi: Edit berita, ubah status ke "Dipublikasikan"

### Skenario B: Ada typo di status
- Status disimpan sebagai "dipublikasikan" (d kecil) atau "Dipublikasikan " (ada spasi)
- Solusi: Edit di Firestore console atau re-create berita dengan status benar

### Skenario C: Permission denied
- Berita tidak bisa disimpan sama sekali
- Akan ada error di console: "PERMISSION_DENIED"
- Solusi: Cek apakah Anda logout atau Firestore rules bermasalah

### Skenario D: Query tidak berfungsi
- Berita tersimpan benar tapi query tidak menangkapnya
- Solusi: Cek Firestore rules dan composite indexes

---

**Silakan lakukan debugging dan beritahu hasilnya!**
