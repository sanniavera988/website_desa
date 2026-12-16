import { useNavigate } from "react-router-dom";
import { useAppContext } from "../../hooks/useAppContext";

import {
  NewspaperIcon,
  CalendarDaysIcon,
  ArrowLeftIcon,
} from "@heroicons/react/24/outline";

function BeritaKades() {
  const navigate = useNavigate();
  const { berita } = useAppContext();

  // Filter berita yang dipublikasikan
  const beritaDipublikasikan = berita.filter(b => b.status === "Dipublikasikan");

  return (
    <main className="min-h-screen bg-gray-50 p-6 md:p-10">

      <div className="max-w-7xl mx-auto">

        {/* =====================================================
            HEADER
        ====================================================== */}
        <div className="flex items-start justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
              Berita Desa
            </h1>
            <p className="text-gray-500 mt-2">
              Informasi & berita terbaru mengenai Desa Sembon.
            </p>
          </div>
          {/* KEMBALI KE DASHBOARD KADES */}
          <button
            type="button"
            onClick={() => navigate("/kades")}
            className="inline-flex items-center gap-1.5 rounded-lg border border-blue-600 text-blue-600 font-medium px-3 py-1.5 text-sm hover:bg-blue-50 hover:border-blue-700 hover:text-blue-700 transition shrink-0"
          >
            <ArrowLeftIcon className="w-4 h-4 flex-shrink-0" />
            Kembali ke Dashboard Kades
          </button>
        </div>


        {/* =====================================================
            INFORMASI
        ====================================================== */}
        <div className="bg-blue-50 border border-blue-100 rounded-2xl p-5 mb-8">

          <div className="flex items-start gap-4">

            <div className="w-11 h-11 bg-blue-600 text-white rounded-xl flex items-center justify-center flex-shrink-0">

              <NewspaperIcon className="w-6 h-6" />

            </div>

            <div>

              <h2 className="font-bold text-gray-900">
                Informasi Berita
              </h2>

              <p className="text-sm text-gray-600 mt-1">
                Terdapat{" "}
                <span className="font-bold text-blue-600">
                  {beritaDipublikasikan.length} berita
                </span>{" "}
                yang dapat dilihat oleh Kepala Desa.
              </p>

            </div>

          </div>

        </div>




        {/* =====================================================
            RINGKASAN
        ====================================================== */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">

          {/* TOTAL BERITA */}
                    <div className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-300 p-6">

            <p className="text-sm text-gray-500">
              Total Berita
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mt-2">
              {beritaDipublikasikan.length}
            </h2>

          </div>


          {/* BERITA TERBARU */}
                    <div className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-300 p-6">

            <p className="text-sm text-gray-500">
              Berita Terbaru
            </p>

            <h2 className="text-lg font-bold text-blue-600 mt-2">
              {beritaDipublikasikan[0]?.tanggal || "-"}
            </h2>

          </div>


          {/* STATUS */}
                    <div className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-300 p-6">

            <p className="text-sm text-gray-500">
              Status
            </p>

            <h2 className="text-lg font-bold text-green-600 mt-2">
              Aktif
            </h2>

          </div>

        </div>




        {/* =====================================================
            DAFTAR BERITA
        ====================================================== */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">

          <div className="p-6 border-b border-gray-100">

            <h2 className="text-xl font-bold text-gray-900">
              Daftar Berita
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Kades hanya dapat melihat informasi berita desa.
            </p>

          </div>


          {/* =====================================================
              CARD BERITA
          ====================================================== */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">

            {beritaDipublikasikan.length > 0 ? (
              beritaDipublikasikan.map((item) => (

                <article
                                  key={item.id}
                                  className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-lg transition-shadow duration-300"
                                >

                  {/* =================================================
                      GAMBAR
                  ================================================= */}
                  <div className="h-48 overflow-hidden">

                    <img
                      src={item.gambar || "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=800&q=80"}
                      alt={item.judul}
                      className="w-full h-full object-cover"
                    />

                  </div>




                  {/* =================================================
                      ISI
                  ================================================= */}
                  <div className="p-5">

                    {/* KATEGORI */}
                    <span className="inline-flex px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-semibold">
                      {item.kategori}
                    </span>




                    {/* JUDUL */}
                    <h3 className="text-lg font-bold text-gray-900 mt-3 mb-2">
                      {item.judul}
                    </h3>




                    {/* TANGGAL */}
                    <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-3">

                      <CalendarDaysIcon className="w-4 h-4 flex-shrink-0" />

                      <span>
                        {item.tanggal}
                      </span>

                    </div>




                    {/* DESKRIPSI */}
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {item.isi || item.deskripsi || "Tidak ada deskripsi"}
                    </p>

                  </div>

                </article>

              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <NewspaperIcon className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">Belum ada berita yang dipublikasikan</p>
              </div>
            )}

          </div>

        </div>




        {/* =====================================================
            CATATAN
        ====================================================== */}
        <div className="mt-6 bg-gray-100 rounded-xl p-4">

          <p className="text-sm text-gray-500">

            <span className="font-semibold text-gray-700">
              Catatan:
            </span>{" "}
            Halaman ini khusus untuk Kepala Desa sebagai media
            pemantauan informasi berita Desa Sembon. Kades tidak
            dapat menambah, mengubah, maupun menghapus berita.

          </p>

        </div>

      </div>

    </main>
  );
}

export default BeritaKades;