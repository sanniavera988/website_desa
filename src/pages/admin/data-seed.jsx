import { useState } from "react";
import { collection, addDoc, serverTimestamp, doc, setDoc } from "firebase/firestore";
import { db } from "../../firebase";
import { CheckCircleIcon } from "@heroicons/react/24/outline";

function DataSeed() {
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([]);

  const addMessage = (msg, type = "info") => {
    setMessages((prev) => [...prev, { msg, type, id: Date.now() }]);
  };

  const seedProfilDesa = async () => {
    try {
      addMessage("Membuat profil desa...");
      await setDoc(doc(db, "pengaturan", "profilDesa"), {
        namaDesa: "Desa Sembon",
        kecamatan: "Kecamatan Sembon",
        kabupaten: "Kabupaten Tulungagung",
        provinsi: "Jawa Timur",
        kodePos: "66284",
        alamat: "Jl. Raya Desa Sembon, Tulungagung",
        telepon: "0355-XXXXXX",
        email: "desasembon@gmail.com",
        website: "www.desasembon.go.id",
        kepalaDesa: "H. Ahmad Suprianto",
        jabatan: "Kepala Desa",
        luasWilayah: "4,25 km²",
        jumlahDusun: "4",
        jumlahRW: "8",
        jumlahRT: "24",
        jumlahPenduduk: "5.240",
        jumlahKK: "1.680",
        sejarah: "Desa Sembon merupakan desa yang terus berkembang dengan semangat kebersamaan masyarakat dan pelayanan pemerintahan yang transparan.",
        visi: "Mewujudkan Desa Sembon yang maju, sejahtera, dan berkeadilan",
        misi: "Meningkatkan pelayanan publik dan pemberdayaan masyarakat",
        updatedAt: serverTimestamp(),
      }, { merge: true });
      addMessage("✅ Profil desa berhasil dibuat", "success");
    } catch (error) {
      addMessage(`❌ Error: ${error.message}`, "error");
    }
  };

  const seedBerita = async () => {
    try {
      addMessage("Membuat data berita...");
      const beritaData = [
        {
          judul: "Rapat Koordinasi Pemerintah Desa Sembon",
          kategori: "Pemerintahan",
          isi: "Pemerintah Desa Sembon mengadakan rapat koordinasi untuk membahas program kerja dan pembangunan desa tahun ini.",
          gambar: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80",
          tanggal: "25 Agustus 2026",
          status: "Dipublikasikan",
          createdAt: serverTimestamp(),
        },
        {
          judul: "Program Pemberdayaan Masyarakat Desa Sembon",
          kategori: "Program",
          isi: "Desa Sembon meluncurkan program pemberdayaan masyarakat untuk meningkatkan keterampilan dan ekonomi warga.",
          gambar: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80",
          tanggal: "20 Agustus 2026",
          status: "Dipublikasikan",
          createdAt: serverTimestamp(),
        },
        {
          judul: "Kegiatan Gotong Royong Kebersihan Lingkungan",
          kategori: "Kegiatan",
          isi: "Masyarakat Desa Sembon secara aktif melakukan gotong royong untuk menjaga kebersihan lingkungan desa.",
          gambar: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80",
          tanggal: "15 Agustus 2026",
          status: "Dipublikasikan",
          createdAt: serverTimestamp(),
        },
      ];

      for (const berita of beritaData) {
        await addDoc(collection(db, "berita"), berita);
      }
      addMessage(`✅ ${beritaData.length} berita berhasil dibuat`, "success");
    } catch (error) {
      addMessage(`❌ Error: ${error.message}`, "error");
    }
  };

  const seedLayanan = async () => {
    try {
      addMessage("Membuat data layanan...");
      const layananData = [
        {
          title: "Surat Keterangan Domisili",
          description: "Surat keterangan yang menerangkan domisili/tempat tinggal seseorang untuk keperluan administrasi",
          icon: "home",
          items: ["KTP", "KK", "Surat dari RT/RW"],
          status: "Aktif",
          createdAt: serverTimestamp(),
        },
        {
          title: "Surat Keterangan Usaha / Izin Dagang",
          description: "Surat keterangan untuk pembuatan izin usaha, perizinan usaha, dan surat izin dagang",
          icon: "banknotes",
          items: ["KTP", "Surat dari RT/RW", "NPWP (jika ada)"],
          status: "Aktif",
          createdAt: serverTimestamp(),
        },
        {
          title: "Surat Keterangan Tidak Mampu",
          description: "Surat keterangan untuk permohonan bantuan sosial dan bantuan pemerintah",
          icon: "document",
          items: ["KTP", "KK", "Surat dari RT/RW"],
          status: "Aktif",
          createdAt: serverTimestamp(),
        },
        {
          title: "Surat Pengantar KK / KTP",
          description: "Surat pengantar pembuatan Kartu Keluarga dan KTP baru",
          icon: "users",
          items: ["KTP", "KK", "Akte Kelahiran/Nikah"],
          status: "Aktif",
          createdAt: serverTimestamp(),
        },
        {
          title: "Keterangan Lahir / Kematian",
          description: "Surat keterangan kelahiran dan kematian warga desa",
          icon: "clipboard",
          items: ["KTP", "KK", "Bukti Lahir/Kematian (RS/Dukcapil)"],
          status: "Aktif",
          createdAt: serverTimestamp(),
        },
        {
          title: "Surat Pengantar SKCK",
          description: "Surat pengantar pembuatan Surat Keterangan Catatan Kepolisian",
          icon: "scale",
          items: ["KTP", "KK", "Foto 3x4", "Surat Keterangan Kelurahan"],
          status: "Aktif",
          createdAt: serverTimestamp(),
        },
        {
          title: "Surat Keterangan Belum Menikah",
          description: "Surat keterangan belum menikah untuk keperluan nikah / administrasi",
          icon: "document",
          items: ["KTP", "KK", "Surat dari RT/RW"],
          status: "Aktif",
          createdAt: serverTimestamp(),
        },
        {
          title: "Surat Keterangan Penghasilan Orang Tua",
          description: "Surat keterangan penghasilan orang tua untuk beasiswa / bantuan pendidikan",
          icon: "banknotes",
          items: ["KTP", "KK", "Surat dari RT/RW"],
          status: "Aktif",
          createdAt: serverTimestamp(),
        },
        {
          title: "Surat Keterangan Ahli Waris",
          description: "Surat keterangan ahli waris untuk urusan warisan / bank",
          icon: "users",
          items: ["KTP", "KK", "Akte Kematian", "Surat dari RT/RW"],
          status: "Aktif",
          createdAt: serverTimestamp(),
        },
        {
          title: "Surat Pengantar Pindah / Datang",
          description: "Surat pengantar pindah atau datang untuk mutasi KTP/KK",
          icon: "home",
          items: ["KTP", "KK", "Surat dari RT/RW asal & tujuan"],
          status: "Aktif",
          createdAt: serverTimestamp(),
        },
        {
          title: "Surat Keterangan Beda Nama",
          description: "Surat keterangan perbedaan nama di dokumen untuk keperluan administrasi",
          icon: "document",
          items: ["KTP", "KK", "Akta Kelahiran", "Surat dari RT/RW"],
          status: "Aktif",
          createdAt: serverTimestamp(),
        },
        {
          title: "Surat Keterangan Kelahiran",
          description: "Surat keterangan kelahiran untuk keperluan administrasi KTP/KK",
          icon: "clipboard",
          items: ["KTP Orang Tua", "KK", "Surat Kelahiran RS/Bidan", "Surat dari RT/RW"],
          status: "Aktif",
          createdAt: serverTimestamp(),
        },
        {
          title: "Surat Keterangan Kematian",
          description: "Surat keterangan kematian untuk keperluan administrasi waris/asuransi",
          icon: "clipboard",
          items: ["KTP Almarhum", "KK", "Surat Kematian RS/Kelurahan", "Surat dari RT/RW"],
          status: "Aktif",
          createdAt: serverTimestamp(),
        },
      ];

      for (const layanan of layananData) {
        await addDoc(collection(db, "layanan"), layanan);
      }
      addMessage(`✅ ${layananData.length} layanan berhasil dibuat`, "success");
    } catch (error) {
      addMessage(`❌ Error: ${error.message}`, "error");
    }
  };

  const seedTransparansi = async () => {
    try {
      addMessage("Membuat data transparansi...");
      const transparansiData = [
        {
          judul: "Pendapatan Desa Tahun 2026",
          kategori: "Pendapatan",
          jumlah: "Rp 1.250.000.000",
          tahun: 2026,
          keterangan: "Total pendapatan desa dari berbagai sumber",
          status: "Dipublikasikan",
          createdAt: serverTimestamp(),
        },
        {
          judul: "Belanja Desa Tahun 2026",
          kategori: "Belanja",
          jumlah: "Rp 1.100.000.000",
          tahun: 2026,
          keterangan: "Total belanja desa untuk operasional dan pembangunan",
          status: "Dipublikasikan",
          createdAt: serverTimestamp(),
        },
        {
          judul: "Program Pembangunan Desa 2026",
          kategori: "Pembangunan",
          jumlah: "Rp 600.000.000",
          tahun: 2026,
          keterangan: "Alokasi dana untuk program pembangunan infrastruktur desa",
          status: "Dipublikasikan",
          createdAt: serverTimestamp(),
        },
      ];

      for (const transparansi of transparansiData) {
        await addDoc(collection(db, "transparansi"), transparansi);
      }
      addMessage(`✅ ${transparansiData.length} transparansi berhasil dibuat`, "success");
    } catch (error) {
      addMessage(`❌ Error: ${error.message}`, "error");
    }
  };

  const seedAll = async () => {
    setLoading(true);
    setMessages([]);
    addMessage("🔄 Mulai membuat data sample...");
    
    await seedProfilDesa();
    await seedBerita();
    await seedLayanan();
    await seedTransparansi();
    
    // Seed website content
    try {
      addMessage("Membuat konten website...");
      await setDoc(doc(db, "pengaturan", "websiteContent"), {
        hero_subtitle: "Desa Sembon - Desa yang Maju dan Sejahtera",
        hero_description: "Kami adalah desa yang terus berkembang dengan semangat kebersamaan masyarakat dan pelayanan pemerintahan yang transparan.",
        tentang_desa_title: "Mengenal Lebih Dekat Desa Sembon",
        tentang_desa_description: "Desa Sembon merupakan desa yang terus berkembang dengan semangat kebersamaan masyarakat dan pelayanan pemerintahan yang transparan.",
        tentang_desa_image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=800&q=80",
        layanan_title: "Layanan Desa",
        layanan_subtitle: "Akses berbagai layanan administrasi Desa Sembon",
        stats_title: "Desa Sembon dalam Angka",
        stats_subtitle: "Informasi singkat mengenai kondisi dan jumlah penduduk Desa Sembon.",
        updatedAt: serverTimestamp(),
      }, { merge: true });
      addMessage("✅ Konten website berhasil dibuat", "success");
    } catch (error) {
      addMessage(`❌ Error: ${error.message}`, "error");
    }
    
    addMessage("✅ Semua data sample berhasil dibuat!", "success");
    setLoading(false);
  };

  return (
    <div className="h-screen bg-gray-100 overflow-hidden md:ml-64">
      <div className="h-screen overflow-y-auto pt-20 p-6 md:p-8">
        <div className="max-w-3xl mx-auto">
          {/* HEADER */}
          <section className="bg-blue-600 rounded-2xl p-7 md:p-8 text-white mb-8">
            <p className="text-blue-100 text-sm font-medium mb-2">ADMIN DESA</p>
            <h1 className="text-2xl md:text-3xl font-bold mb-3">Buat Data Sample</h1>
            <p className="text-blue-100 max-w-2xl">
              Halaman ini digunakan untuk membuat data sample awal di Firestore.
              Data ini akan muncul di website dan dashboard kepala desa.
            </p>
          </section>

          {/* BUTTONS */}
          <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-8">
            <div className="mb-6">
              <h2 className="text-xl font-bold text-gray-900">Pilih Data yang Ingin Dibuat</h2>
              <p className="text-sm text-gray-500 mt-1">
                Klik tombol di bawah untuk membuat data sample atau klik "Buat Semua" untuk membuat sekaligus.
              </p>
            </div>

            <div className="space-y-3 mb-6">
              <button
                onClick={seedProfilDesa}
                disabled={loading}
                className="w-full p-4 text-left rounded-xl border border-gray-200 hover:border-blue-400 hover:bg-blue-50 transition disabled:opacity-50"
              >
                <h3 className="font-bold text-gray-900">📄 Profil Desa</h3>
                <p className="text-sm text-gray-500 mt-1">
                  Buat informasi profil desa (nama, alamat, statistik, dll)
                </p>
              </button>

              <button
                onClick={seedBerita}
                disabled={loading}
                className="w-full p-4 text-left rounded-xl border border-gray-200 hover:border-blue-400 hover:bg-blue-50 transition disabled:opacity-50"
              >
                <h3 className="font-bold text-gray-900">📰 Berita Desa</h3>
                <p className="text-sm text-gray-500 mt-1">
                  Buat 3 berita sample yang akan ditampilkan di website
                </p>
              </button>

              <button
                onClick={seedLayanan}
                disabled={loading}
                className="w-full p-4 text-left rounded-xl border border-gray-200 hover:border-blue-400 hover:bg-blue-50 transition disabled:opacity-50"
              >
                <h3 className="font-bold text-gray-900">📋 Layanan Desa</h3>
                <p className="text-sm text-gray-500 mt-1">
                  Buat 3 layanan sample untuk masyarakat
                </p>
              </button>

              <button
                onClick={seedTransparansi}
                disabled={loading}
                className="w-full p-4 text-left rounded-xl border border-gray-200 hover:border-blue-400 hover:bg-blue-50 transition disabled:opacity-50"
              >
                <h3 className="font-bold text-gray-900">💰 Transparansi Desa</h3>
                <p className="text-sm text-gray-500 mt-1">
                  Buat 3 data transparansi/anggaran desa
                </p>
              </button>
            </div>

            <button
              onClick={seedAll}
              disabled={loading}
              className="w-full px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition disabled:opacity-50"
            >
              {loading ? "⏳ Sedang membuat..." : "✨ Buat Semua Data"}
            </button>
          </section>

          {/* MESSAGES */}
          {messages.length > 0 && (
            <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Status</h2>
              <div className="space-y-2">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`p-3 rounded-lg text-sm flex items-start gap-3 ${
                      msg.type === "success"
                        ? "bg-green-50 text-green-800"
                        : msg.type === "error"
                        ? "bg-red-50 text-red-800"
                        : "bg-blue-50 text-blue-800"
                    }`}
                  >
                    <CheckCircleIcon className="w-5 h-5 flex-shrink-0 mt-0.5" />
                    <span>{msg.msg}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* INFO */}
          <section className="mt-8 bg-blue-50 border border-blue-100 rounded-2xl p-6">
            <h3 className="font-bold text-gray-900 mb-2">📌 Informasi</h3>
            <ul className="text-sm text-gray-600 space-y-2">
              <li>✓ Data yang dibuat akan langsung tersimpan di Firestore</li>
              <li>✓ Data akan muncul real-time di website dan dashboard kepala desa</li>
              <li>✓ Anda dapat mengedit data ini melalui menu admin yang tersedia</li>
              <li>✓ Data dapat dihapus atau diubah status publikasinya kapan saja</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}

export default DataSeed;
