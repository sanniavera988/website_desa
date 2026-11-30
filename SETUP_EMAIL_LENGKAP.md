# 📧 Setup Email Notifications - Panduan Lengkap

## ⚠️ Masalah: Email Tidak Terkirim

Pesan balasan dari admin **TIDAK TERKIRIM** karena:
- ❌ Cloud Functions belum di-deploy
- ❌ Environment variables belum di-set
- ❌ Google App Password belum di-setup

---

## ✅ Solusi: 3 Langkah Setup

### LANGKAH 1: Setup Google App Password

**Tujuan:** Dapatkan password khusus untuk Gmail dari Cloud Functions

**Langkah-langkah:**

1. Buka akun Google Anda: https://myaccount.google.com

2. Klik **Security** (Keamanan) di menu kiri
   
3. Scroll ke bawah dan temukan **App passwords**
   - Jika tidak ada, Anda perlu enable 2-Step Verification dulu:
     - Klik "2-Step Verification"
     - Ikuti instruksi untuk setup

4. Klik **App passwords**

5. Pilih:
   - **App:** Mail
   - **Device:** Windows Computer (atau device Anda)

6. Klik **Generate**

7. **COPY** password yang muncul (16 karakter)
   ```
   Contoh: abcd efgh ijkl mnop
   ```

8. **Simpan password ini di tempat aman** (akan digunakan di langkah 2)

---

### LANGKAH 2: Set Environment Variables di Firebase Console

**Tujuan:** Simpan email & password di Firebase untuk Cloud Functions

**Langkah-langkah:**

1. Buka **Firebase Console**: https://console.firebase.google.com

2. Pilih project Anda (WEB DESA SEMBON)

3. Di menu kiri, klik **Build** → **Functions**

4. Klik tab **Runtime settings**

5. Scroll ke bagian **Runtime environment variables**

6. Klik **Add environment variable** atau **Edit**

7. Tambahkan 3 variable:

   **Variable 1:**
   - Name: `EMAIL_USER`
   - Value: `your-email@gmail.com` (ganti dengan email Gmail Anda)

   **Variable 2:**
   - Name: `EMAIL_PASSWORD`
   - Value: `abcd efgh ijkl mnop` (paste password dari langkah 1)

   **Variable 3:**
   - Name: `WEBSITE_URL`
   - Value: `https://desasembon.go.id` (atau URL website Anda)

8. Klik **Save** atau **Update**

9. **Tunggu** sampai berhasil disimpan (bisa 1-2 menit)

---

### LANGKAH 3: Deploy Cloud Functions

**Tujuan:** Deploy functions ke Firebase agar email notifications berjalan

**Langkah-langkah:**

1. Buka **Terminal** atau **Command Prompt**

2. Masuk ke folder project:
   ```bash
   cd "C:/Users/sania/WEB DESA SEMBON"
   ```

3. Masuk ke folder functions:
   ```bash
   cd functions
   ```

4. Install dependencies:
   ```bash
   npm install
   ```
   
   Tunggu sampai selesai (bisa 2-5 menit)

5. Kembali ke folder utama:
   ```bash
   cd ..
   ```

6. Deploy Cloud Functions:
   ```bash
   firebase deploy --only functions
   ```
   
   **Output yang benar:**
   ```
   ✔ functions[sendMessageReceivedEmail]: Successful create operation.
   ✔ functions[sendReplyNotificationEmail]: Successful create operation.
   
   Functions deploy complete!
   ```

   Tunggu sampai selesai (bisa 2-3 menit)

7. **SELESAI!** Cloud Functions sudah di-deploy.

---

## ✅ Testing: Verifikasi Email Berjalan

Setelah semua 3 langkah selesai, test dengan:

### Test 1: Email Konfirmasi Penerimaan Pesan

1. Buka website: `http://localhost:5173/kontak` (atau URL production)

2. Isi form dengan data:
   - Nama: Anda
   - Email: your-email@gmail.com (email asli Anda)
   - Subjek: Test Pesan
   - Pesan: Ini adalah test pesan

3. Klik **Kirim Pesan**

4. **Tunggu 30 detik** dan cek email Gmail Anda

5. Cari email dengan subject: `Konfirmasi: Pesan Anda Telah Diterima`

   **Email Anda menerima?** ✅ Berarti setup email bekerja!

### Test 2: Email Notifikasi Balasan

1. Buka Admin Dashboard: `/admin/pesanwargaadmin`

2. Klik pesan test yang tadi dibuat

3. Di popup modal, tulis balasan:
   ```
   Terima kasih sudah menghubungi kami. Pesan Anda sudah kami terima dan akan diproses.
   ```

4. Klik **Kirim Balasan**

5. **Tunggu 30 detik** dan cek email Gmail Anda

6. Cari email dengan subject: `Balasan: Test Pesan`

   **Email Anda menerima?** ✅ Berarti email notifications 100% berjalan!

### Test 3: Halaman Tracking Pesan

1. Buka `/tracking-pesan`

2. Masukkan email yang Anda gunakan untuk test

3. Klik **Cari**

4. Verifikasi:
   - ✅ Pesan test tampil
   - ✅ Balasan tampil dengan isi yang Anda kirim
   - ✅ Status berubah menjadi "Dibalas"

---

## 🆘 Troubleshooting

### Email Tidak Terkirim?

**Solusi:**

1. **Cek Firebase Cloud Functions Logs:**
   - Firebase Console → Functions → Log
   - Lihat error message apa

2. **Cek Environment Variables:**
   - Pastikan EMAIL_USER dan EMAIL_PASSWORD sudah benar
   - Jangan ada spasi di awal/akhir

3. **Google App Password:**
   - Pastikan password sudah di-copy dengan benar (16 karakter)
   - Tidak boleh ada spasi yang hilang

4. **Gmail Security:**
   - Pastikan 2-Step Verification sudah aktif
   - Pastikan "Less secure app access" sudah diallow (jika ada)

5. **Deploy ulang:**
   ```bash
   firebase deploy --only functions
   ```

### Masih tidak terkirim?

Kirim pesan email dengan:
- Screenshot error dari Firebase Logs
- Email yang Anda gunakan
- Kapan terakhir kali Anda deploy functions

---

## 📊 Ringkasan

Setelah 3 langkah ini:

✅ **Email konfirmasi** akan terkirim otomatis saat warga kirim pesan
✅ **Email notifikasi balasan** akan terkirim otomatis saat admin reply
✅ **Warga bisa lihat balasan** di halaman `/tracking-pesan`
✅ **Sistem 100% berfungsi**

---

## 📝 Quick Reference

```
Environment Variables:
- EMAIL_USER: your-email@gmail.com
- EMAIL_PASSWORD: 16-char-app-password
- WEBSITE_URL: https://desasembon.go.id

Cloud Functions:
- sendMessageReceivedEmail (trigger: onCreate pesan)
- sendReplyNotificationEmail (trigger: onUpdate replies)

Routes:
- /kontak: Form kirim pesan
- /admin/pesanwargaadmin: Admin reply
- /tracking-pesan: Warga lihat balasan
```

---

## ✨ Done!

Selesai! Email notifications sudah berjalan dan warga akan menerima email balasan dari admin. 🎉
