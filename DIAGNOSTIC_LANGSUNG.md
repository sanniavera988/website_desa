# DIAGNOSTIC LANGSUNG - CEK MASALAH BERITA

## 🎯 Masalah: Berita sudah ditambah tapi tidak muncul di website

Anda sudah:
- ✅ Ubah status ke "Dipublikasikan"
- ✅ Alert sukses muncul

Tapi: ❌ Berita tidak muncul di /home atau /berita

---

## 🔧 DIAGNOSTIC CEPAT (5 MENIT)

### STEP 1: Buka Browser Console Admin

```
1. Login ke admin
2. Tekan F12 (Developer Tools)
3. Tab: Console
4. Copy-paste kode ini:

────────────────────────────────────────

async function diagnostic() {
  const {getDocs, collection} = await import('firebase/firestore');
  const {db} = await import('./firebase.js');
  
  const snap = await getDocs(collection(db, 'berita'));
  const data = snap.docs.map(d => ({
    id: d.id,
    judul: d.data().judul,
    status: d.data().status,
    tanggal: d.data().tanggal,
  }));
  
  console.log('Total:', data.length);
  console.log('Published:', data.filter(x => x.status === 'Dipublikasikan').length);
  console.table(data);
  return data;
}

diagnostic();

────────────────────────────────────────

5. Tekan Enter
6. Lihat output di console
```

### STEP 2: Catat Output

Console akan menampilkan:
```
Total: [angka]
Published: [angka]

[Table dengan kolom: id, judul, status, tanggal]
```

**CATAT:**
- Total berita berapa?
- Published berapa?
- Status di table apa valuenya? (harus "Dipublikasikan" persis)

### STEP 3: Screenshot & Report

Screenshot atau copy output, kirim ke saya dengan format:

```
Total berita: ?
Published: ?

Status berita terbaru: "???" 
(Copy persis value dari table, termasuk karakter/spasi)

Judul berita: "???"
```

---

## ⚡ ALTERNATIF JIKA CONSOLE ERROR

### Cek Firebase Console Langsung

```
1. Buka: https://console.firebase.google.com/
2. Pilih project: website-desa-sembon
3. Firestore Database
4. Collection: berita
5. Klik berita paling baru
6. Lihat field "status"
7. Screenshot atau catat valuenya
```

---

## 🔍 KEMUNGKINAN YANG AKAN DITEMUKAN

### Scenario 1: Status = "Dipublikasikan" tapi berita tidak muncul
```
Masalah: Query atau permission issue
Solusi: Saya analisa lebih dalam
```

### Scenario 2: Status ≠ "Dipublikasikan" (misal "Draft" atau typo)
```
Masalah: Data tidak tersimpan dengan benar
Solusi: Edit di Firestore atau re-create berita
```

### Scenario 3: Total = 0
```
Masalah: Berita tidak tersimpan sama sekali
Solusi: Cek error saat tambah berita
```

---

## 🚀 ACTION SEKARANG

1. **Ikuti Step 1-3** (copy-paste console command)
2. **Catat output** dengan jelas
3. **Report ke saya** dengan informasi dari Step 3

Saya akan langsung diagnosa dan give solusi! 💪
