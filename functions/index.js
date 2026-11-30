const functions = require("firebase-functions");
const admin = require("firebase-admin");
const nodemailer = require("nodemailer");

admin.initializeApp();
const db = admin.firestore();

// Konfigurasi email (ganti dengan email & password Anda)
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER || "your-email@gmail.com",
    pass: process.env.EMAIL_PASSWORD || "your-app-password",
  },
});

/**
 * Cloud Function untuk mengirim email notifikasi
 * Dipicu ketika ada reply baru di collection pesan
 */
exports.sendReplyNotificationEmail = functions.firestore
  .document("pesan/{pesanId}")
  .onUpdate(async (change, context) => {
    const before = change.before.data();
    const after = change.after.data();

    // Cek apakah ada reply baru
    const beforeRepliesCount = (before.replies || []).length;
    const afterRepliesCount = (after.replies || []).length;

    if (afterRepliesCount <= beforeRepliesCount) {
      // Tidak ada reply baru
      return null;
    }

    // Ambil reply terakhir
    const lastReply = after.replies[afterRepliesCount - 1];
    const pesanEmail = after.email;
    const pesanSubjek = after.subjek;
    const pesanNama = after.nama;

    // Siapkan konten email
    const emailContent = `
      <h2>Balasan untuk Pesan Anda</h2>
      <p>Hai ${pesanNama},</p>
      <p>Pesan Anda dengan subjek "<strong>${pesanSubjek}</strong>" telah mendapat balasan dari Pemerintah Desa Sembon.</p>
      
      <hr style="margin: 20px 0;">
      
      <h3>Balasan:</h3>
      <p style="background-color: #f0f9ff; padding: 15px; border-left: 4px solid #3b82f6; border-radius: 4px;">
        ${lastReply.teks.replace(/\n/g, "<br>")}
      </p>
      
      <p style="margin-top: 20px; font-size: 12px; color: #666;">
        <strong>Dikirim oleh:</strong> ${lastReply.dari}<br>
        <strong>Tanggal:</strong> ${new Date(lastReply.createdAt).toLocaleString("id-ID")}
      </p>
      
      <hr style="margin: 20px 0;">
      
      <p>
        <a href="${process.env.WEBSITE_URL || "https://desasembon.go.id"}/tracking-pesan" 
           style="display: inline-block; padding: 10px 20px; background-color: #3b82f6; color: white; text-decoration: none; border-radius: 4px;">
          Lihat Balasan Lengkap
        </a>
      </p>
      
      <p style="margin-top: 30px; font-size: 12px; color: #999;">
        Email ini dikirim otomatis oleh sistem Desa Sembon. Jangan balas email ini.
      </p>
    `;

    try {
      await transporter.sendMail({
        from: process.env.EMAIL_USER || "noreply@desasembon.go.id",
        to: pesanEmail,
        subject: `Balasan: ${pesanSubjek}`,
        html: emailContent,
        replyTo: process.env.EMAIL_USER || "admin@desasembon.go.id",
      });

      console.log(`✅ Email notifikasi berhasil dikirim ke ${pesanEmail}`);
      return null;
    } catch (error) {
      console.error(`❌ Gagal mengirim email ke ${pesanEmail}:`, error);
      // Jangan throw error, hanya log
      return null;
    }
  });

/**
 * Cloud Function untuk mengirim email ketika pesan baru diterima
 * (Optional - untuk konfirmasi penerimaan pesan)
 */
exports.sendMessageReceivedEmail = functions.firestore
  .document("pesan/{pesanId}")
  .onCreate(async (snap, context) => {
    const pesanData = snap.data();
    const pesanEmail = pesanData.email;
    const pesanNama = pesanData.nama;
    const pesanSubjek = pesanData.subjek;

    const emailContent = `
      <h2>Pesan Anda Telah Diterima</h2>
      <p>Hai ${pesanNama},</p>
      <p>Terima kasih telah menghubungi Pemerintah Desa Sembon. Pesan Anda dengan subjek "<strong>${pesanSubjek}</strong>" telah kami terima.</p>
      
      <p>Tim kami akan segera memproses pesan Anda dan memberikan balasan dalam 1-3 hari kerja.</p>
      
      <p style="margin-top: 20px; background-color: #f0fdf4; padding: 15px; border-left: 4px solid #10b981; border-radius: 4px;">
        Anda bisa melacak status pesan Anda di: 
        <a href="${process.env.WEBSITE_URL || "https://desasembon.go.id"}/tracking-pesan" 
           style="color: #3b82f6; text-decoration: none;">Halaman Tracking Pesan</a>
      </p>
      
      <p style="margin-top: 20px; font-size: 12px; color: #999;">
        Email ini dikirim otomatis oleh sistem Desa Sembon. Jangan balas email ini.
      </p>
    `;

    try {
      await transporter.sendMail({
        from: process.env.EMAIL_USER || "noreply@desasembon.go.id",
        to: pesanEmail,
        subject: `Konfirmasi: Pesan Anda Telah Diterima`,
        html: emailContent,
        replyTo: process.env.EMAIL_USER || "admin@desasembon.go.id",
      });

      console.log(`✅ Email konfirmasi berhasil dikirim ke ${pesanEmail}`);
      return null;
    } catch (error) {
      console.error(`❌ Gagal mengirim email konfirmasi ke ${pesanEmail}:`, error);
      return null;
    }
  });
