================================================================================
                    🔧 MASALAH LOGIN ADMIN - SOLUSI LENGKAP
================================================================================

Tanggal: 2026-09-09 07:20 UTC+07:00
Status: MASALAH DIIDENTIFIKASI + SOLUSI DISIAPKAN

================================================================================
                        ❓ MASALAH
================================================================================

"Admin tidak bisa login untuk ke dashboard admin dan dashboard kades"

PENYEBAB:
  ❌ User belum terdaftar di Firebase Authentication
  ❌ User data belum ada di Firestore collection "users"
  ❌ Role (admin/kades) belum tersimpan

HASIL LOGIN SAAT INI:
  ❌ "Akun tidak ditemukan" - jika email tidak ada di Firebase Auth
  ❌ "Password salah" - jika email ada tapi password salah
  ❌ "Akun berhasil login, tetapi data pengguna belum terdaftar" - jika user ada di Auth tapi tidak di Firestore

================================================================================
                        ✅ SOLUSI: 3 LANGKAH
================================================================================

LANGKAH 1: BUAT USER DI FIREBASE AUTHENTICATION
─────────────────────────────────────────────────

1. Buka Firebase Console: console.firebase.google.com
2. Pilih project: WEB DESA SEMBON
3. Menu kiri: Build → Authentication
4. Tab: Users
5. Klik: "Create user" atau tombol "+" biru

6. Buat 2 akun:

   AKUN 1 - ADMIN:
   Email: admin@desasembon.go.id
   Password: Admin@123456
   (Ingat password ini)
   
   AKUN 2 - KEPALA DESA:
   Email: kades@desasembon.go.id
   Password: Kades@123456
   (Ingat password ini)

7. Catat UID untuk masing-masing user
   (Lihat di table Firebase Console)

   Contoh UID: xY7nQ8p3R4vZ9mK2jL5wX1

================================================================================

LANGKAH 2: SIMPAN DATA USER KE FIRESTORE
────────────────────────────────────────

1. Buka Firebase Console
2. Go to: Firestore Database
3. Create Collection: "users" (jika belum ada)

4. Buat 2 documents:

   DOCUMENT 1 - ADMIN:
   Document ID: [UID admin dari step 1]
   Fields:
   - uid: [UID admin]
   - email: admin@desasembon.go.id
   - nama: Admin Desa Sembon
   - role: admin
   - createdAt: [current timestamp]
   - updatedAt: [current timestamp]

   DOCUMENT 2 - KADES:
   Document ID: [UID kades dari step 1]
   Fields:
   - uid: [UID kades]
   - email: kades@desasembon.go.id
   - nama: H. Syaiful Anwar, S.Pd
   - role: kades
   - createdAt: [current timestamp]
   - updatedAt: [current timestamp]

================================================================================

LANGKAH 3: TEST LOGIN
─────────────────────

1. Buka login page: /login
2. Pilih role: Admin atau Kepala Desa
3. Masukkan email & password
4. Klik: "Masuk ke Dashboard"

EXPECTED RESULT:
  ✅ Email: admin@desasembon.go.id
  ✅ Password: Admin@123456
  ✅ Role: Admin
  ✅ Redirect: /admin (Admin Dashboard)

  ✅ Email: kades@desasembon.go.id
  ✅ Password: Kades@123456
  ✅ Role: Kades
  ✅ Redirect: /kades (Kades Dashboard)

================================================================================
                        📸 CARA MANUAL DI FIREBASE CONSOLE
================================================================================

UNTUK MEMBUAT COLLECTION "users" JIKA BELUM ADA:

1. Firebase Console → Firestore Database
2. Klik: "+ Add collection"
3. Collection ID: users
4. Klik: "Next"
5. Add first document:
   - Document ID: [UID admin]
   - Field 1: uid (string) = [UID admin]
   - Field 2: email (string) = admin@desasembon.go.id
   - Field 3: nama (string) = Admin Desa Sembon
   - Field 4: role (string) = admin
   - Field 5: createdAt (timestamp) = [current]
   - Field 6: updatedAt (timestamp) = [current]
6. Klik: "Save"

7. Tambah document baru untuk kades
   - Klik: "+ Add document"
   - Document ID: [UID kades]
   - Repeat fields seperti di atas (ubah data untuk kades)

================================================================================
                        🔑 AKUN YANG SUDAH DISIAPKAN
================================================================================

AKUN ADMIN:
  Email: admin@desasembon.go.id
  Password: Admin@123456
  Role: admin
  Redirect: /admin

AKUN KEPALA DESA:
  Email: kades@desasembon.go.id
  Password: Kades@123456
  Role: kades
  Redirect: /kades

CATATAN:
  • Password di-rekomendasi untuk diubah setelah login pertama
  • Email dan role TIDAK boleh diubah (untuk login)
  • Simpan credentials dengan aman

================================================================================
                        🆘 TROUBLESHOOTING
================================================================================

PROBLEM 1: "Akun tidak ditemukan"

