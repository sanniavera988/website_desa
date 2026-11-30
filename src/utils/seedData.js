import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";

// Data sample untuk profil desa
export const sampleProfilDesa = {
  namaDesa: "Desa Sembon",
  kecamatan: "Kecamatan Karangampel",
  kabupaten: "Kabupaten Indramayu",
  provinsi: "Jawa Barat",
  kodePos: "45252",
  alamat: "Jl. Raya Sembon No. 1, Desa Sembon, Kec. Karangampel, Kabupaten Indramayu, Jawa Barat 45252",
  telepon: "(0234) 275-XXX",
  email: "desasembon@example.com",
  website: "www.desasembon.go.id",
  kepalaDesa: "Bapak H. Syaiful Anwar, S.Pd",
  jabatan: "Kepala Desa",
  visi: "Terwujudnya Desa Sembon yang maju, sejahtera, dan berkelanjutan dengan mengedepankan nilai-nilai gotong royong dan kemanusiaan.",
  misi: `1. Meningkatkan kualitas pendidikan dan kesehatan masyarakat desa
2. Mengembangkan ekonomi kerakyatan melalui usaha mikro dan pertanian berkelanjutan
3. Membangun infrastruktur dasar yang mendukung pembangunan desa
4. Memperkuat nilai-nilai budaya lokal dan gotong royong
5. Menerapkan tata kelola pemerintahan yang transparan dan akuntabel`,
  sejarah: `Desa Sembon memiliki sejarah panjang sebagai komunitas agraris yang kuat. Pada awalnya, desa ini adalah bagian dari wilayah Kerajaan Sunda Nusantara. Masyarakat Desa Sembon telah mengembangkan sistem irigasi yang canggih untuk mengairi sawah-sawah produktif di daerah ini.

Sejak zaman penjajahan Belanda hingga masa kemerdekaan, Desa Sembon terus berkembang dengan tetap mempertahankan nilai-nilai gotong royong dan kekeluargaan. Penduduk desa secara turun-temurun menjaga kelestarian lingkungan dan mengembangkan pertanian sebagai mata pencaharian utama.

Pada era modern, Desa Sembon beradaptasi dengan perkembangan zaman sambil tetap mempertahankan kearifan lokal. Pemerintah desa berupaya meningkatkan kualitas hidup masyarakat melalui berbagai program pembangunan berkelanjutan.`,
  luasWilayah: "15,25 km²",
  jumlahDusun: "5",
  jumlahRW: "12",
  jumlahRT: "48",
  jumlahPenduduk: "8.450",
  jumlahKK: "2.100",
  updatedAt: serverTimestamp()
};

// Data sample untuk perangkat desa
export const samplePerangkatDesa = [
  {
    nama: "H. Syaiful Anwar, S.Pd",
    jabatan: "Kepala Desa",
    foto: null,
    createdAt: serverTimestamp()
  },
  {
    nama: "Siti Nurhaliza",
    jabatan: "Sekretaris Desa",
    foto: null,
    createdAt: serverTimestamp()
  },
  {
    nama: "Imam Sujono",
    jabatan: "Kepala Bagian Keuangan",
    foto: null,
    createdAt: serverTimestamp()
  },
  {
    nama: "Drs. Bambang Sutrisno",
    jabatan: "Kepala Bagian Pembangunan",
    foto: null,
    createdAt: serverTimestamp()
  },
  {
    nama: "Hj. Dwi Retno Murni",
    jabatan: "Kepala Bagian Kesejahteraan",
    foto: null,
    createdAt: serverTimestamp()
  }
];

/**
 * Fungsi untuk menyimpan data sample profil desa ke Firestore
 * Jalankan ini sekali saja untuk membuat data awal
 */
export async function seedProfilDesa() {
  try {
    await setDoc(doc(db, "pengaturan", "profilDesa"), sampleProfilDesa, {
      merge: true
    });
    console.log("✅ Data profil desa berhasil disimpan ke Firestore");
    return true;
  } catch (error) {
    console.error("❌ Gagal menyimpan profil desa:", error);
    return false;
  }
}

/**
 * Fungsi untuk menyimpan data sample perangkat desa ke Firestore
 * Jalankan ini untuk membuat data perangkat desa awal
 */
export async function seedPerangkatDesa() {
  try {
    for (const perangkat of samplePerangkatDesa) {
      const docRef = doc(db, "perangkatDesa", perangkat.jabatan.replace(/\s+/g, "-").toLowerCase());
      await setDoc(docRef, perangkat, { merge: true });
    }
    console.log("✅ Data perangkat desa berhasil disimpan ke Firestore");
    return true;
  } catch (error) {
    console.error("❌ Gagal menyimpan perangkat desa:", error);
    return false;
  }
}

// Data sample untuk user admin dan kades
export const sampleUsers = [
  {
    uid: "", // Will be filled from Firebase Auth
    email: "admin@desasembon.go.id",
    nama: "Admin Desa Sembon",
    role: "admin",
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  },
  {
    uid: "", // Will be filled from Firebase Auth
    email: "kades@desasembon.go.id",
    nama: "H. Syaiful Anwar, S.Pd",
    role: "kades",
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  }
];

/**
 * Fungsi untuk menyimpan data user ke Firestore
 * Catatan: User harus sudah dibuat di Firebase Authentication terlebih dahulu
 * @param {string} uid - User ID dari Firebase Auth
 * @param {object} userData - Data user (email, nama, role)
 */
export async function seedUser(uid, userData) {
  try {
    await setDoc(doc(db, "users", uid), {
      ...userData,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    }, { merge: true });
    console.log(`✅ Data user ${userData.email} berhasil disimpan`);
    return true;
  } catch (error) {
    console.error(`❌ Gagal menyimpan user ${userData.email}:`, error);
    return false;
  }
}

/**
 * Fungsi untuk menjalankan seed semua data
 */
export async function seedAllData() {
  console.log("🌱 Memulai seed data...");
  const profil = await seedProfilDesa();
  const perangkat = await seedPerangkatDesa();
  
  if (profil && perangkat) {
    console.log("✅ Semua data berhasil di-seed!");
    return true;
  } else {
    console.error("❌ Beberapa data gagal di-seed");
    return false;
  }
}
