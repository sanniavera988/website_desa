import { useNavigate } from "react-router-dom";

import {
  BuildingOffice2Icon,
  WrenchScrewdriverIcon,
  CheckCircleIcon,
  MapPinIcon,
  ArrowLeftIcon,
} from "@heroicons/react/24/outline";

function PembangunanDesaKades() {
  const navigate = useNavigate();

  // Data pembangunan sementara
  const pembangunan = [
    {
      id: 1,
      nama: "Pembangunan Jalan Desa",
      lokasi: "Dusun Krajan",
      anggaran: "Rp150.000.000",
      tahun: "2026",
      progres: 85,
      status: "Dalam Pengerjaan",
    },
    {
      id: 2,
      nama: "Pembangunan Saluran Irigasi",
      lokasi: "Dusun Sembon",
      anggaran: "Rp95.000.000",
      tahun: "2026",
      progres: 65,
      status: "Dalam Pengerjaan",
    },
    {
      id: 3,
      nama: "Renovasi Balai Desa",
      lokasi: "Kantor Desa Sembon",
      anggaran: "Rp120.000.000",
      tahun: "2026",
      progres: 100,
      status: "Selesai",
    },
    {
      id: 4,
      nama: "Pembangunan Lampu Penerangan Jalan",
      lokasi: "Dusun Sumber",
      anggaran: "Rp75.000.000",
      tahun: "2026",
      progres: 40,
      status: "Dalam Pengerjaan",
    },
  ];

  return (
    <main className="min-h-screen bg-gray-50 p-6 md:p-10">

      <div className="max-w-7xl mx-auto">

        {/* ================= HEADER ================= */}
        <div className="flex items-start justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
              Pembangunan Desa
            </h1>
            <p className="text-gray-500 mt-2">
              Informasi pembangunan & perkembangan proyek Desa Sembon.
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

            <div className="w-11 h-11 bg-blue-600 text-white rounded-xl flex items-center justify-center">
              <BuildingOffice2Icon className="w-6 h-6" />
            </div>

            <div>

              <h2 className="font-bold text-gray-900">
                Informasi Pembangunan
              </h2>

              <p className="text-sm text-gray-600 mt-1">
                Kepala Desa dapat melihat perkembangan pembangunan
                & penggunaan anggaran proyek Desa Sembon.
              </p>

            </div>

          </div>

        </div>

        {/* ================= RINGKASAN ================= */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">

          {/* Total Pembangunan */}
                    <div className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-300 p-6">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm text-gray-500">
                  Total Pembangunan
                </p>

                <h2 className="text-3xl font-bold text-gray-900 mt-2">
                  {pembangunan.length}
                </h2>

              </div>

              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                <BuildingOffice2Icon className="w-6 h-6" />
              </div>

            </div>

          </div>

          {/* Dalam Pengerjaan */}
                    <div className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-300 p-6">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm text-gray-500">
                  Dalam Pengerjaan
                </p>

                <h2 className="text-3xl font-bold text-yellow-600 mt-2">
                  {
                    pembangunan.filter(
                      (item) => item.status === "Dalam Pengerjaan"
                    ).length
                  }
                </h2>

              </div>

              <div className="w-12 h-12 bg-yellow-50 text-yellow-600 rounded-xl flex items-center justify-center">
                <WrenchScrewdriverIcon className="w-6 h-6" />
              </div>

            </div>

          </div>

          {/* Selesai */}
                    <div className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-300 p-6">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm text-gray-500">
                  Pembangunan Selesai
                </p>

                <h2 className="text-3xl font-bold text-green-600 mt-2">
                  {
                    pembangunan.filter(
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

        </div>

        {/* ================= DAFTAR PEMBANGUNAN ================= */}
                <div className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden">

          <div className="p-6 border-b border-gray-100">

            <h2 className="text-xl font-bold text-gray-900">
              Daftar Pembangunan Desa
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Kades hanya dapat melihat informasi pembangunan desa.
            </p>

          </div>

          {/* ================= DESKTOP ================= */}
          <div className="hidden md:block overflow-x-auto">

            <table className="w-full">

              <thead className="bg-gray-50">

                <tr>

                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                    No
                  </th>

                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                    Pembangunan
                  </th>

                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                    Lokasi
                  </th>

                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                    Anggaran
                  </th>

                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                    Tahun
                  </th>

                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                    Progres
                  </th>

                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                    Status
                  </th>

                </tr>

              </thead>

              <tbody>

                {pembangunan.map((item, index) => (

                  <tr
                    key={item.id}
                    className="border-t border-gray-100 hover:bg-gray-50 transition"
                  >

                    {/* No */}
                    <td className="px-6 py-5 text-sm text-gray-600">
                      {index + 1}
                    </td>

                    {/* Nama */}
                    <td className="px-6 py-5">

                      <p className="font-semibold text-gray-900">
                        {item.nama}
                      </p>

                    </td>

                    {/* Lokasi */}
                    <td className="px-6 py-5 text-sm text-gray-600">
                      {item.lokasi}
                    </td>

                    {/* Anggaran */}
                    <td className="px-6 py-5 text-sm text-gray-600">
                      {item.anggaran}
                    </td>

                    {/* Tahun */}
                    <td className="px-6 py-5 text-sm text-gray-600">
                      {item.tahun}
                    </td>

                    {/* Progres */}
                    <td className="px-6 py-5 min-w-[180px]">

                      <div className="flex items-center gap-3">

                        <div className="w-full bg-gray-200 rounded-full h-2">

                          <div
                            className="bg-blue-600 h-2 rounded-full"
                            style={{
                              width: `${item.progres}%`,
                            }}
                          />

                        </div>

                        <span className="text-xs font-semibold text-gray-600 whitespace-nowrap">
                          {item.progres}%
                        </span>

                      </div>

                    </td>

                    {/* Status */}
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

          {/* ================= MOBILE ================= */}
          <div className="md:hidden p-4 space-y-4">

            {pembangunan.map((item) => (

              <div
                key={item.id}
                className="border border-gray-100 rounded-xl p-5"
              >

                <div className="flex justify-between items-start gap-4">

                  <div>

                    <p className="font-bold text-gray-900">
                      {item.nama}
                    </p>

                    <div className="flex items-center gap-1.5 text-sm text-gray-500 mt-1">
                      <MapPinIcon className="w-4 h-4 flex-shrink-0" />
                      <span>{item.lokasi}</span>
                    </div>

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

                <div className="mt-5 space-y-3">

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
                      Tahun
                    </p>

                    <p className="text-sm text-gray-600 mt-1">
                      {item.tahun}
                    </p>

                  </div>

                  <div>

                    <div className="flex justify-between mb-2">

                      <p className="text-xs text-gray-400">
                        Progres Pembangunan
                      </p>

                      <p className="text-xs font-semibold text-blue-600">
                        {item.progres}%
                      </p>

                    </div>

                    <div className="w-full bg-gray-200 rounded-full h-2">

                      <div
                        className="bg-blue-600 h-2 rounded-full"
                        style={{
                          width: `${item.progres}%`,
                        }}
                      />

                    </div>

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
            pemantauan pembangunan Desa Sembon. Kades hanya dapat
            melihat informasi pembangunan dan tidak dapat menambah,
            mengubah, maupun menghapus data pembangunan.

          </p>

        </div>

      </div>

    </main>
  );
}

export default PembangunanDesaKades;