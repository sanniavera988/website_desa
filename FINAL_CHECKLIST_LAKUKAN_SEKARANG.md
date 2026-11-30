# ✅ FINAL CHECKLIST - LAKUKAN SEKARANG

## LANGKAH 1: BUKA CONSOLE (1 menit)

```
1. Buka browser → admin dashboard
2. URL: /admin/beritaadmin
3. Tekan: F12 (keyboard)
4. Panel muncul di bawah
5. Klik tab: "Console"
```

## LANGKAH 2: BUAT BERITA TEST (2 menit)

```
1. Di admin form, klik "Tambah Berita"
2. Isi form:
   - Judul: "TEST BERITA 001"
   - Kategori: Pilih salah satu
   - Tanggal: Hari ini
   - Status: ⚠️ UBAH KE "Dipublikasikan" (PENTING!)
   - Penulis: Biarkan
   - Isi: "Ini test berita"
3. Klik "Tambah Berita"
4. TUNGGU alert sukses
```

## LANGKAH 3: CEK CONSOLE (1 menit)

```
1. Lihat Console (panel bawah)
2. Cari baris yang dimulai dengan "📝 DEBUG:"
3. Tulis/screenshot: Apa nilai field "status" di sana?
   
Expected: status: "Dipublikasikan"
```

**CATAT HASILNYA:**
```
Status value: "___"
```

## LANGKAH 4: CEK FIREBASE (1 menit)

```
1. Buka: https://console.firebase.google.com/
2. Project: website-desa-sembon
3. Firestore Database
4. Collection: berita
5. Klik berita terbaru (yang baru Anda buat tadi)
6. Lihat field "status" - apa nilainya?

CATAT HASILNYA:
Status di Firebase: "___"
```

## LANGKAH 5: CEK WEBSITE (1 menit)

```
1. Buka URL: /home (atau /berita)
2. Cari section "Berita Terbaru"
3. Apakah berita "TEST BERITA 001" ada?

CATAT HASILNYA:
Berita muncul? YES / NO
```

## LANGKAH 6: REPORT KE SAYA

**Dengan format ini:**

```
=== REPORT DEBUGGING ===

1. Status di Console (dari langkah 3):
   "???"

2. Status di Firebase (dari langkah 4):
   "???"

3. Berita muncul di /home? (dari langkah 5):
   YES / NO

4. Judul berita:
   "TEST BERITA 001"
```

---

## 🎯 BERDASARKAN HASIL, SAYA AKAN TAHU:

### Jika Status Console = Status Firebase = "Dipublikasikan" ✓
```
Tapi berita tidak muncul di /home
→ Ada code-side issue
→ Saya akan fix src/pages/home.jsx
```

### Jika Status ≠ "Dipublikasikan"
```
→ Data tidak tersimpan dengan benar
→ Edit di Firebase atau re-create berita
```

### Jika Total Berita = 0
```
→ Berita tidak tersimpan
→ Cek error di console
```

---

## ⏱️ TOTAL WAKTU: 5-10 MENIT

| Langkah | Waktu |
|---------|-------|
| 1. Buka Console | 1 min |
| 2. Buat berita | 2 min |
| 3. Cek Console | 1 min |
| 4. Cek Firebase | 1 min |
| 5. Cek Website | 1 min |
| **Total** | **~6 min** |

---

## 🚀 ACTION NOW

**Silakan lakukan 6 langkah di atas sekarang dan report hasil-nya ke saya!**

Dengan data itu, saya bisa langsung:
- Identify root cause
- Implement fix
- Verify solution

✅ Semuanya siap, tinggal eksekusi testing! 💪

---

## 📞 JIKA ADA YANG BINGUNG:

1. Bagian mana yang tidak jelas?
2. Stuck di mana?
3. Tidak tahu apa yang dikatakan "status field"?

**Tanya langsung - saya siap bantu clarify!**

---

**Let's go! Lakukan testing sekarang dan report hasilnya.** 🎯