SOLUSI:
  • Check: Email benar di Firebase Auth?
  • Check: Email yang dipakai di login form?
  • Pastikan: Email sudah dibuat di Firebase Authentication
  • Try: Refresh page dan login ulang

PROBLEM 2: "Password salah"

SOLUSI:
  • Check: Password benar?
  • Check: Caps lock aktif?
  • Pastikan: Sama dengan password di Firebase Auth
  • Try: Reset password di Firebase Console

PROBLEM 3: "Akun ini bukan akun Admin/Kepala Desa"

SOLUSI:
  • Check: User data ada di Firestore collection "users"?
  • Check: Field "role" tepat? (admin atau kades)
  • Pastikan: Role di Firestore sesuai dengan pilihan di login form
  • Try: Buat ulang document di Firestore

PROBLEM 4: "Login berhasil tapi tidak redirect ke dashboard"

SOLUSI:
  • Check: Role di Firestore data "admin" atau "kades"?
  • Check: Tidak ada error di console browser
  • Try: Refresh page, atau buka /admin atau /kades manual
  • Check: Browser console (F12) untuk error messages

PROBLEM 5: Lupa password

SOLUSI:
  • Firebase Console → Authentication → Users
  • Cari user
  • Klik "..." (menu) → Delete
  • Buat user baru dengan password baru
  • Update Firestore data

================================================================================
                        💻 ALTERNATIF: SEED LANGSUNG DARI CODE
================================================================================

Jika Anda ingin seed data dari aplikasi (opsional):

1. Buka browser console (F12)
2. Paste code ini:

```javascript
import { seedUser, sampleUsers } from "./utils/seedData.js";

// Ganti UID dengan UID dari Firebase Authentication
const adminUID = "PASTE_ADMIN_UID_HERE";
const kadesUID = "PASTE_KADES_UID_HERE";

// Seed admin
await seedUser(adminUID, {
  email: "admin@desasembon.go.id",
  nama: "Admin Desa Sembon",
  role: "admin"
});

// Seed kades
await seedUser(kadesUID, {
  email: "kades@desasembon.go.id",
  nama: "H. Syaiful Anwar, S.Pd",
  role: "kades"
});

console.log("✅ User data seeded!");
```

ALTERNATIF LEBIH MUDAH:
  • Gunakan Firebase Console UI (langkah di atas)
  • Lebih visual dan tidak perlu code

================================================================================
                        🔍 VERIFIKASI SETUP
================================================================================

CEK 1: Firebase Authentication

  ✅ Buka: Firebase Console → Authentication
  ✅ Lihat: 2 users ada?
     - admin@desasembon.go.id
     - kades@desasembon.go.id
  ✅ Catat: UID untuk masing-masing

CEK 2: Firestore Users Collection

  ✅ Buka: Firestore Database
  ✅ Lihat: Collection "users" ada?
  ✅ Lihat: 2 documents ada?
     - Document ID = admin UID
     - Document ID = kades UID
  ✅ Check: Setiap document punya fields:
     - uid
     - email
     - nama
     - role (admin atau kades)
     - createdAt
     - updatedAt

CEK 3: Login Test

  ✅ Buka: /login
  ✅ Test: Login as Admin
     - Email: admin@desasembon.go.id
     - Password: Admin@123456
     - Should redirect to: /admin ✅
  ✅ Test: Login as Kepala Desa
     - Email: kades@desasembon.go.id
     - Password: Kades@123456
     - Should redirect to: /kades ✅

SEMUA CEK PASS = LOGIN BERHASIL ✅

================================================================================
                        📋 QUICK CHECKLIST
================================================================================

SEBELUM MULAI:
  ☐ Siapkan Firefox Console atau Chrome DevTools
  ☐ Buka Firebase Console
  ☐ Siapkan project WEB DESA SEMBON

LANGKAH 1 - FIREBASE AUTH:
  ☐ Buka: Authentication
  ☐ Create user 1: admin@desasembon.go.id
  ☐ Create user 2: kades@desasembon.go.id
  ☐ Catat: UID untuk admin
  ☐ Catat: UID untuk kades

LANGKAH 2 - FIRESTORE:
  ☐ Buka: Firestore Database
  ☐ Create collection: "users" (jika belum)
  ☐ Add document: admin (dengan UID admin)
  ☐ Add document: kades (dengan UID kades)
  ☐ Fill: semua fields (uid, email, nama, role, timestamps)

LANGKAH 3 - TEST:
  ☐ Buka: /login
  ☐ Test: Admin login
  ☐ Test: Kades login
  ☐ Verify: Redirect bekerja

DONE:
  ☐ Login berhasil ✅
  ☐ Dashboard accessible ✅

================================================================================
                        ✨ SELESAI!
================================================================================

Setelah mengikuti 3 langkah di atas, admin dan kades akan bisa login ke dashboard!

NEXT:
  1. Create users di Firebase Authentication (2 users)
  2. Add user data ke Firestore (2 documents)
  3. Test login di website
  4. Dashboard accessible ✅

Estimasi waktu: 10-15 menit

Ada pertanyaan? Refer ke section TROUBLESHOOTING atau contact support.

================================================================================
