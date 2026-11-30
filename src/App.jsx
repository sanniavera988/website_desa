import { useEffect, useState } from "react";
import { Routes, Route, useLocation, Navigate } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import "./App.css";

// Scroll to top on route change
function ScrollToTop({ children }) {
  const location = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);
  return children;
}

// =====================================================
// FIREBASE
// =====================================================
import { auth, db } from "./firebase";

// =====================================================
// COMPONENTS WEBSITE
// =====================================================
import Navbar from "./components/navbar";
import Footer from "./components/footer";
import AdminSidebar from "./components/AdminSidebar";

// =====================================================
// LOGIN
// =====================================================
import Login from "./pages/login";

// =====================================================
// ADMIN
// =====================================================
import Admin from "./pages/admin/dashboard";
import BeritaAdmin from "./pages/admin/beritaadmin";
import LayananAdmin from "./pages/admin/layananadmin";
import LayananManage from "./pages/admin/layanan-manage";
import PengajuanWargaAdmin from "./pages/admin/pengajuanwargaadmin";
import PesanWargaAdmin from "./pages/admin/pesanwargaadmin";
import TransparansiAdmin from "./pages/admin/transparansiadmin";
import ProfilDesaAdmin from "./pages/admin/profildesaadmin";
import PemerintahanDesaAdmin from "./pages/admin/pemerintahandesaadmin";
import DebugProfil from "./pages/admin/debug-profil";
import DebugBerita from "./pages/admin/debug-berita";
import DataSeed from "./pages/admin/data-seed";
import WebsiteContentAdmin from "./pages/admin/website-content";
import AdminDashboardNew from "./pages/admin/dashboard-new";

// =====================================================
// KEPALA DESA
// =====================================================
import Kades from "./pages/kades/dashboard";
import PengajuanKades from "./pages/kades/layanankades";
import PesanWargaKades from "./pages/kades/pesanwargakades";
import BeritaKades from "./pages/kades/beritakades";
import TransparansiKades from "./pages/kades/trasnparansikades";
import DataDesaKades from "./pages/kades/datadesakades";
import PembangunanDesaKades from "./pages/kades/pembangunandesakades";
import LaporanDesaKades from "./pages/kades/laporandesakades";

// =====================================================
// WEBSITE DESA
// =====================================================
import Home from "./pages/home";
import Profil from "./pages/profil";
import Berita from "./pages/berita";
import Layanan from "./pages/layanan";
import Transparansi from "./pages/transparansi";
import Kontak from "./pages/kontak";
import TrackingPesan from "./pages/tracking-pesan";

function ProtectedRoute({ role, children }) {
  const [status, setStatus] = useState("checking");

  useEffect(() => {
    let active = true;

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        if (active) setStatus("denied");
        return;
      }

      try {
        const userSnap = await getDoc(doc(db, "users", user.uid));
        const userRole = userSnap.exists() ? userSnap.data().role : null;

        if (active) {
          setStatus(userRole === role ? "allowed" : "denied");
        }
      } catch (error) {
        console.error("Gagal memeriksa hak akses:", error);
        if (active) setStatus("denied");
      }
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, [role]);

  if (status === "checking") {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-600">
        Memeriksa akses...
      </div>
    );
  }

  if (status === "denied") {
    return <Navigate to="/login" replace />;
  }

  return children;
}

