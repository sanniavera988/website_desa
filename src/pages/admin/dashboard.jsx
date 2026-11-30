import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "../../hooks/useAppContext";

import {
  ChartBarIcon,
  NewspaperIcon,
  DocumentTextIcon,
  EnvelopeIcon,
  ClipboardDocumentListIcon,
  BanknotesIcon,
  HomeIcon,
  UserGroupIcon,
  ArrowRightOnRectangleIcon,
  UsersIcon,
  GlobeAltIcon,
  CheckCircleIcon,
  InformationCircleIcon,
  ArrowLeftOnRectangleIcon,
  BuildingOffice2Icon,
} from "@heroicons/react/24/outline";

function Admin() {
  const navigate = useNavigate();
  const { berita, profil } = useAppContext();

  const [activeMenu, setActiveMenu] = useState("dashboard");

  const beritaPublished = berita.filter(
    (item) => item.status === "Dipublikasikan",
  ).length;
  const beritaDraft = berita.filter((item) => item.status === "Draft").length;

  // 3 berita terbaru untuk Aktivitas Terbaru
  const beritaTerbaru = berita.slice(0, 3);

  const handleLogout = () => {
    navigate("/login");
  };

  // =====================================================
  // NAVIGASI MENU
  // =====================================================

  const handleMenu = (menu, path) => {
    setActiveMenu(menu);
    navigate(path);
  };

  return (
    <div className="h-screen bg-gray-100 overflow-hidden">
      {/* =====================================================
          SIDEBAR
      ====================================================== */}
      <aside className="hidden md:flex fixed top-0 left-0 w-64 h-screen bg-white border-r border-gray-200 flex-col z-50">
        {/* ================= LOGO ================= */}
        <button
          onClick={() => navigate("/login")}
          className="h-20 px-5 flex items-center border-b border-gray-100 flex-shrink-0 w-full text-left hover:bg-gray-50 transition cursor-pointer"
          title="Kembali ke Login"
        >
          <div className="w-11 h-11 rounded-full bg-white shadow-sm overflow-hidden p-1 flex-shrink-0">
            <img
              src="/logokab.jpg"
              alt="Logo Desa Sembon"
              className="w-full h-full object-contain"
            />
          </div>

          <div className="ml-3">
            <h1 className="font-bold text-gray-900">Desa Sembon</h1>

            <p className="text-xs text-gray-500">Admin Dashboard</p>
          </div>
        </button>

        {/* ================= MENU SIDEBAR ================= */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {/* Dashboard */}
          <button
            onClick={() => handleMenu("dashboard", "/admin")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition ${
              activeMenu === "dashboard"
                ? "bg-blue-600 text-white shadow-sm"
                : "text-gray-600 hover:bg-blue-50 hover:text-blue-600"
            }`}
          >
            <ChartBarIcon className="h-5 w-5" />
            Dashboard
          </button>

          {/* Berita */}
          <button
            onClick={() => handleMenu("berita", "/admin/beritaadmin")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition ${
              activeMenu === "berita"
                ? "bg-blue-600 text-white shadow-sm"
                : "text-gray-600 hover:bg-blue-50 hover:text-blue-600"
            }`}
          >
            <NewspaperIcon className="h-5 w-5" />
            Berita
          </button>

          {/* Layanan */}
          <button
            onClick={() => handleMenu("layanan", "/admin/layananadmin")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition ${
              activeMenu === "layanan"
                ? "bg-blue-600 text-white shadow-sm"
                : "text-gray-600 hover:bg-blue-50 hover:text-blue-600"
            }`}
          >
            <DocumentTextIcon className="h-5 w-5" />
            Layanan
          </button>

          {/* Pengajuan */}
          <button
            onClick={() =>
              handleMenu("pengajuan", "/admin/pengajuanwargaadmin")
            }
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition ${
              activeMenu === "pengajuan"
                ? "bg-blue-600 text-white shadow-sm"
                : "text-gray-600 hover:bg-blue-50 hover:text-blue-600"
            }`}
          >
            <ClipboardDocumentListIcon className="h-5 w-5" />
            Pengajuan Warga
          </button>

          <button
            onClick={() => handleMenu("pesan", "/admin/pesanwargaadmin")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition ${
              activeMenu === "pesan"
                ? "bg-blue-600 text-white shadow-sm"
                : "text-gray-600 hover:bg-blue-50 hover:text-blue-600"
            }`}
          >
            <EnvelopeIcon className="h-5 w-5" />
            Pesan Warga
          </button>

          {/* Transparansi */}
          <button
            onClick={() =>
              handleMenu("transparansi", "/admin/transparansiadmin")
            }
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition ${
              activeMenu === "transparansi"
                ? "bg-blue-600 text-white shadow-sm"
                : "text-gray-600 hover:bg-blue-50 hover:text-blue-600"
            }`}
          >
            <BanknotesIcon className="h-5 w-5" />
            Transparansi
          </button>

          {/* Profil */}
          <button
            onClick={() => handleMenu("profil", "/admin/profildesaadmin")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition ${
              activeMenu === "profil"
                ? "bg-blue-600 text-white shadow-sm"
                : "text-gray-600 hover:bg-blue-50 hover:text-blue-600"
            }`}
          >
            <HomeIcon className="h-5 w-5" />
            Profil Desa
          </button>

          {/* Pemerintahan Desa */}
          <button
            onClick={() =>
              handleMenu("pemerintahan", "/admin/pemerintahan-desa")
            }
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition ${
              activeMenu === "pemerintahan"
                ? "bg-blue-600 text-white shadow-sm"
                : "text-gray-600 hover:bg-blue-50 hover:text-blue-600"
            }`}
          >
            <UsersIcon className="h-5 w-5" />
            Pemerintahan Desa
          </button>

          {/* Data Seed */}
          <button
            onClick={() =>
              handleMenu("dataSeed", "/admin/data-seed")
            }
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition ${
              activeMenu === "dataSeed"
                ? "bg-blue-600 text-white shadow-sm"
                : "text-gray-600 hover:bg-blue-50 hover:text-blue-600"
            }`}
          >
            <CheckCircleIcon className="h-5 w-5" />
            Buat Data Sample
          </button>

          {/* Website Content */}
          <button
            onClick={() =>
              handleMenu("websiteContent", "/admin/website-content")
            }
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition ${
              activeMenu === "websiteContent"
                ? "bg-blue-600 text-white shadow-sm"
                : "text-gray-600 hover:bg-blue-50 hover:text-blue-600"
            }`}
          >
            <GlobeAltIcon className="h-5 w-5" />
            Konten Website
          </button>
        </nav>

        {/* ================= LOGOUT ================= */}
        <div className="p-4 border-t border-gray-100 flex-shrink-0">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-red-600 hover:bg-red-50 transition"
          >
            <ArrowRightOnRectangleIcon className="h-5 w-5" />
            Keluar
          </button>
        </div>
      </aside>

      {/* =====================================================
          MAIN AREA
      ====================================================== */}
      <main className="md:ml-64 h-screen">
        {/* =================================================
            TOPBAR
        ================================================== */}
        <header className="fixed top-0 right-0 left-0 md:left-64 h-20 bg-white border-b border-gray-200 flex items-center justify-between px-6 md:px-8 z-40">
          <div>
            <h2 className="text-xl font-bold text-gray-900">Dashboard Admin</h2>

            <p className="text-sm text-gray-500 mt-1">
              Sistem Informasi Desa Sembon
            </p>
          </div>

          {/* ================= ADMIN ================= */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:block text-right">
              <p className="text-sm font-semibold text-gray-900">
                Admin Desa Sembon
              </p>

              <p className="text-xs text-gray-500">Administrator</p>
            </div>

            <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
              A
            </div>
          </div>
        </header>

        {/* =================================================
            AREA CONTENT
        ================================================== */}
        <div className="h-screen overflow-y-auto pt-20">
          <div className="p-6 md:p-8">
            {/* =================================================
                WELCOME
            ================================================== */}
            <section className="bg-blue-600 rounded-2xl p-7 md:p-8 text-white mb-8">
              <p className="text-blue-100 text-sm font-medium mb-2">
                ADMINISTRATOR DESA
              </p>

              <h1 className="text-2xl md:text-3xl font-bold mb-3">
                Selamat Datang, Admin Desa Sembon
              </h1>

              <p className="text-blue-100 max-w-2xl">
                Kelola informasi, berita, pelayanan, transparansi, dan
                administrasi Desa Sembon melalui dashboard admin.
              </p>
            </section>

            {/* =================================================
                STATISTIK
            ================================================== */}
            <section className="mb-8">
              <div className="mb-5">
                <h2 className="text-xl font-bold text-gray-900">
                  Ringkasan Desa
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Informasi singkat mengenai data Website Desa Sembon.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {/* Penduduk */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center mb-5">
                    <UserGroupIcon className="w-6 h-6 text-blue-600" />
                  </div>

                  <p className="text-sm text-gray-500">Jumlah Penduduk</p>

                  <h3 className="text-2xl font-bold text-gray-900 mt-2">
                    {profil?.jumlahPenduduk || "5.240"}
                  </h3>
                </div>

                {/* KK */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                  <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center mb-5">
                    <HomeIcon className="w-6 h-6 text-green-600" />
                  </div>

                  <p className="text-sm text-gray-500">Kepala Keluarga</p>

                  <h3 className="text-2xl font-bold text-gray-900 mt-2">
                    {profil?.jumlahKK || "1.680"}
                  </h3>
                </div>

                {/* Dusun */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                  <div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center mb-5">
                    <BuildingOffice2Icon className="w-6 h-6 text-purple-600" />
                  </div>

                  <p className="text-sm text-gray-500">Jumlah Dusun</p>

                  <h3 className="text-2xl font-bold text-gray-900 mt-2">
                    {profil?.jumlahDusun || "4"}
                  </h3>
                </div>

                {/* RT */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                  <div className="w-12 h-12 rounded-xl bg-yellow-50 flex items-center justify-center mb-5">
                    <HomeIcon className="w-6 h-6 text-yellow-600" />
                  </div>

                  <p className="text-sm text-gray-500">Jumlah RT</p>

                  <h3 className="text-2xl font-bold text-gray-900 mt-2">
                    {profil?.jumlahRT || "24"}
                  </h3>
                </div>

                {/* Berita */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                  <div className="w-12 h-12 rounded-xl bg-yellow-50 flex items-center justify-center mb-5">
                    <NewspaperIcon className="w-6 h-6 text-yellow-600" />
                  </div>

                  <p className="text-sm text-gray-500">Total Berita</p>

                  <h3 className="text-2xl font-bold text-gray-900 mt-2">
                    {berita.length}
                  </h3>
                </div>

                {/* Berita Dipublikasikan */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                  <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center mb-5">
                    <CheckCircleIcon className="w-6 h-6 text-green-600" />
                  </div>

                  <p className="text-sm text-gray-500">Dipublikasikan</p>

                  <h3 className="text-2xl font-bold text-gray-900 mt-2">
                    {beritaPublished}
                  </h3>
                </div>

                {/* Berita Draft */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                  <div className="w-12 h-12 rounded-xl bg-yellow-50 flex items-center justify-center mb-5">
                    <DocumentTextIcon className="w-6 h-6 text-yellow-600" />
                  </div>

                  <p className="text-sm text-gray-500">Draft</p>

                  <h3 className="text-2xl font-bold text-gray-900 mt-2">
                    {beritaDraft}
                  </h3>
                </div>

                {/* Pengajuan */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                  <div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center mb-5">
                    <ClipboardDocumentListIcon className="w-6 h-6 text-purple-600" />
                  </div>

                  <p className="text-sm text-gray-500">Pengajuan Baru</p>

                  <h3 className="text-2xl font-bold text-gray-900 mt-2">12</h3>
                </div>
              </div>
            </section>

            {/* =================================================
                AKSI CEPAT
            ================================================== */}
            <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-8">
              <div className="mb-6">
                <h2 className="text-xl font-bold text-gray-900">Aksi Cepat</h2>

                <p className="text-sm text-gray-500 mt-1">
                  Pilih menu yang ingin dikelola.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Kelola Berita */}
                <button
                  onClick={() => handleMenu("berita", "/admin/beritaadmin")}
                  className="text-left p-5 rounded-xl border border-gray-200 hover:border-blue-400 hover:bg-blue-50 transition"
                >
                  <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center mb-4">
                    <NewspaperIcon className="w-5 h-5 text-blue-600" />
                  </div>

                  <h3 className="font-bold text-gray-900">Kelola Berita</h3>

                  <p className="text-sm text-gray-500 mt-2">
                    Tambah, edit, dan hapus berita desa.
                  </p>
                </button>

                {/* Kelola Layanan */}
                <button
                  onClick={() => handleMenu("layanan", "/admin/layananadmin")}
                  className="text-left p-5 rounded-xl border border-gray-200 hover:border-blue-400 hover:bg-blue-50 transition"
                >
                  <div className="w-10 h-10 rounded-lg bg-green-50 flex items-center justify-center mb-4">
                    <DocumentTextIcon className="w-5 h-5 text-green-600" />
                  </div>

                  <h3 className="font-bold text-gray-900">Kelola Layanan</h3>

                  <p className="text-sm text-gray-500 mt-2">
                    Kelola layanan administrasi desa.
                  </p>
                </button>

                {/* Pengajuan */}
                <button
                  onClick={() =>
                    handleMenu("pengajuan", "/admin/pengajuanwargaadmin")
                  }
                  className="text-left p-5 rounded-xl border border-gray-200 hover:border-blue-400 hover:bg-blue-50 transition"
                >
                  <div className="w-10 h-10 rounded-lg bg-purple-50 flex items-center justify-center mb-4">
                    <ClipboardDocumentListIcon className="w-5 h-5 text-purple-600" />
                  </div>

                  <h3 className="font-bold text-gray-900">Pengajuan Warga</h3>

                  <p className="text-sm text-gray-500 mt-2">
                    Periksa pengajuan layanan warga.
                  </p>
                </button>

                {/* Website Desa */}
                <button
                  onClick={() => navigate("/home")}
                  className="text-left p-5 rounded-xl border border-gray-200 hover:border-blue-400 hover:bg-blue-50 transition"
                >
                  <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center mb-4">
                    <GlobeAltIcon className="w-5 h-5 text-gray-600" />
                  </div>

                  <h3 className="font-bold text-gray-900">Website Desa</h3>

                  <p className="text-sm text-gray-500 mt-2">
                    Kembali ke website Desa Sembon.
                  </p>
                </button>
              </div>
            </section>

            {/* =================================================
                AKTIVITAS TERBARU
            ================================================== */}
            <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-8">
              <div className="mb-6">
                <h2 className="text-xl font-bold text-gray-900">
                  Aktivitas Terbaru
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Aktivitas terbaru pada sistem Desa Sembon.
                </p>
              </div>

              <div className="space-y-4">
                {beritaTerbaru.length > 0 ? (
                  beritaTerbaru.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-4 p-4 rounded-xl bg-gray-50"
                    >
                      <div className="w-11 h-11 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                        <NewspaperIcon className="w-5 h-5 text-blue-600" />
                      </div>

                      <div className="flex-1">
                        <p className="font-semibold text-gray-900 text-sm">
                          Berita baru ditambahkan
                        </p>

                        <p className="text-sm text-gray-500 mt-1">
                          {item.judul}
                        </p>
                      </div>

                      <span className="text-xs text-gray-400">
                        {item.tanggal || "Baru"}
                      </span>
                    </div>
                  ))
                ) : (
                  <div className="p-4 rounded-xl bg-gray-50 text-sm text-gray-500">
                    Belum ada berita.
                  </div>
                )}
              </div>
            </section>

            {/* =================================================
                INFORMASI TAMBAHAN
            ================================================== */}
            <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-8">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0">
                  <InformationCircleIcon className="w-6 h-6 text-blue-600" />
                </div>

                <div>
                  <h2 className="text-lg font-bold text-gray-900 mb-2">
                    Informasi Dashboard
                  </h2>

                  <p className="text-sm text-gray-500 leading-relaxed">
                    Dashboard Admin Desa Sembon digunakan untuk mengelola
                    informasi, berita, pelayanan masyarakat, pengajuan warga,
                    transparansi, dan profil Desa Sembon.
                  </p>
                </div>
              </div>
            </section>

            {/* =================================================
                LOGOUT
            ================================================== */}
            <div className="flex justify-center pb-8">
              <button
                onClick={() => navigate("/home")}
                className="px-6 py-3 bg-white border border-red-200 text-red-600 rounded-xl text-sm font-semibold hover:bg-red-50 transition flex items-center gap-2"
              >
                <ArrowLeftOnRectangleIcon className="w-5 h-5" />
                Keluar dari Dashboard
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Admin;
