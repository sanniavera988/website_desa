import { useNavigate } from "react-router-dom";
import { BanknotesIcon } from "@heroicons/react/24/outline";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";

function TransparansiKades() {
  const navigate = useNavigate();

  // Data sementara transparansi desa
  const transparansi = [
    {
      id: 1,
      tahun: "2026",
      kategori: "Pendapatan Desa",
      anggaran: "Rp 1.250.000.000",
      realisasi: "Rp 875.000.000",
      persentase: "70%",
    },
    {
      id: 2,
      tahun: "2026",
      kategori: "Belanja Desa",
      anggaran: "Rp 1.100.000.000",
      realisasi: "Rp 770.000.000",
      persentase: "70%",
    },
    {
      id: 3,
      tahun: "2026",
      kategori: "Pembangunan Desa",
      anggaran: "Rp 600.000.000",
      realisasi: "Rp 420.000.000",
      persentase: "70%",
    },
    {
      id: 4,
      tahun: "2026",
      kategori: "Pemberdayaan Masyarakat",
      anggaran: "Rp 250.000.000",
      realisasi: "Rp 175.000.000",
      persentase: "70%",
    },
  ];

  return (
    <main className="min-h-screen bg-gray-50 p-6 md:p-10">

      <div className="max-w-7xl mx-auto">

        {/* ================= HEADER ================= */}
        <div className="flex items-start justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
              Transparansi Desa
            </h1>
            <p className="text-gray-500 mt-2">
              Informasi transparansi anggaran & keuangan Desa Sembon.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate("/kades")}
            className="inline-flex items-center gap-1.5 rounded-lg border border-blue-600 text-blue-600 font-medium px-3 py-1.5 text-sm hover:bg-blue-50 hover:border-blue-700 hover:text-blue-700 transition shrink-0"
          >
            <ArrowLeftIcon className="w-4 h-4 flex-shrink-0" />
            Kembali ke Dashboard Kades
          </button>
        </div>

        {/* ================= INFORMASI ================= */}
        <div className="bg-blue-50 border border-blue-100 rounded-2xl p-5 mb-8">

          <div className="flex items-start gap-4">

            <div className="w-11 h-11 bg-blue-600 text-white rounded-xl flex items-center justify-center flex-shrink-0">
              <BanknotesIcon className="w-6 h-6" />
            </div>

            <div>

              <h2 className="font-bold text-gray-900">
                Informasi Transparansi
              </h2>

              <p className="text-sm text-gray-600 mt-1">
                Halaman ini menampilkan informasi anggaran dan
                realisasi Desa Sembon yang dapat dipantau oleh
                Kepala Desa.
              </p>

            </div>

          </div>

        </div>

        {/* ================= RINGKASAN ================= */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">

          <div className="bg-white rounded-2xl shadow-sm p-6">

            <p className="text-sm text-gray-500">
              Total Anggaran
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-2">
              Rp 1,25 M
            </h2>

          </div>

          <div className="bg-white rounded-2xl shadow-sm p-6">

            <p className="text-sm text-gray-500">
              Total Realisasi
            </p>

            <h2 className="text-2xl font-bold text-blue-600 mt-2">
              Rp 875 Jt
            </h2>

          </div>

          <div className="bg-white rounded-2xl shadow-sm p-6">

            <p className="text-sm text-gray-500">
              Tahun Anggaran
            </p>

            <h2 className="text-2xl font-bold text-green-600 mt-2">
              2026
            </h2>

          </div>

        </div>

        {/* ================= DAFTAR TRANSPARANSI ================= */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">

          <div className="p-6 border-b border-gray-100">

            <h2 className="text-xl font-bold text-gray-900">
              Rincian Transparansi
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Kades hanya dapat melihat informasi transparansi
              tanpa melakukan perubahan data.
            </p>

          </div>

          {/* ================= DESKTOP TABLE ================= */}
          <div className="hidden md:block overflow-x-auto">

            <table className="w-full">

              <thead className="bg-gray-50">

                <tr>

                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                    No
                  </th>

                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                    Tahun
                  </th>

                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                    Kategori
                  </th>

                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                    Anggaran
                  </th>

                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                    Realisasi
                  </th>

                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                    Persentase
                  </th>

                </tr>

              </thead>

              <tbody>

                {transparansi.map((item, index) => (

                  <tr
                    key={item.id}
                    className="border-t border-gray-100 hover:bg-gray-50 transition"
                  >

                    <td className="px-6 py-5 text-sm text-gray-600">
                      {index + 1}
                    </td>

                    <td className="px-6 py-5 text-sm text-gray-600">
                      {item.tahun}
                    </td>

                    <td className="px-6 py-5">

                      <p className="font-semibold text-gray-900">
                        {item.kategori}
                      </p>

                    </td>

                    <td className="px-6 py-5 text-sm text-gray-600">
                      {item.anggaran}
                    </td>

                    <td className="px-6 py-5 text-sm text-gray-600">
                      {item.realisasi}
                    </td>

                    <td className="px-6 py-5">

                      <span className="inline-flex px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">
                        {item.persentase}
                      </span>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

          {/* ================= MOBILE ================= */}
          <div className="md:hidden p-4 space-y-4">

            {transparansi.map((item) => (

              <div
                key={item.id}
                className="border border-gray-100 rounded-xl p-5"
              >

                <div className="flex justify-between items-start gap-4">

                  <div>

                    <p className="font-bold text-gray-900">
                      {item.kategori}
                    </p>

                    <p className="text-sm text-gray-500 mt-1">
                      Tahun {item.tahun}
                    </p>

                  </div>

                  <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">
                    {item.persentase}
                  </span>

                </div>

                <div className="mt-4 pt-4 border-t border-gray-100 space-y-3">

                  <div>

                    <p className="text-xs text-gray-400">
                      Anggaran
                    </p>

                    <p className="text-sm font-semibold text-gray-700 mt-1">
                      {item.anggaran}
                    </p>

                  </div>

                  <div>

                    <p className="text-xs text-gray-400">
                      Realisasi
                    </p>

                    <p className="text-sm font-semibold text-gray-700 mt-1">
                      {item.realisasi}
                    </p>

                  </div>

                </div>

              </div>

            ))}

          </div>

        </div>

        {/* ================= CATATAN ================= */}
        <div className="mt-6 bg-gray-100 rounded-xl p-4">

          <p className="text-sm text-gray-500">

            <span className="font-semibold text-gray-700">
              Catatan:
            </span>{" "}
            Halaman ini khusus untuk Kepala Desa sebagai media
            pemantauan transparansi Desa Sembon. Kades tidak dapat
            menambah, mengubah, maupun menghapus data transparansi.
            Pengelolaan data dilakukan oleh Admin Desa.

          </p>

        </div>

      </div>

    </main>
  );
}

export default TransparansiKades;