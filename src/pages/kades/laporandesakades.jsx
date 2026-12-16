import { useNavigate } from "react-router-dom";
import {
  ChartBarIcon,
  DocumentTextIcon,
  CheckCircleIcon,
  ClockIcon,
  ArrowLeftIcon,
} from "@heroicons/react/24/outline";

function LaporanDesaKades() {
  const navigate = useNavigate();

  const laporan = [
    {
      id: 1,
      judul: "Laporan Kegiatan Pemerintah Desa",
      kategori: "Pemerintahan",
      periode: "Januari - Maret 2026",
      tanggal: "10 April 2026",
      status: "Selesai",
      deskripsi:
        "Laporan pelaksanaan kegiatan Pemerintah Desa Sembon selama periode Januari sampai Maret 2026.",
    },
    {
      id: 2,
      judul: "Laporan Pembangunan Desa",
      kategori: "Pembangunan",
      periode: "April - Juni 2026",
      tanggal: "15 Juli 2026",
      status: "Selesai",
      deskripsi:
        "Laporan perkembangan dan pelaksanaan pembangunan yang dilakukan di wilayah Desa Sembon.",
    },
    {
      id: 3,
      judul: "Laporan Pelayanan Masyarakat",
      kategori: "Pelayanan",
      periode: "April - Juni 2026",
      tanggal: "20 Juli 2026",
      status: "Selesai",
      deskripsi:
        "Laporan kegiatan pelayanan administrasi dan pelayanan masyarakat Desa Sembon.",
    },
    {
      id: 4,
      judul: "Laporan Kegiatan Desa",
      kategori: "Kegiatan Desa",
      periode: "Juli - September 2026",
      tanggal: "25 Agustus 2026",
      status: "Dalam Proses",
      deskripsi:
        "Laporan kegiatan dan program Desa Sembon yang sedang berjalan pada periode Juli sampai September 2026.",
    },
  ];

  return (
    <main className="min-h-screen bg-gray-50 p-6 md:p-10">

      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <div className="flex items-start justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
              Laporan Desa
            </h1>
            <p className="text-gray-500 mt-2">
              Informasi laporan kegiatan dan perkembangan Desa Sembon.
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

        {/* INFORMASI */}
        <div className="bg-blue-50 border border-blue-100 rounded-2xl p-5 mb-8">

          <div className="flex items-start gap-4">

            <div className="w-11 h-11 bg-blue-600 text-white rounded-xl flex items-center justify-center shrink-0">
              <ChartBarIcon className="w-6 h-6" />
            </div>

            <div>

              <h2 className="font-bold text-gray-900">
                Informasi Laporan
              </h2>

              <p className="text-sm text-gray-600 mt-1">
                Kepala Desa dapat melihat laporan kegiatan dan
                perkembangan Desa Sembon melalui halaman ini.
              </p>

            </div>

          </div>

        </div>

        {/* RINGKASAN */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">

          {/* Total */}
                    <div className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-300 p-6">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm text-gray-500">
                  Total Laporan
                </p>

                <h2 className="text-3xl font-bold text-gray-900 mt-2">
                  {laporan.length}
                </h2>

              </div>

              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                <DocumentTextIcon className="w-6 h-6" />
              </div>

            </div>

          </div>

          {/* Selesai */}
                    <div className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-300 p-6">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm text-gray-500">
                  Laporan Selesai
                </p>

                <h2 className="text-3xl font-bold text-green-600 mt-2">
                  {
                    laporan.filter(
                      (item) => item.status === "Selesai"
                    ).length
                  }
                </h2>

              </div>

              <div className="w-12 h-12 bg-green-50 text-green-600 rounded-xl flex items-center justify-center">
                <CheckCircleIcon className="w-6 h-6" />
              </div>

            </div>

          </div>

          {/* Dalam Proses */}
                    <div className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-300 p-6">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm text-gray-500">
                  Dalam Proses
                </p>

                <h2 className="text-3xl font-bold text-yellow-600 mt-2">
                  {
                    laporan.filter(
                      (item) => item.status === "Dalam Proses"
                    ).length
                  }
                </h2>

              </div>

              <div className="w-12 h-12 bg-yellow-50 text-yellow-600 rounded-xl flex items-center justify-center">
                <ClockIcon className="w-6 h-6" />
              </div>

            </div>

          </div>

        </div>

        {/* DAFTAR LAPORAN */}
                <div className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden">

          <div className="p-6 border-b border-gray-100">

            <h2 className="text-xl font-bold text-gray-900">
              Daftar Laporan Desa
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Kades hanya dapat melihat informasi laporan desa.
            </p>

          </div>

          {/* DESKTOP */}
          <div className="hidden md:block overflow-x-auto">

            <table className="w-full">

              <thead className="bg-gray-50">

                <tr>

                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                    No
                  </th>

                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                    Judul Laporan
                  </th>

                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                    Kategori
                  </th>

                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                    Periode
                  </th>

                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                    Tanggal
                  </th>

                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                    Status
                  </th>

                </tr>

              </thead>

              <tbody>

                {laporan.map((item, index) => (

                  <tr
                    key={item.id}
                    className="border-t border-gray-100 hover:bg-gray-50 transition"
                  >

                    <td className="px-6 py-5 text-sm text-gray-600">
                      {index + 1}
                    </td>

                    <td className="px-6 py-5">

                      <p className="font-semibold text-gray-900">
                        {item.judul}
                      </p>

                      <p className="text-xs text-gray-400 mt-1 max-w-xs">
                        {item.deskripsi}
                      </p>

                    </td>

                    <td className="px-6 py-5">

                      <span className="inline-flex px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-semibold">
                        {item.kategori}
                      </span>

                    </td>

                    <td className="px-6 py-5 text-sm text-gray-600">
                      {item.periode}
                    </td>

                    <td className="px-6 py-5 text-sm text-gray-600">
                      {item.tanggal}
                    </td>

                    <td className="px-6 py-5">

                      <span
                        className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${
                          item.status === "Selesai"
                            ? "bg-green-100 text-green-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {item.status}
                      </span>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

          {/* MOBILE */}
          <div className="md:hidden p-4 space-y-4">

            {laporan.map((item) => (

              <div
                key={item.id}
                className="border border-gray-100 rounded-xl p-5"
              >

                <div className="flex justify-between items-start gap-4">

                  <div>

                    <p className="font-bold text-gray-900">
                      {item.judul}
                    </p>

                    <span className="inline-flex mt-2 px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-semibold">
                      {item.kategori}
                    </span>

                  </div>

                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${
                      item.status === "Selesai"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {item.status}
                  </span>

                </div>

                <p className="text-sm text-gray-600 leading-relaxed mt-4">
                  {item.deskripsi}
                </p>

                <div className="mt-4 pt-4 border-t border-gray-100 space-y-2">

                  <div>

                    <p className="text-xs text-gray-400">
                      Periode
                    </p>

                    <p className="text-sm text-gray-600 mt-1">
                      {item.periode}
                    </p>

                  </div>

                  <div>

                    <p className="text-xs text-gray-400">
                      Tanggal Laporan
                    </p>

                    <p className="text-sm text-gray-600 mt-1">
                      {item.tanggal}
                    </p>

                  </div>

                </div>

              </div>

            ))}

          </div>

        </div>

        {/* CATATAN */}
        <div className="mt-6 bg-gray-100 rounded-xl p-4">

          <p className="text-sm text-gray-500">

            <span className="font-semibold text-gray-700">
              Catatan:
            </span>{" "}
            Halaman ini khusus untuk Kepala Desa sebagai media
            pemantauan laporan Desa Sembon. Kades hanya dapat
            melihat informasi laporan dan tidak dapat menambah,
            mengubah, maupun menghapus laporan.

          </p>

        </div>

      </div>

    </main>
  );
}

export default LaporanDesaKades;