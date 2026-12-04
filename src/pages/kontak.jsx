import { useState } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { auth, db } from "../firebase";
import Icon from "../components/icon";
import { useFirestoreDocument } from "../hooks/useFirestoreDocument";

function Kontak() {
  const profil = useFirestoreDocument("pengaturan", "profilDesa") || {};
  
  console.log("📞 [Kontak Page] Profil yang diterima:", profil);
  
  const [form, setForm] = useState({
    nama: "",
    email: "",
    subjek: "",
    pesan: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await addDoc(collection(db, "pesan"), {
        ...form,
        wargaUid: auth.currentUser?.uid || null,
        status: "Baru",
        createdAt: serverTimestamp(),
      });
    } catch (error) {
      console.error("Gagal mengirim pesan:", error);
      alert("Pesan gagal dikirim. Periksa koneksi atau izin Firebase.");
      return;
    }

    alert("Pesan berhasil dikirim. Terima kasih telah menghubungi Desa Sembon!");

    setForm({
      nama: "",
      email: "",
      subjek: "",
      pesan: "",
    });
  };

  return (
    <main className="page">

      {/* ================= INFORMASI KONTAK ================= */}
      <section className="bg-gray-50 pt-6 pb-8">
        <div className="container mx-auto px-6">

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

            {/* Alamat */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden h-full">
              <div className="p-7 text-center">
                <div className="w-14 h-14 mx-auto mb-5 rounded-full bg-blue-100 flex items-center justify-center">
                  <Icon name="pin" className="h-7 w-7 text-blue-600" />
                </div>

                <h3 className="text-lg font-bold text-gray-900 mb-3">
                  Alamat
                </h3>

                <p className="text-gray-600 text-sm leading-relaxed">
                  {profil.alamat || "Kantor Desa"}
                  <br />
                  Kecamatan Karangrejo
                  <br />
                  Kabupaten Tulungagung
                </p>
              </div>
            </div>

            {/* Telepon */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden h-full">
              <div className="p-7 text-center">
                <div className="w-14 h-14 mx-auto mb-5 rounded-full bg-blue-100 flex items-center justify-center">
                  <Icon name="phone" className="h-7 w-7 text-blue-600" />
                </div>

                <h3 className="text-lg font-bold text-gray-900 mb-3">
                  Telepon
                </h3>

                <p className="text-gray-600 text-sm leading-relaxed">
                  {profil.telepon || "-"}
                  <br />
                  Senin - Jumat
                  <br />
                  08.00 - 15.00 WIB
                </p>
              </div>
            </div>

            {/* Email */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden h-full">
              <div className="p-7 text-center">
                <div className="w-14 h-14 mx-auto mb-5 rounded-full bg-blue-100 flex items-center justify-center">
                  <Icon name="envelope" className="h-7 w-7 text-blue-600" />
                </div>

                <h3 className="text-lg font-bold text-gray-900 mb-3">
                  Email
                </h3>

                <p className="text-gray-600 text-sm leading-relaxed break-words">
                  {profil.email || "-"}
                  <br />
                  Kami siap membantu warga Desa Sembon
                </p>
              </div>
            </div>

            {/* Jam Pelayanan */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden h-full">
              <div className="p-7 text-center">
                <div className="w-14 h-14 mx-auto mb-5 rounded-full bg-blue-100 flex items-center justify-center">
                  <Icon name="clock" className="h-7 w-7 text-blue-600" />
                </div>

                <h3 className="text-lg font-bold text-gray-900 mb-3">
                  Jam Pelayanan
                </h3>

                <p className="text-gray-600 text-sm leading-relaxed">
                  Senin - Kamis
                  <br />
                  08.00 - 13.00 WIB
                  <br />
                  Jumat 08.00 - 11.00 WIB
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ================= FORM & MAP ================= */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

            {/* ================= FORM PESAN ================= */}
            <div className="bg-white rounded-2xl p-8 md:p-10 shadow-sm">

              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Kirim Pesan
              </h2>

              <p className="text-gray-600 text-sm mb-8">
                Silakan isi formulir berikut untuk menyampaikan pertanyaan
                atau pesan kepada Pemerintah Desa Sembon.
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">

                {/* Nama */}
                <div>
                  <label
                    htmlFor="nama"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    Nama Lengkap
                  </label>

                  <input
                    type="text"
                    id="nama"
                    name="nama"
                    value={form.nama}
                    onChange={handleChange}
                    placeholder="Masukkan nama lengkap"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                  />
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    Email
                  </label>

                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Masukkan alamat email"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                  />
                </div>

                {/* Subjek */}
                <div>
                  <label
                    htmlFor="subjek"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    Subjek
                  </label>

                  <input
                    type="text"
                    id="subjek"
                    name="subjek"
                    value={form.subjek}
                    onChange={handleChange}
                    placeholder="Masukkan subjek pesan"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                  />
                </div>;

                {/* Pesan */}
                <div>
                  <label
                    htmlFor="pesan"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    Pesan
                  </label>

                  <textarea
                    id="pesan"
                    name="pesan"
                    value={form.pesan}
                    onChange={handleChange}
                    placeholder="Tuliskan pesan Anda..."
                    rows="5"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none resize-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                  />
                </div>

                {/* Button */}
                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-3.5 rounded-lg font-semibold hover:bg-blue-700 transition"
                >
                  Kirim Pesan
                </button>

              </form>

            </div>

            {/* ================= PETA ================= */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm">

              <div className="p-8 pb-5">

                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  Lokasi Kantor Desa
                </h2>

                <p className="text-gray-600 text-sm">
                  Kunjungi Kantor Desa Sembon untuk mendapatkan pelayanan
                  secara langsung.
                </p>

              </div>

              <div className="h-[450px] bg-gray-200">

                <iframe
                  title="Lokasi Kantor Desa Sembon"
                  src="https://www.google.com/maps?q=Desa%20Sembon%20Tulungagung&output=embed"
                  className="w-full h-full border-0"
                  loading="lazy"
                  allowFullScreen
                ></iframe>

              </div>

            </div>

          </div>

        </div>;
      </section>

      {/* ================= CTA ================= */}
      <section className="py-20">
        <div className="container mx-auto px-6 text-center">

          <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
            Kami Siap Melayani Masyarakat Desa Sembon
          </h2>

          <p className="text-black-100 max-w-2xl mx-auto leading-relaxed">
            Pemerintah Desa Sembon berkomitmen memberikan pelayanan yang
            mudah, cepat, transparan, dan terbaik bagi seluruh masyarakat.
          </p>

        </div>
      </section>

    </main>
  );
}

export default Kontak;
