# Laporan: Berita Admin Tidak Muncul di Dashboard User

## Masalah
Ketika admin menambahkan berita melalui `/admin/beritaadmin`, berita tersebut tidak muncul di halaman user (`/home` dan `/berita`).

## Akar Penyebab

### 1. Status Default "Draft"
- **File**: `src/pages/admin/beritaadmin.jsx` (line 103)
- **Kode**: 
  ```javascript
  const [form, setForm] = useState({
    judul: "",
    kategori: "Pemerintahan",
    tanggal: "",
    status: "Draft",  // ← DEFAULT STATUS
    penulis: "Admin Desa",
    isi: "",
    gambar: "",
  });
  ```

### 2. Firestore Security Rules Membatasi Akses
- **File**: `firestore.rules` (line 61-64)
- **Kode**:
  ```firestore
  match /berita/{beritaId} {
    allow get, list: if resource.data.status == 'Dipublikasikan' || isStaff();
    allow create, update, delete: if isAdmin();
  }
  ```
- **Penjelasan**: User publik (bukan staff) hanya bisa membaca berita dengan status `"Dipublikasikan"`

### 3. Query di Halaman User Hanya Minta Berita Dipublikasikan
- **File**: `src/pages/home.jsx` (line 13) dan `src/pages/berita.jsx` (line 11)
- **Kode**:
  ```javascript
  const publishedFilter = useMemo(() => [where("status", "==", "Dipublikasikan")], []);
  const { data: berita } = useFirestoreCollection("berita", "createdAt", publishedFilter);
  ```

## Alur Masalah

```
Admin membuat berita
    ↓
Form punya status default = "Draft"
    ↓
Admin klik "Tambah Berita" tanpa mengubah status
    ↓
Berita disimpan dengan status = "Draft"
    ↓
User mencoba buka /home atau /berita
    ↓
Query mencari berita dengan status = "Dipublikasikan"
    ↓
Berita dengan status "Draft" TIDAK MUNCUL
```

## Solusi

### Opsi 1: Admin Harus Mengubah Status (Rekomendasi)
Admin perlu **secara sengaja** mengubah status dari "Draft" menjadi "Dipublikasikan" agar berita tampil di halaman user.

**Langkah-langkah**:
1. Admin login ke `/admin/beritaadmin`
2. Klik "Tambah Berita"
3. **Isi semua field berita** (Judul, Kategori, Tanggal, Penulis, Isi, Foto)
4. **Ubah Status dari "Draft" ke "Dipublikasikan"** ← PENTING
5. Klik "Tambah Berita"

### Opsi 2: Ubah Default Status ke "Dipublikasikan"
Jika ingin semua berita baru otomatis tampil (tanpa perlu ubah status manual), ubah default status:

**File**: `src/pages/admin/beritaadmin.jsx` line 101-107

**Dari**:
```javascript
status: "Draft",
```

**Ke**:
```javascript
status: "Dipublikasikan",
```

**Catatan**: Opsi ini menghilangkan draft workflow. Tidak disarankan jika admin ingin draft berita sebelum publish.

### Opsi 3: Tambah UI Reminder untuk Admin
Tambahkan pesan di form admin agar admin tahu harus mengubah status. Ini membantu UX agar tidak lupa.

## Rekomendasi

**Pilih Opsi 1** (Admin mengubah status) dengan tambahan:
- Pastikan instruksi di admin jelas
- Tambah warning/info di form bahwa berita hanya muncul kalau status "Dipublikasikan"

## Testing

Untuk memverifikasi masalah sudah teratasi:

1. **Login sebagai admin**: `/admin/beritaadmin`
2. **Buat berita baru** dengan status **"Dipublikasikan"**
3. **Buka tab baru** → `/home`
4. **Verifikasi**: Berita harus muncul di section "Berita Terbaru"
5. **Buka** `/berita` → Berita harus terlihat di daftar lengkap

Jika berita dengan status "Draft" tidak muncul, sistem bekerja dengan benar ✓

---

**Status**: Masalah teridentifikasi  
**Tingkat Urgensi**: Rendah (bukan bug, tapi user workflow yang perlu dipahami)  
**Solusi**: Update dokumentasi atau ubah default status sesuai kebutuhan
