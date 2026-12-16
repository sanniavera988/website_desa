import { useNavigate } from "react-router-dom";
import { useAppContext } from "../../hooks/useAppContext";

import {
  UsersIcon,
  HomeIcon,
  BuildingOffice2Icon,
  MapPinIcon,
  ClipboardDocumentListIcon,
  NewspaperIcon,
  BanknotesIcon,
  ChartBarIcon,
  WrenchScrewdriverIcon,
  DocumentTextIcon,
  EnvelopeIcon,
  InformationCircleIcon,
  ArrowRightIcon,
  ArrowRightOnRectangleIcon,
} from "@heroicons/react/24/outline";

function Kades() {
  const navigate = useNavigate();
  const { profil, layanan } = useAppContext();

  return (
    <main className="min-h-screen bg-gray-50">

      {/* ================= NAVBAR ================= */}
      <header className="fixed top-0 left-0 right-0 h-18 bg-white border-b border-gray-200 z-50">
        <div className="max-w-7xl mx-auto px-5 md:px-8 h-full">
          <div className="h-full flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-white border border-gray-200 shadow-sm flex items-center justify-center overflow-hidden p-1">
                <img
                  src="/logokab.jpg"
                  alt="Logo Desa Sembon"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h1 className="text-lg md:text-xl font-bold text-gray-900">
                  Dashboard Kepala Desa
                </h1>
                <p className="text-xs md:text-sm text-gray-500">
                  Desa Sembon
                </p>
              </div>
            </div>

            <button
                          onClick={() => navigate("/home")}
                          className="px-4 py-2.5 text-sm font-semibold text-red-600 border border-red-200 rounded-lg hover:bg-red-50 transition flex items-center gap-2"
                        >
                          <ArrowRightOnRectangleIcon className="w-4 h-4" />
                          <span className="hidden sm:inline">Keluar dari Dashboard Kades</span>
                        </button>
          </div>
        </div>
      </header>

      {/* ================= CONTENT ================= */}
      <div className="max-w-7xl mx-auto px-5 md:px-8 pt-25 pb-8">

        {/* ================= WELCOME ================= */}
        <section className="bg-blue-600 rounded-2xl p-6 md:p-8 text-white mb-8 shadow-sm">
          <p className="text-blue-100 text-sm font-medium mb-2">
            Selamat Datang di Dashboard
          </p>
          <h2 className="text-2xl md:text-3xl font-bold mb-3">
            Kepala Desa Sembon
          </h2>
          <p className="text-sm md:text-base text-blue-100 max-w-2xl leading-relaxed">
            Pantau perkembangan pemerintahan, pelayanan,
            pembangunan, dan informasi Desa Sembon melalui
            dashboard ini.
          </p>
        </section>

        {/* ================= STATISTIK ================= */}
        <section className="mb-10">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                Ringkasan Desa Sembon
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                Data Singkat Dari Desa Sembon
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">

            {/* Penduduk */}
                        <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm hover:shadow-lg transition-shadow duration-300">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center">
                  <UsersIcon className="w-5 h-5 text-blue-600" />
                </div>
                <p className="text-sm text-gray-500">Penduduk</p>
              </div>
              <h3 className="text-2xl font-bold text-gray-900">
                {profil.jumlahPenduduk || "5.240"}
              </h3>
              <p className="text-xs text-gray-400 mt-1">Jiwa</p>
            </div>

            {/* KK */}
                        <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm hover:shadow-lg transition-shadow duration-300">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-green-50 flex items-center justify-center">
                  <HomeIcon className="w-5 h-5 text-green-600" />
                </div>
                <p className="text-sm text-gray-500">Kepala Keluarga</p>
              </div>
              <h3 className="text-2xl font-bold text-gray-900">
                {profil.jumlahKK || "1.680"}
              </h3>
              <p className="text-xs text-gray-400 mt-1">Keluarga</p>
            </div>

            {/* Dusun */}
                        <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm hover:shadow-lg transition-shadow duration-300">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-yellow-50 flex items-center justify-center">
                  <BuildingOffice2Icon className="w-5 h-5 text-yellow-600" />
                </div>
                <p className="text-sm text-gray-500">Dusun</p>
              </div>
              <h3 className="text-2xl font-bold text-gray-900">
                {profil.jumlahDusun || "4"}
              </h3>
              <p className="text-xs text-gray-400 mt-1">Dusun</p>
            </div>

            {/* RT */}
                        <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm hover:shadow-lg transition-shadow duration-300">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-purple-50 flex items-center justify-center">
                  <MapPinIcon className="w-5 h-5 text-purple-600" />
                </div>
                <p className="text-sm text-gray-500">RT</p>
              </div>
              <h3 className="text-2xl font-bold text-gray-900">
                {profil.jumlahRT || "24"}
              </h3>
              <p className="text-xs text-gray-400 mt-1">RT</p>
            </div>

          </div>
        </section>

        {/* ================= MENU UTAMA ================= */}
        <section>

          <div className="mb-5">
            <h2 className="text-xl font-bold text-gray-900">
              Menu Kepala Desa
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Kelola & Pantau Informasi Dari Desa Sembon
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">

            {/* Persetujuan Layanan */}
                                    <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-lg transition-shadow duration-300">
                          <div className="flex items-start justify-between mb-5">
                            <div className="w-11 h-11 rounded-lg bg-blue-50 flex items-center justify-center">
                              <ClipboardDocumentListIcon className="w-6 h-6 text-blue-600" />
                            </div>
                            <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full">
                              Layanan
                            </span>
                          </div>
                          <h3 className="text-lg font-bold text-gray-900 mb-2">
                            Persetujuan Layanan
                          </h3>
                          <p className="text-sm text-gray-500 leading-relaxed mb-5">
                            Periksa & pantau pengajuan layanan administrasi
                            masyarakat Desa Sembon.
                          </p>
                          <div className="mb-4 p-3 bg-blue-50 rounded-lg">
                            <div className="text-sm font-medium text-blue-800 mb-2">Jumlah Layanan Tersedia: {layanan?.filter(l => l.status === 'Aktif').length || 0}</div>
                            <div className="text-xs text-blue-700">Kategori: Surat Keterangan, Surat Pengantar</div>
                          </div>
                          <button
                            onClick={() => navigate("/kades/layanankades")}
                            className="text-sm text-blue-600 font-semibold hover:text-blue-800 transition flex items-center gap-1"
                          >
                            Lihat Pengajuan
                            <ArrowRightIcon className="w-4 h-4" />
                          </button>
                        </div>

            {/* Pesan Warga */}
                        <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-lg transition-shadow duration-300">
              <div className="flex items-start justify-between mb-5">
                <div className="w-11 h-11 rounded-lg bg-purple-50 flex items-center justify-center">
                  <EnvelopeIcon className="w-6 h-6 text-purple-600" />
                </div>
                <span className="text-xs font-medium text-purple-600 bg-purple-50 px-2.5 py-1 rounded-full">Aspirasi</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Pesan Warga</h3>
              <p className="text-sm text-gray-500 leading-relaxed mb-5">Lihat pesan & pertanyaan yang dikirim warga melalui formulir kontak.</p>
              <button onClick={() => navigate("/kades/pesanwargakades")} className="text-sm text-blue-600 font-semibold hover:text-blue-800 transition flex items-center gap-1">
                Lihat Pesan <ArrowRightIcon className="w-4 h-4" />
              </button>
            </div>

            {/* Berita */}
                        <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-lg transition-shadow duration-300">
              <div className="flex items-start justify-between mb-5">
                <div className="w-11 h-11 rounded-lg bg-green-50 flex items-center justify-center">
                  <NewspaperIcon className="w-6 h-6 text-green-600" />
                </div>
                <span className="text-xs font-medium text-green-600 bg-green-50 px-2.5 py-1 rounded-full">
                  Informasi
                </span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                Berita Desa
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed mb-5">
                Pantau berita & informasi kegiatan terbaru
                Desa Sembon.
              </p>
              <button
                onClick={() => navigate("/kades/beritakades")}
                className="text-sm text-blue-600 font-semibold hover:text-blue-800 transition flex items-center gap-1"
              >
                Lihat Berita
                <ArrowRightIcon className="w-4 h-4" />
              </button>
            </div>

            {/* Transparansi */}
                        <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-lg transition-shadow duration-300">
              <div className="flex items-start justify-between mb-5">
                <div className="w-11 h-11 rounded-lg bg-yellow-50 flex items-center justify-center">
                  <BanknotesIcon className="w-6 h-6 text-yellow-600" />
                </div>
                <span className="text-xs font-medium text-yellow-600 bg-yellow-50 px-2.5 py-1 rounded-full">
                  Keuangan
                </span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                Transparansi Desa
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed mb-5">
                Pantau informasi anggaran, pembangunan, dan
                transparansi Desa Sembon.
              </p>
              <button
                onClick={() => navigate("/kades/transparansikades")}
                className="text-sm text-blue-600 font-semibold hover:text-blue-800 transition flex items-center gap-1"
              >
                Lihat Transparansi
                <ArrowRightIcon className="w-4 h-4" />
              </button>
            </div>

            {/* Data Desa */}
                        <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-lg transition-shadow duration-300">
              <div className="flex items-start justify-between mb-5">
                <div className="w-11 h-11 rounded-lg bg-purple-50 flex items-center justify-center">
                  <ChartBarIcon className="w-6 h-6 text-purple-600" />
                </div>
                <span className="text-xs font-medium text-purple-600 bg-purple-50 px-2.5 py-1 rounded-full">
                  Data
                </span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                Data Desa
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed mb-5">
                Lihat informasi statistik & data Desa Sembon
                secara ringkas.
              </p>
              <button
                onClick={() => navigate("/kades/datadesakades")}
                className="text-sm text-blue-600 font-semibold hover:text-blue-800 transition flex items-center gap-1"
              >
                Lihat Data
                <ArrowRightIcon className="w-4 h-4" />
              </button>
            </div>

            {/* Pembangunan */}
                        <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-lg transition-shadow duration-300">
              <div className="flex items-start justify-between mb-5">
                <div className="w-11 h-11 rounded-lg bg-orange-50 flex items-center justify-center">
                  <WrenchScrewdriverIcon className="w-6 h-6 text-orange-600" />
                </div>
                <span className="text-xs font-medium text-orange-600 bg-orange-50 px-2.5 py-1 rounded-full">
                  Program
                </span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                Pembangunan Desa
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed mb-5">
                Pantau perkembangan pembangunan & program
                Desa Sembon.
              </p>
              <button
                onClick={() => navigate("/kades/pembangunandesakades")}
                className="text-sm text-blue-600 font-semibold hover:text-blue-800 transition flex items-center gap-1"
              >
                Lihat Pembangunan
                <ArrowRightIcon className="w-4 h-4" />
              </button>
            </div>

            {/* Laporan */}
                        <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-lg transition-shadow duration-300">
              <div className="flex items-start justify-between mb-5">
                <div className="w-11 h-11 rounded-lg bg-red-50 flex items-center justify-center">
                  <DocumentTextIcon className="w-6 h-6 text-red-600" />
                </div>
                <span className="text-xs font-medium text-red-600 bg-red-50 px-2.5 py-1 rounded-full">
                  Laporan
                </span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                Laporan Desa
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed mb-5">
                Lihat ringkasan laporan kegiatan & pemerintahan
                Desa Sembon.
              </p>
              <button
                onClick={() => navigate("/kades/laporandesakades")}
                className="text-sm text-blue-600 font-semibold hover:text-blue-800 transition flex items-center gap-1"
              >
                Lihat Laporan
                <ArrowRightIcon className="w-4 h-4" />
              </button>
            </div>

          </div>

        </section>

        {/* ================= INFORMASI ================= */}
        <section className="mt-8">

                  <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-lg transition-shadow duration-300">

            <div className="flex items-start gap-4">

              <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center flex-shrink-0">
                <InformationCircleIcon className="w-5 h-5 text-blue-600" />
              </div>

              <div>

                <h2 className="text-base font-bold text-gray-900 mb-1">
                  Informasi Dashboard
                </h2>

                <p className="text-sm text-gray-500 leading-relaxed">
                  Dashboard Kepala Desa digunakan untuk memantau
                  perkembangan administrasi, pelayanan masyarakat,
                  pembangunan, berita, serta transparansi Desa Sembon.
                </p>

              </div>

            </div>

          </div>

        </section>

        {/* ================= LOGOUT ================= */}
        <div className="flex justify-center py-8">

          <button
            onClick={() => navigate("/home")}
            className="px-6 py-2.5 bg-white border border-red-200 text-red-500 rounded-lg text-sm font-semibold hover:bg-red-50 transition flex items-center gap-2"
          >
            <ArrowRightOnRectangleIcon className="w-5 h-5" />
            Keluar dari Dashboard Kades
          </button>

        </div>

      </div>

    </main>
  );
}

export default Kades;