function App() {
  const location = useLocation();

  // =====================================================
  // CEK HALAMAN ADMIN
  // Semua halaman /admin tidak menggunakan
  // Navbar dan Footer website utama.
  // =====================================================
  const isAdminPage = location.pathname.startsWith("/admin");

  // =====================================================
  // CEK HALAMAN KEPALA DESA
  // Semua halaman /kades tidak menggunakan
  // Navbar dan Footer website utama.
  // =====================================================
  const isKadesPage = location.pathname.startsWith("/kades");

  // =====================================================
  // CEK HALAMAN DASHBOARD
  // =====================================================
  const isDashboardPage = isAdminPage || isKadesPage;

  return (
    <div className={`min-h-screen flex flex-col bg-white ${isAdminPage ? "admin-shell" : ""}`}>

      {/* =================================================
          NAVBAR WEBSITE DESA

          Tidak muncul pada:
          /admin/*
          /kades/*
      ================================================= */}
      {!isDashboardPage && <Navbar />}

      {isAdminPage && <AdminSidebar />}

      {/* =================================================
          MAIN
      ================================================= */}
      <main
        className={
          isDashboardPage
            ? "flex-1"
           : location.pathname === "/home" ? "flex-1" : "flex-1 pt-20"
        }
      >

        <ScrollToTop>
          <Routes>

          {/* =================================================
              HALAMAN AWAL
          ================================================= */}
          <Route
            path="/"
            element={<Navigate to="/home" replace />}
          />

          {/* =================================================
              LOGIN
          ================================================= */}
          <Route
            path="/login"
            element={<Login />}
          />

          {/* =================================================
              ADMIN DESA
          ================================================= */}

          {/* Dashboard Admin */}
          <Route
            path="/admin"
            element={<ProtectedRoute role="admin"><Admin /></ProtectedRoute>}
          />

          {/* Dashboard Admin - agar sesuai dengan
              navigate("/admin/dashboard") */}
          <Route
            path="/admin/dashboard"
            element={<ProtectedRoute role="admin"><Admin /></ProtectedRoute>}
          />

          {/* Berita Admin */}
          <Route
            path="/admin/beritaadmin"
            element={<ProtectedRoute role="admin"><BeritaAdmin /></ProtectedRoute>}
          />

          {/* Layanan Admin */}
          <Route
            path="/admin/layananadmin"
            element={<ProtectedRoute role="admin"><LayananAdmin /></ProtectedRoute>}
          />

          {/* Kelola Layanan */}
          <Route
            path="/admin/layanan-manage"
            element={<ProtectedRoute role="admin"><LayananManage /></ProtectedRoute>}
          />

          {/* Pengajuan Warga Admin */}
          <Route
            path="/admin/pengajuanwargaadmin"
            element={<ProtectedRoute role="admin"><PengajuanWargaAdmin /></ProtectedRoute>}
          />

          <Route
            path="/admin/pesanwargaadmin"
            element={<ProtectedRoute role="admin"><PesanWargaAdmin /></ProtectedRoute>}
          />

          {/* Transparansi Admin */}
          <Route
            path="/admin/transparansiadmin"
            element={<ProtectedRoute role="admin"><TransparansiAdmin /></ProtectedRoute>}
          />

          {/* Profil Desa Admin */}
          <Route
            path="/admin/profildesaadmin"
            element={<ProtectedRoute role="admin"><ProfilDesaAdmin /></ProtectedRoute>}
          />

          <Route
            path="/admin/pemerintahan-desa"
            element={<ProtectedRoute role="admin"><PemerintahanDesaAdmin /></ProtectedRoute>}
          />

          {/* Debug Profil */}
          <Route
            path="/admin/debug-profil"
            element={<ProtectedRoute role="admin"><DebugProfil /></ProtectedRoute>}
          />

          {/* Debug Berita */}
          <Route
            path="/admin/debug-berita"
            element={<ProtectedRoute role="admin"><DebugBerita /></ProtectedRoute>}
          />

          {/* Data Seed */}
          <Route
            path="/admin/data-seed"
            element={<ProtectedRoute role="admin"><DataSeed /></ProtectedRoute>}
          />

          {/* Website Content */}
          <Route
            path="/admin/website-content"
            element={<ProtectedRoute role="admin"><WebsiteContentAdmin /></ProtectedRoute>}
          />

          {/* Admin Dashboard Main - Kelola Semua Konten */}
          <Route
            path="/admin/main"
            element={<ProtectedRoute role="admin"><AdminDashboardNew /></ProtectedRoute>}
          />

          {/* =================================================
              KEPALA DESA
          ================================================= */}

          {/* Dashboard Kepala Desa */}
          <Route
            path="/kades"
            element={<ProtectedRoute role="kades"><Kades /></ProtectedRoute>}
          />

          {/* Dashboard Kepala Desa - agar sesuai dengan
              navigate("/kades/dashboard") */}
          <Route
            path="/kades/dashboard"
            element={<ProtectedRoute role="kades"><Kades /></ProtectedRoute>}
          />

          {/* Layanan Kades */}
          <Route
            path="/kades/layanankades"
            element={<ProtectedRoute role="kades"><PengajuanKades /></ProtectedRoute>}
          />

          <Route
            path="/kades/pesanwargakades"
            element={<ProtectedRoute role="kades"><PesanWargaKades /></ProtectedRoute>}
          />

          {/* Berita Kades */}
          <Route
            path="/kades/beritakades"
            element={<ProtectedRoute role="kades"><BeritaKades /></ProtectedRoute>}
          />

          {/* Transparansi Kades */}
          <Route
            path="/kades/transparansikades"
            element={<ProtectedRoute role="kades"><TransparansiKades /></ProtectedRoute>}
          />

          {/* Data Desa Kades */}
          <Route
            path="/kades/datadesakades"
            element={<ProtectedRoute role="kades"><DataDesaKades /></ProtectedRoute>}
          />

          {/* Pembangunan Desa Kades */}
          <Route
            path="/kades/pembangunandesakades"
            element={<ProtectedRoute role="kades"><PembangunanDesaKades /></ProtectedRoute>}
          />

          {/* Laporan Desa Kades */}
          <Route
            path="/kades/laporandesakades"
            element={<ProtectedRoute role="kades"><LaporanDesaKades /></ProtectedRoute>}
          />

          {/* =================================================
              WEBSITE DESA
          ================================================= */}

          {/* Home */}
          <Route
            path="/home"
            element={<Home />}
          />

          {/* Profil */}
          <Route
            path="/profil"
            element={<Profil />}
          />

          {/* Berita */}
          <Route
            path="/berita"
            element={<Berita />}
          />

          {/* Layanan */}
          <Route
            path="/layanan"
            element={<Layanan />}
          />

          {/* Transparansi */}
          <Route
            path="/transparansi"
            element={<Transparansi />}
          />

          {/* Kontak */}
          <Route
            path="/kontak"
            element={<Kontak />}
          />

          {/* Tracking Pesan */}
          <Route
            path="/tracking-pesan"
            element={<TrackingPesan />}
          />

          {/* =================================================
              404
          ================================================= */}
          <Route
            path="*"
            element={
              <div className="min-h-[60vh] flex items-center justify-center px-6">
                <div className="text-center">

                  <div className="text-7xl font-bold text-blue-600 mb-4">
                    404
                  </div>

                  <h1 className="text-2xl font-bold text-gray-900 mb-3">
                    Halaman Tidak Ditemukan
                  </h1>

                  <p className="text-gray-500 mb-6">
                    Halaman yang kamu cari tidak tersedia.
                  </p>

                  <a
                    href="/home"
                    className="
                      inline-block
                      px-6
                      py-3
                      bg-blue-600
                      text-white
                      rounded-lg
                      font-semibold
                      hover:bg-blue-700
                      transition
                    "
                  >
                    Kembali ke Beranda
                  </a>

                </div>
              </div>
            }
          />

        </Routes>
        </ScrollToTop>

      </main>

      {/* =================================================
          FOOTER

          Tidak muncul pada:
          /admin/*
          /kades/*
      ================================================= */}
      {!isDashboardPage && <Footer />}

    </div>
  );
}

export default App;
