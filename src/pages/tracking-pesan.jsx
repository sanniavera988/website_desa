import { useState } from "react";
import { collection, query, where, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import SectionTitle from "../components/sectiontitle";
import Icon from "../components/icon";

function TrackingPesan() {
  const [email, setEmail] = useState("");
  const [pesan, setPesan] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleCariPesan = async (e) => {
    e.preventDefault();
    if (!email.trim()) {
      setError("Email tidak boleh kosong");
      return;
    }

    setLoading(true);
    setError("");
    setPesan(null);

    try {
      const q = query(collection(db, "pesan"), where("email", "==", email));
      const snapshot = await getDocs(q);

      if (snapshot.empty) {
        setError("Pesan tidak ditemukan. Pastikan email yang digunakan benar.");
        setLoading(false);
        return;
      }

      const pesanData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setPesan(pesanData);
      setLoading(false);
    } catch (err) {
      console.error("Error mencari pesan:", err);
      setError("Terjadi kesalahan saat mencari pesan. Silakan coba lagi.");
      setLoading(false);
    }
  };

  return (
    <main className="page">
      {/* TRACKING PESAN SECTION */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="container mx-auto px-6">
          <SectionTitle
            title="Tracking Pesan Anda"
            subtitle="Cek status pesan dan balasan dari Pemerintah Desa Sembon"
          />

          {/* SEARCH FORM */}
          <div className="mt-12 max-w-2xl mx-auto">
            <form onSubmit={handleCariPesan} className="bg-white rounded-2xl shadow-lg p-8">
              <label className="block text-sm font-semibold text-gray-900 mb-3">
                Masukkan Email Anda
              </label>

              <div className="flex gap-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nama@email.com"
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-xl outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                />

                <button
                  type="submit"
                  disabled={loading}
                  className="px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition disabled:opacity-50 flex items-center gap-2"
                >
                  {loading ? (
                    <>
                      <span className="animate-spin">⏳</span>
                      Mencari...
                    </>
                  ) : (
                    <>
                      <Icon name="search" className="h-5 w-5" />
                      Cari Pesan
                    </>
                  )}
                </button>
              </div>

              {error && (
                <p className="mt-3 text-sm text-red-600 bg-red-50 p-3 rounded-lg">
                  {error}
                </p>
              )}
            </form>
          </div>

          {/* HASIL PENCARIAN */}
          {pesan && pesan.length > 0 && (
            <div className="mt-12 max-w-4xl mx-auto space-y-6">
              <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                <p className="text-green-700 font-semibold">
                  ✅ Ditemukan {pesan.length} pesan
                </p>
              </div>

              {pesan.map((p) => (
                <div
                  key={p.id}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition"
                >
                  {/* Header */}
                  <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-5 text-white">
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex-1">
                        <h3 className="text-lg font-bold">{p.subjek}</h3>
                        <p className="text-blue-100 text-sm mt-1">
                          Dikirim: {new Date(p.createdAt?.toDate?.()).toLocaleString("id-ID")}
                        </p>
                      </div>

                      <span
                        className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap ${
                          p.status === "Dibalas"
                            ? "bg-green-400 text-green-900"
                            : p.status === "Dibaca"
                            ? "bg-blue-400 text-blue-900"
                            : "bg-yellow-400 text-yellow-900"
                        }`}
                      >
                        {p.status || "Baru"}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 space-y-6">
                    {/* Pesan Asli */}
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">Pesan Anda:</h4>
                      <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                        <p className="whitespace-pre-wrap text-gray-700 leading-7">
                          {p.pesan}
                        </p>
                      </div>
                    </div>

                    {/* Balasan */}
                    {p.replies && p.replies.length > 0 && (
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3">
                          Balasan dari Desa ({p.replies.length}):
                        </h4>
                        <div className="space-y-4">
                          {p.replies.map((reply, idx) => (
                            <div
                              key={idx}
                              className="bg-green-50 border border-green-200 rounded-lg p-4"
                            >
                              <div className="flex items-center justify-between gap-2 mb-3">
                                <p className="font-semibold text-green-900">{reply.dari}</p>
                                <p className="text-xs text-green-600">
                                  {new Date(reply.createdAt).toLocaleString("id-ID")}
                                </p>
                              </div>
                              <p className="whitespace-pre-wrap text-gray-700 leading-7">
                                {reply.teks}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {(!p.replies || p.replies.length === 0) && (
                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                        <p className="text-blue-700 text-sm">
                          ⏳ Pesan Anda belum mendapat balasan. Kami sedang memproses pertanyaan Anda.
                          Silakan cek kembali nanti atau berlangganan notifikasi email.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* EMPTY STATE */}
          {!loading && !error && !pesan && (
            <div className="mt-12 text-center">
              <div className="max-w-md mx-auto bg-white rounded-2xl shadow-sm p-8">
                <Icon name="envelope" className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">
                  Masukkan email Anda di atas untuk melihat status pesan dan balasan dari Desa Sembon.
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* INFO SECTION */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Informasi Tracking</h2>

            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                  <Icon name="info" className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Status Pesan</h3>
                  <p className="text-gray-600 text-sm mt-1">
                    <strong>Baru</strong>: Pesan baru yang belum dibaca admin<br/>
                    <strong>Dibaca</strong>: Pesan sudah dibaca admin<br/>
                    <strong>Dibalas</strong>: Admin sudah memberikan balasan
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                  <Icon name="bell" className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Notifikasi Email</h3>
                  <p className="text-gray-600 text-sm mt-1">
                    Anda akan menerima email notifikasi saat admin memberikan balasan untuk pertanyaan Anda.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                  <Icon name="clock" className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Waktu Respons</h3>
                  <p className="text-gray-600 text-sm mt-1">
                    Kami biasanya memberikan balasan dalam 1-3 hari kerja. Terima kasih atas kesabaran Anda.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default TrackingPesan;
