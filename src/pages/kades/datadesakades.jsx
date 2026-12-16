import { useNavigate } from "react-router-dom";
import {
  BuildingOffice2Icon,
  UsersIcon,
  HomeIcon,
  MapPinIcon,
  ArrowLeftIcon,
} from "@heroicons/react/24/outline";

function DataDesaKades() {
  const navigate = useNavigate();

  // Data desa sementara
  const dataDesa = {
    namaDesa: "Desa Sembon",
    kecamatan: "Kecamatan Sembon",
    kabupaten: "Kabupaten Tulungagung",
    provinsi: "Jawa Timur",
    kodePos: "66284",
    luasWilayah: "4,25 km²",
    jumlahDusun: "4 Dusun",
    jumlahPenduduk: "5.248 Jiwa",
    jumlahKepalaKeluarga: "1.624 KK",
    kepalaDesa: "Kepala Desa Sembon",
    alamatKantor: "Jl. Raya Desa Sembon",
    email: "desasembon@gmail.com",
    telepon: "0355-XXXXXX",
  };

  return (
    <main className="min-h-screen bg-gray-50 p-6 md:p-10">

      <div className="max-w-7xl mx-auto">

        {/* ================= HEADER ================= */}
        <div className="flex items-start justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
              Data Desa
            </h1>
            <p className="text-gray-500 mt-2">
              Informasi umum dan data Desa Sembon.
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
              <BuildingOffice2Icon className="w-6 h-6" />
            </div>

            <div>

              <h2 className="font-bold text-gray-900">
                Informasi Data Desa
              </h2>

              <p className="text-sm text-gray-600 mt-1">
                Kepala Desa dapat melihat informasi & data umum
                Desa Sembon melalui halaman ini.
              </p>

            </div>

          </div>

        </div>

        {/* ================= RINGKASAN ================= */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">

          {/* Penduduk */}
                    <div className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-300 p-6">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm text-gray-500">
                  Jumlah Penduduk
                </p>

                <h2 className="text-2xl font-bold text-gray-900 mt-2">
                  {dataDesa.jumlahPenduduk}
                </h2>

              </div>

              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                <UsersIcon className="w-6 h-6" />
              </div>

            </div>

          </div>

          {/* Kepala Keluarga */}
                    <div className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-300 p-6">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm text-gray-500">
                  Kepala Keluarga
                </p>

                <h2 className="text-2xl font-bold text-gray-900 mt-2">
                  {dataDesa.jumlahKepalaKeluarga}
                </h2>

              </div>

              <div className="w-12 h-12 bg-green-50 text-green-600 rounded-xl flex items-center justify-center flex-shrink-0">
                <HomeIcon className="w-6 h-6" />
              </div>

            </div>

          </div>

          {/* Dusun */}
                    <div className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-300 p-6">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm text-gray-500">
                  Jumlah Dusun
                </p>

                <h2 className="text-2xl font-bold text-gray-900 mt-2">
                  {dataDesa.jumlahDusun}
                </h2>

              </div>

              <div className="w-12 h-12 bg-yellow-50 text-yellow-600 rounded-xl flex items-center justify-center flex-shrink-0">
                <MapPinIcon className="w-6 h-6" />
              </div>

            </div>

          </div>

        </div>

        {/* ================= DATA IDENTITAS DESA ================= */}
                <div className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden mb-8">

          <div className="p-6 border-b border-gray-100">

            <h2 className="text-xl font-bold text-gray-900">
              Identitas Desa
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Informasi identitas & wilayah administrasi Desa Sembon.
            </p>

          </div>

          <div className="p-6">

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6">

              {/* Nama Desa */}
              <div>
                <p className="text-sm text-gray-500 mb-1">
                  Nama Desa
                </p>

                <p className="font-semibold text-gray-900">
                  {dataDesa.namaDesa}
                </p>
              </div>

              {/* Kecamatan */}
              <div>
                <p className="text-sm text-gray-500 mb-1">
                  Kecamatan
                </p>

                <p className="font-semibold text-gray-900">
                  {dataDesa.kecamatan}
                </p>
              </div>

              {/* Kabupaten */}
              <div>
                <p className="text-sm text-gray-500 mb-1">
                  Kabupaten
                </p>

                <p className="font-semibold text-gray-900">
                  {dataDesa.kabupaten}
                </p>
              </div>

              {/* Provinsi */}
              <div>
                <p className="text-sm text-gray-500 mb-1">
                  Provinsi
                </p>

                <p className="font-semibold text-gray-900">
                  {dataDesa.provinsi}
                </p>
              </div>

              {/* Kode Pos */}
              <div>
                <p className="text-sm text-gray-500 mb-1">
                  Kode Pos
                </p>

                <p className="font-semibold text-gray-900">
                  {dataDesa.kodePos}
                </p>
              </div>

              {/* Luas Wilayah */}
              <div>
                <p className="text-sm text-gray-500 mb-1">
                  Luas Wilayah
                </p>

                <p className="font-semibold text-gray-900">
                  {dataDesa.luasWilayah}
                </p>
              </div>

            </div>

          </div>

        </div>

        {/* ================= DATA KEPENDUDUKAN ================= */}
                <div className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden mb-8">

          <div className="p-6 border-b border-gray-100">

            <h2 className="text-xl font-bold text-gray-900">
              Data Kependudukan
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Ringkasan data kependudukan Desa Sembon.
            </p>

          </div>

          <div className="p-6">

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

              <div className="bg-gray-50 rounded-xl p-5">

                <p className="text-sm text-gray-500">
                  Jumlah Penduduk
                </p>

                <p className="text-xl font-bold text-gray-900 mt-2">
                  {dataDesa.jumlahPenduduk}
                </p>

              </div>

              <div className="bg-gray-50 rounded-xl p-5">

                <p className="text-sm text-gray-500">
                  Kepala Keluarga
                </p>

                <p className="text-xl font-bold text-gray-900 mt-2">
                  {dataDesa.jumlahKepalaKeluarga}
                </p>

              </div>

              <div className="bg-gray-50 rounded-xl p-5">

                <p className="text-sm text-gray-500">
                  Jumlah Dusun
                </p>

                <p className="text-xl font-bold text-gray-900 mt-2">
                  {dataDesa.jumlahDusun}
                </p>

              </div>

            </div>

          </div>

        </div>

        {/* ================= KONTAK KANTOR DESA ================= */}
                <div className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden">

          <div className="p-6 border-b border-gray-100">

            <h2 className="text-xl font-bold text-gray-900">
              Informasi Kantor Desa
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Informasi kontak & alamat Kantor Desa Sembon.
            </p>

          </div>

          <div className="p-6">

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              <div>

                <p className="text-sm text-gray-500 mb-1">
                  Kepala Desa
                </p>

                <p className="font-semibold text-gray-900">
                  {dataDesa.kepalaDesa}
                </p>

              </div>

              <div>

                <p className="text-sm text-gray-500 mb-1">
                  Alamat Kantor
                </p>

                <p className="font-semibold text-gray-900">
                  {dataDesa.alamatKantor}
                </p>

              </div>

              <div>

                <p className="text-sm text-gray-500 mb-1">
                  Email
                </p>

                <p className="font-semibold text-gray-900">
                  {dataDesa.email}
                </p>

              </div>

              <div>

                <p className="text-sm text-gray-500 mb-1">
                  Nomor Telepon
                </p>

                <p className="font-semibold text-gray-900">
                  {dataDesa.telepon}
                </p>

              </div>

            </div>

          </div>

        </div>

        {/* ================= CATATAN ================= */}
        <div className="mt-6 bg-gray-100 rounded-xl p-4">

          <p className="text-sm text-gray-500">

            <span className="font-semibold text-gray-700">
              Catatan:
            </span>{" "}
            Halaman ini khusus untuk Kepala Desa sebagai media
            pemantauan data Desa Sembon. Data pada halaman ini
            hanya dapat dilihat & tidak dapat ditambah, diubah,
            maupun dihapus oleh Kepala Desa.

          </p>

        </div>

      </div>

    </main>
  );
}

export default DataDesaKades;