import { useNavigate } from "react-router-dom";
import { BellIcon } from "@heroicons/react/24/outline";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";
import { useFirestoreCollection } from "../../hooks/useFirestoreCollection";

function PengajuanKades() {
  const navigate = useNavigate();

  const { data: pengajuan, loading, error } = useFirestoreCollection("pengajuan");

  return (
    <main className="min-h-screen bg-gray-50 p-6 md:p-10">

      {/* =====================================================
                  HEADER
              ===================================================== */}
            <div className="max-w-7xl mx-auto">
              <div className="flex items-start justify-between gap-4 mb-8">
                <div>
                  <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
                    Pengajuan Layanan Online
                  </h1>
                  <p className="text-gray-500 mt-2">
                    Informasi pengajuan layanan masyarakat Desa Sembon.
                  </p>
                </div>
                <button
                  onClick={() => navigate("/kades")}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-blue-600 text-blue-600 font-medium px-3 py-1.5 text-sm hover:bg-blue-50 hover:border-blue-700 hover:text-blue-700 transition shrink-0"
                >
                  <ArrowLeftIcon className="w-4 h-4 flex-shrink-0" />
                  Kembali ke Dashboard Kades
                </button>
              </div>


        {/* =====================================================
            NOTIFIKASI
        ===================================================== */}
        <div className="bg-blue-50 border border-blue-100 rounded-2xl p-5 mb-8">

          <div className="flex items-start gap-4">

            <div className="w-11 h-11 bg-blue-600 text-white rounded-xl flex items-center justify-center flex-shrink-0">
              <BellIcon className="w-6 h-6" />
            </div>

            <div>

              <h2 className="font-bold text-gray-900">
                Notifikasi Pengajuan
              </h2>

              <p className="text-sm text-gray-600 mt-1">
                Terdapat{" "}
                <span className="font-bold text-blue-600">
                  {pengajuan.length} pengajuan
                </span>{" "}
                layanan online dari masyarakat.
              </p>

            </div>

          </div>

        </div>

        {loading && <p className="mb-6 text-sm text-gray-500">Memuat pengajuan dari Firebase...</p>}
        {error && <p className="mb-6 rounded-xl bg-red-50 p-4 text-sm text-red-700">{error}</p>}


        {/* =====================================================
            RINGKASAN
        ===================================================== */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">

          {/* Total */}
          <div className="bg-white rounded-2xl shadow-sm p-6">

            <p className="text-sm text-gray-500">
              Total Pengajuan
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mt-2">
              {pengajuan.length}
            </h2>

          </div>


          {/* Menunggu */}
          <div className="bg-white rounded-2xl shadow-sm p-6">

            <p className="text-sm text-gray-500">
              Menunggu
            </p>

            <h2 className="text-3xl font-bold text-yellow-600 mt-2">
              {
                pengajuan.filter(
                  (item) => item.status === "Menunggu"
                ).length
              }
            </h2>

          </div>


          {/* Selesai */}
          <div className="bg-white rounded-2xl shadow-sm p-6">

            <p className="text-sm text-gray-500">
              Selesai
            </p>

            <h2 className="text-3xl font-bold text-green-600 mt-2">
              {
                pengajuan.filter(
                  (item) => item.status === "Selesai"
                ).length
              }
            </h2>

          </div>

        </div>


        {/* =====================================================
            DAFTAR PENGAJUAN
        ===================================================== */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">

          <div className="p-6 border-b border-gray-100">

            <h2 className="text-xl font-bold text-gray-900">
              Daftar Pengajuan
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Kades hanya dapat melihat informasi pengajuan masyarakat.
            </p>

          </div>


          {/* =====================================================
              DESKTOP TABLE
          ===================================================== */}
          <div className="hidden md:block overflow-x-auto">

            <table className="w-full">

              <thead className="bg-gray-50">

                <tr>

                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                    No
                  </th>

                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                    Nama Pemohon
                  </th>

                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                    Layanan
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

                {pengajuan.map((item, index) => (

                  <tr
                    key={item.id}
                    className="border-t border-gray-100 hover:bg-gray-50 transition"
                  >

                    <td className="px-6 py-5 text-sm text-gray-600">
                      {index + 1}
                    </td>


                    <td className="px-6 py-5">

                      <p className="font-semibold text-gray-900">
                        {item.nama}
                      </p>

                    </td>


                    <td className="px-6 py-5 text-sm text-gray-600">
                      {item.layanan}
                    </td>


                    <td className="px-6 py-5 text-sm text-gray-600">
                      {item.tanggal}
                    </td>


                    <td className="px-6 py-5">

                      <span
                        className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${
                          item.status === "Menunggu"
                            ? "bg-yellow-100 text-yellow-700"
                            : item.status === "Diproses"
                            ? "bg-blue-100 text-blue-700"
                            : "bg-green-100 text-green-700"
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


          {/* =====================================================
              MOBILE
          ===================================================== */}
          <div className="md:hidden p-4 space-y-4">

            {pengajuan.map((item) => (

              <div
                key={item.id}
                className="border border-gray-100 rounded-xl p-5"
              >

                <div className="flex justify-between items-start gap-4">

                  <div>

                    <p className="font-bold text-gray-900">
                      {item.nama}
                    </p>

                    <p className="text-sm text-gray-600 mt-1">
                      {item.layanan}
                    </p>

                  </div>


                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${
                      item.status === "Menunggu"
                        ? "bg-yellow-100 text-yellow-700"
                        : item.status === "Diproses"
                        ? "bg-blue-100 text-blue-700"
                        : "bg-green-100 text-green-700"
                    }`}
                  >
                    {item.status}
                  </span>

                </div>


                <div className="mt-4 pt-4 border-t border-gray-100">

                  <p className="text-xs text-gray-400">
                    Tanggal Pengajuan
                  </p>

                  <p className="text-sm text-gray-600 mt-1">
                    {item.tanggal}
                  </p>

                </div>

              </div>

            ))}

          </div>

        </div>


        {/* =====================================================
            CATATAN
        ===================================================== */}
        <div className="mt-6 bg-gray-100 rounded-xl p-4">

          <p className="text-sm text-gray-500">

            <span className="font-semibold text-gray-700">
              Catatan:
            </span>{" "}

            Halaman ini bersifat hanya untuk melihat informasi pengajuan.
            Pengelolaan & perubahan data pengajuan dilakukan oleh Admin Desa.

          </p>

        </div>

      </div>

    </main>
  );
}

export default PengajuanKades;
