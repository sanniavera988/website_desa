import { useState } from "react";
import { useFirestoreCollection } from "../hooks/useFirestoreCollection";
import { useLayananAdapter } from "../hooks/useLayananAdapter";
import Icon from "../components/icon";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";

function Layanan() {
  const { data: layananData, loading, error } = useFirestoreCollection("layanan", "createdAt");
  const layananList = useLayananAdapter(layananData);

  const [formData, setFormData] = useState({
      nama: "",
      nik: "",
      jenisLayanan: "",
      whatsapp: "",
      tanggal: "",
      keterangan: ""
    });
  const [pengajuanStatus, setPengajuanStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    let filtered = value;

    if (name === "nama") {
      filtered = value.replace(/[^a-zA-Z\s.\-']/g, "");
    } else if (name === "nik") {
      filtered = value.replace(/[^0-9]/g, "").slice(0, 16);
    } else if (name === "whatsapp") {
      filtered = value.replace(/[^0-9]/g, "");
    }

    setFormData({
      ...formData,
      [name]: filtered,
    });
  };

  const handleSubmit = async (e) => {
      e.preventDefault();

      if (
        !formData.nama ||
        !formData.nik ||
        !formData.jenisLayanan ||
        !formData.whatsapp ||
        !formData.tanggal
      ) {
        alert("Mohon lengkapi semua data yang diperlukan!");
        return;
      }

      const nomorAntrian = Math.floor(Math.random() * 1000) + 1;
      const pengajuanBaru = {
        nama: formData.nama,
        nik: formData.nik,
        layanan: formData.jenisLayanan,
        whatsapp: formData.whatsapp,
        keperluan: formData.pesan,
        tanggal: formData.tanggal,
        status: "Menunggu",
        aktif: true,
        nomorAntrian: nomorAntrian,
        createdAt: serverTimestamp(),
      };

      try {
        const docRef = await addDoc(collection(db, "pengajuan"), pengajuanBaru);
      
        // Update local state for immediate feedback
        const pengajuanWithId = { 
          id: docRef.id, 
          ...pengajuanBaru, 
          tanggalPengajuan: new Date().toLocaleDateString("id-ID") 
        };
        setPengajuanStatus(pengajuanWithId);
      
        setFormData({
          nama: "",
          nik: "",
          jenisLayanan: "",
          whatsapp: "",
          tanggal: "",
          pesan: ""
        });

        alert("Pengajuan layanan berhasil dikirim! Nomor antrian Anda: " + nomorAntrian);
      } catch (err) {
        console.error("Gagal mengirim pengajuan:", err);
        alert("Gagal mengirim pengajuan. Silakan coba lagi.");
      }
    };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent mx-auto mb-4"></div>
          <p className="text-gray-600">Memuat layanan...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">{error}</p>
          <button onClick={() => window.location.reload()} className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
            Coba Lagi
          </button>
        </div>
      </div>
    );
  }

  return (
    <main className="page">

      {/* ================= INFORMASI LAYANAN ================= */}
      <section className="bg-gray-50 pt-6 pb-8">
        <div className="container mx-auto px-6">

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

            {layananList.map((layanan) => (
              <div key={layanan.title} className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden h-full">
                <div className="p-7 text-center">
                  <div className="w-14 h-14 mx-auto mb-5 rounded-full bg-blue-100 flex items-center justify-center">
                    <Icon name={layanan.icon} className="text-blue-600 h-7 w-7" />
                  </div>

                  <h3 className="text-lg font-bold text-gray-900 mb-3">
                    {layanan.title}
                  </h3>

                  <p className="text-gray-600 text-sm leading-relaxed">
                    {layanan.description}
                  </p>
                </div>
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* Guide & Status Cards */}
      <section className="mb-8">
        <div className="grid md:grid-cols-2 gap-6">
          {/* Guide Card */}
          <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                <Icon name="clipboard" className="text-blue-600 w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 ml-3">Panduan Pengajuan</h3>
            </div>
            <ol className="space-y-24 text-gray-700">
              <li className="flex items-start py-2">
                <span className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-3">1</span>
                Pilih layanan yang Anda butuhkan dari kartu di atas
              </li>
              <li className="flex items-start py-2">
                <span className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-3">2</span>
                Isi formulir pengajuan dengan data yang benar
              </li>
              <li className="flex items-start py-2">
                <span className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-3">3</span>
                Unggah dokumen yang diperlukan (jika ada)
              </li>
              <li className="flex items-start py-2">
                <span className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-3">4</span>
                Pantau status pengajuan melalui nomor antrian
              </li>
            </ol>
            <div className="mt-4 p-3 bg-blue-50 rounded-lg">
              <p className="text-sm text-blue-800 flex items-center">
                <Icon name="info" className="w-4 h-4 mr-2" />Dokumen yang diperlukan: KTP, KK, dan fotokopi sesuai jenis layanan.
              </p>
            </div>
          </div>

          {/* Status Check Card */}
          <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                <Icon name="search" className="text-blue-600 w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 ml-3">Cek Status Pengajuan</h3>
            </div>
            {pengajuanStatus ? (
              <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                <h4 className="font-semibold text-gray-900 mb-2">Status Pengajuan Terbaru Anda</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Nomor Antrian:</span>
                    <span className="font-mono font-bold text-blue-600">#{pengajuanStatus.nomorAntrian}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Layanan:</span>
                    <span className="font-semibold">{pengajuanStatus.jenisLayanan}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Tanggal:</span>
                    <span>{pengajuanStatus.tanggalPengajuan}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Status:</span>
                    <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-semibold">
                      {pengajuanStatus.status}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => setPengajuanStatus(null)}
                  className="w-full mt-4 text-blue-600 hover:text-blue-800 text-sm font-semibold"
                >
                  Ajukan Layanan Baru →
                </button>
              </div>
            ) : (
              <div>
                <p className="text-gray-700 mb-4">Masukkan nomor antrian Anda untuk memeriksa status pengajuan:</p>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Contoh: #1234"
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <button className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors">Cek Status</button>
                </div>
                <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                  <p className="text-xs text-blue-800 flex items-center">
                    <Icon name="info" className="w-4 h-4 mr-2" />Nomor antrian diberikan setelah Anda berhasil mengajukan layanan.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section id="form-pengajuan" className="mb-12 mt-16">
        <div className="bg-white rounded-2xl shadow-sm p-8 md:p-10 border border-gray-200">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Formulir Permohonan Layanan</h3>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Nama Lengkap <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="nama"
                  value={formData.nama}
                  onChange={handleChange}
                  placeholder="Contoh: Budi Santoso"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  NIK <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="nik"
                  value={formData.nik}
                  onChange={handleChange}
                  placeholder="16 digit angka"
                  maxLength={16}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Jenis Layanan <span className="text-red-500">*</span>
                </label>
                <select
                  name="jenisLayanan"
                  value={formData.jenisLayanan}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Pilih jenis layanan...</option>
                  {layananList.map((layanan) => (
                    <option key={layanan.title} value={layanan.title}>{layanan.title}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Nomor WhatsApp <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="whatsapp"
                  value={formData.whatsapp}
                  onChange={handleChange}
                  placeholder="Contoh: 08123456789"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Tanggal Keperluan <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  name="tanggal"
                  value={formData.tanggal}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div className="md:col-span-2">
                              <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Keterangan / Kenapa Memilih Layanan Tersebut <span className="text-red-500">*</span>
                              </label>
                              <textarea
                                name="keterangan"
                                value={formData.keterangan}
                                onChange={handleChange}
                                rows="4"
                                placeholder="Jelaskan kenapa Anda memilih layanan ini dan keperluan detailnya..."
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                              ></textarea>
                            </div>
            </div>

            <div className="bg-blue-50 rounded-lg p-4 mt-6">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                  <Icon name="document" className="text-blue-600 w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Dokumen yang Diperlukan</h4>
                  <p className="text-sm text-gray-600">KTP, Kartu Keluarga, dan dokumen lain sesuai jenis layanan</p>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-4 px-6 rounded-lg font-semibold text-lg hover:bg-blue-700 transition-colors duration-300 mt-6"
              >
                Ajukan Permohonan Layanan
              </button>
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}

export default Layanan;