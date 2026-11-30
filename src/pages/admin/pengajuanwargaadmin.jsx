import { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { deleteDoc, doc, serverTimestamp, updateDoc } from "firebase/firestore";
import { db } from "../../firebase";
import { useFirestoreCollection } from "../../hooks/useFirestoreCollection";
import { CalendarDaysIcon, ChatBubbleLeftRightIcon } from "@heroicons/react/24/outline";
import { AlertModal, useToast, ToastContainer } from "../../components/AlertModal";

import {
  ChartBarIcon,
  NewspaperIcon,
  DocumentTextIcon,
  ClipboardDocumentListIcon,
  CurrencyDollarIcon,
  HomeIcon,
  UsersIcon,
  ArrowRightOnRectangleIcon,
  ClipboardDocumentCheckIcon,
  ClockIcon,
  ArrowPathIcon,
  CheckCircleIcon,
  MagnifyingGlassIcon,
  EyeIcon,
  TrashIcon,
  XMarkIcon,
  PlayIcon,
  NoSymbolIcon,
} from "@heroicons/react/24/outline";

function PengajuanWargaAdmin() {
  const navigate = useNavigate();

  // Toast system
  const { success, info, toasts, removeToast } = useToast();

  // AlertModal state
  const [alertModal, setAlertModal] = useState(null);

  // Helper to show alert modal
  const showAlert = useCallback((config) => {
    setAlertModal({ ...config, isOpen: true });
  }, []);

  // =====================================================
  // DATA PENGAJUAN WARGA
  // =====================================================

  const { data: pengajuan } = useFirestoreCollection("pengajuan");

  // =====================================================
  // SEARCH
  // =====================================================

  const [search, setSearch] = useState("");

  // =====================================================
  // FILTER STATUS
  // =====================================================

  const [filterStatus, setFilterStatus] = useState("Semua");

  // =====================================================
  // MODAL DETAIL
  // =====================================================

  const [showModal, setShowModal] = useState(false);
  const [selectedPengajuan, setSelectedPengajuan] = useState(null);

  // =====================================================
  // HASIL FILTER
  // =====================================================

  const filteredPengajuan = pengajuan.filter((item) => {
    const keyword = search.toLowerCase();

    const cocokSearch =
      item.nama.toLowerCase().includes(keyword) ||
      item.layanan.toLowerCase().includes(keyword);

    const cocokStatus =
      filterStatus === "Semua" || item.status === filterStatus;

    return cocokSearch && cocokStatus;
  });

  // =====================================================
  // DETAIL
  // =====================================================

  const handleDetail = (item) => {
    setSelectedPengajuan(item);
    setShowModal(true);
  };

  // =====================================================
  // UBAH STATUS
  // =====================================================

  const handleStatus = async (id, statusBaru) => {
    const current = pengajuan.find((item) => item.id === id);
    if (current?.aktif === false || current?.status === "Selesai") {
      showAlert({
        type: "warning",
        title: "Tidak Dapat Diubah",
        message: "Pengajuan yang sudah selesai telah dinonaktifkan dan tidak dapat diubah.",
      });
      return;
    }

    try {
      const selesai = statusBaru === "Selesai";
      await updateDoc(doc(db, "pengajuan", id), {
        status: statusBaru,
        aktif: !selesai,
        updatedAt: serverTimestamp(),
        ...(selesai ? { selesaiPada: serverTimestamp() } : {}),
      });
      setSelectedPengajuan((item) => item ? { ...item, status: statusBaru, aktif: !selesai } : item);
      success("Berhasil", `Status diubah ke ${statusBaru}`);
    } catch (err) {
      console.error("Gagal memperbarui status:", err);
      showAlert({
        type: "error",
        title: "Gagal",
        message: "Status gagal diperbarui di Firebase. Cek koneksi dan coba lagi.",
      });
    }
  };

  // =====================================================
  // MODAL SELESAI (UNDANGAN DATANG KE KANTOR DESA)
  // =====================================================

  const [showSelesaiModal, setShowSelesaiModal] = useState(false);
  const [selesaiTarget, setSelesaiTarget] = useState(null);
  const [undanganTanggal, setUndanganTanggal] = useState("");
  const [undanganJam, setUndanganJam] = useState("");

  const openSelesaiModal = (item) => {
    setSelesaiTarget(item);
    setUndanganTanggal("");
    setUndanganJam("");
    setShowSelesaiModal(true);
  };

  const closeSelesaiModal = () => {
    setShowSelesaiModal(false);
    setSelesaiTarget(null);
    setUndanganTanggal("");
    setUndanganJam("");
  };

  // Simpan status Selesai + pesan undangan, lalu beri tahu warga lewat WhatsApp.
  const handleSelesaiDenganUndangan = async (e) => {
    e.preventDefault();

    const target = selesaiTarget;
    if (!target) return;

    if (!undanganTanggal || !undanganJam) {
      showAlert({
        type: "warning",
        title: "Data Belum Lengkap",
        message: "Mohon isi tanggal dan jam undangan dulu.",
      });
      return;
    }

    const tanggalFormatted = new Date(undanganTanggal + "T00:00:00").toLocaleDateString(
      "id-ID",
      { weekday: "long", day: "numeric", month: "long", year: "numeric" }
    );

    const pesanUndangan =
      `Yth. Bpk/Ibu ${target.nama},\n\n` +
      `Pengajuan layanan Anda dengan nomor NIK ${target.nik} telah selesai diproses.\n\n` +
      `Silakan datang ke Kantor Desa Sembon pada:\n` +
      `\u{1F4C5} Hari/Tanggal  : ${tanggalFormatted}\n` +
      `\u{1F552} Pukul        : ${undanganJam} WIB\n\n` +
      `Bawa dokumen persyaratan yang diperlukan. Terima kasih.`;

    const waNumber = String(target.whatsapp || "").replace(/[^0-9]/g, "");
    const waBase = waNumber.startsWith("0") ? "62" + waNumber.slice(1) : waNumber;
    const waLink = `https://wa.me/${waBase}?text=${encodeURIComponent(pesanUndangan)}`;

    try {
      await updateDoc(doc(db, "pengajuan", target.id), {
        status: "Selesai",
        aktif: false,
        updatedAt: serverTimestamp(),
        selesaiPada: serverTimestamp(),
        undangan: {
          tanggal: undanganTanggal,
          jam: undanganJam,
          pesan: pesanUndangan,
          dikirimPada: serverTimestamp(),
        },
      });

      setSelectedPengajuan((item) =>
        item && item.id === target.id
          ? {
              ...item,
              status: "Selesai",
              aktif: false,
              undangan: { tanggal: undanganTanggal, jam: undanganJam, pesan: pesanUndangan },
            }
          : item
      );

      closeSelesaiModal();

      showAlert({
        type: "confirm",
        title: "Undangan Siap Dikirim",
        message: "Pengajuan telah ditandai Selesai. Buka WhatsApp untuk mengirim pesan undangan ke warga?",
        confirmText: "Buka WhatsApp",
        cancelText: "Nanti Saja",
        onConfirm: () => {
          window.open(waLink, "_blank");
        },
        onCancel: () => {
          info("Tersimpan", "Pesan undangan bisa dikirim ulang lewat tombol WhatsApp nanti.");
        },
      });
    } catch (error) {
      console.error("Gagal menandai selesai:", error);
      showAlert({
        type: "error",
        title: "Gagal",
        message: "Gagal menyimpan status. Cek koneksi dan izin Firebase.",
      });
    }
  };

  // Buka chat WhatsApp untuk warga (dipakai di detail & modal undangan).
  const handleWa = (item) => {
    const waNumber = String(item.whatsapp || "").replace(/[^0-9]/g, "");
    if (!waNumber) {
      showAlert({
        type: "warning",
        title: "Nomor Tidak Tersedia",
        message: "Nomor WhatsApp warga tidak tersedia.",
      });
      return;
    }
    const waBase = waNumber.startsWith("0") ? "62" + waNumber.slice(1) : waNumber;

    // Pakai template undangan yang sudah tersimpan, atau buat baru jika belum ada.
    let pesan = item.undangan?.pesan;
    if (!pesan) {
      const tanggal = item.undangan?.tanggal
        ? new Date(item.undangan.tanggal + "T00:00:00").toLocaleDateString("id-ID", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
          })
        : "-";
      const jam = item.undangan?.jam || "-";
      pesan =
        `Yth. Bpk/Ibu ${item.nama},\n\n` +
        `Pengajuan layanan Anda dengan nomor NIK ${item.nik} telah selesai diproses.\n\n` +
        `Silakan datang ke Kantor Desa Sembon pada:\n` +
        `📅 Hari/Tanggal  : ${tanggal}\n` +
        `🕐 Pukul        : ${jam} WIB\n\n` +
        `Bawa dokumen persyaratan yang diperlukan. Terima kasih.`;
    }

    const waLink = `https://wa.me/${waBase}?text=${encodeURIComponent(pesan)}`;
    window.open(waLink, "_blank");
  };

  // =====================================================
  // HAPUS PENGAJUAN
  // =====================================================

  const handleDelete = async (id) => {
    showAlert({
      type: "confirm",
      title: "Hapus Pengajuan",
      message: "Apakah kamu yakin ingin menghapus pengajuan ini? Data tidak bisa dikembalikan.",
      confirmText: "Hapus",
      cancelText: "Batal",
      onConfirm: async () => {
        try {
          await deleteDoc(doc(db, "pengajuan", id));
          setShowModal(false);
          success("Terhapus", "Pengajuan berhasil dihapus.");
        } catch (err) {
          console.error("Gagal menghapus pengajuan:", err);
          showAlert({
            type: "error",
            title: "Gagal",
            message: "Pengajuan gagal dihapus dari Firebase. Cek koneksi dan coba lagi.",
          });
        }
      },
    });
  };

  // =====================================================
  // STATUS STYLE
  // =====================================================

  const getStatusClass = (status) => {
    if (status === "Menunggu") {
      return "bg-yellow-50 text-yellow-600";
    }

    if (status === "Diproses") {
      return "bg-blue-50 text-blue-600";
    }

    if (status === "Selesai") {
      return "bg-green-50 text-green-600";
    }

    if (status === "Ditolak") {
      return "bg-red-50 text-red-600";
    }

    return "bg-gray-50 text-gray-600";
  };

  return (
    <div className="h-screen bg-gray-100 overflow-hidden">

      {/* =====================================================
          SIDEBAR
      ====================================================== */}

      <aside
        className="
          hidden md:flex
          fixed top-0 left-0
          w-64 h-screen
          bg-white
          border-r border-gray-200
          flex-col
          z-50
        "
      >

        {/* =================================================
            LOGO
        ================================================== */}

        <button
          onClick={() => navigate("/login")}
          className="
            h-20 px-5
            flex items-center
            border-b border-gray-100
            flex-shrink-0
            w-full
            text-left
            hover:bg-gray-50
            transition
          "
        >

          <div
            className="
              w-11 h-11
              rounded-full
              bg-white
              shadow-sm
              overflow-hidden
              p-1
              flex-shrink-0
            "
          >
            <img
              src="/logokab.jpg"
              alt="Logo Desa Sembon"
              className="w-full h-full object-contain"
            />
          </div>

          <div className="ml-3">
            <h1 className="font-bold text-gray-900">
              Desa Sembon
            </h1>

            <p className="text-xs text-gray-500">
              Admin Dashboard
            </p>
          </div>

        </button>


        {/* =================================================
            MENU SIDEBAR
        ================================================== */}

        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">

          {/* Dashboard */}

          <button
            onClick={() => navigate("/admin")}
            className="
              w-full flex items-center gap-3
              px-4 py-3
              rounded-xl
              text-sm font-semibold
              text-gray-600
              hover:bg-blue-50
              hover:text-blue-600
              transition
            "
          >
            <ChartBarIcon className="h-5 w-5" />
            Dashboard
          </button>


          {/* Berita */}

          <button
            onClick={() => navigate("/admin/beritaadmin")}
            className="
              w-full flex items-center gap-3
              px-4 py-3
              rounded-xl
              text-sm font-semibold
              text-gray-600
              hover:bg-blue-50
              hover:text-blue-600
              transition
            "
          >
            <NewspaperIcon className="h-5 w-5" />
            Berita
          </button>


          {/* Layanan */}

          <button
            onClick={() => navigate("/admin/layananadmin")}
            className="
              w-full flex items-center gap-3
              px-4 py-3
              rounded-xl
              text-sm font-semibold
              text-gray-600
              hover:bg-blue-50
              hover:text-blue-600
              transition
            "
          >
            <DocumentTextIcon className="h-5 w-5" />
            Layanan
          </button>


          {/* Pengajuan - AKTIF */}

          <button
            onClick={() => navigate("/admin/pengajuanwargaadmin")}
            className="
              w-full flex items-center gap-3
              px-4 py-3
              rounded-xl
              text-sm font-semibold
              bg-blue-600
              text-white
              shadow-sm
            "
          >
            <ClipboardDocumentListIcon className="h-5 w-5" />
            Pengajuan Warga
          </button>


          {/* Transparansi */}

          <button
            onClick={() => navigate("/admin/transparansiadmin")}
            className="
              w-full flex items-center gap-3
              px-4 py-3
              rounded-xl
              text-sm font-semibold
              text-gray-600
              hover:bg-blue-50
              hover:text-blue-600
              transition
            "
          >
            <CurrencyDollarIcon className="h-5 w-5" />
            Transparansi
          </button>


          {/* Profil */}

          <button
            onClick={() => navigate("/admin/profildesaadmin")}
            className="
              w-full flex items-center gap-3
              px-4 py-3
              rounded-xl
              text-sm font-semibold
              text-gray-600
              hover:bg-blue-50
              hover:text-blue-600
              transition
            "
          >
            <HomeIcon className="h-5 w-5" />
            Profil Desa
          </button>


          {/* Pemerintahan Desa */}

          <button
            onClick={() => navigate("/admin/pemerintahan-desa")}
            className="
              w-full flex items-center gap-3
              px-4 py-3
              rounded-xl
              text-sm font-semibold
              text-gray-600
              hover:bg-blue-50
              hover:text-blue-600
              transition
            "
          >
            <UsersIcon className="h-5 w-5" />
            Pemerintahan Desa
          </button>

        </nav>


        {/* =================================================
            LOGOUT
        ================================================== */}

        <div className="p-4 border-t border-gray-100 flex-shrink-0">

          <button
            onClick={() => navigate("/login")}
            className="
              w-full flex items-center gap-3
              px-4 py-3
              rounded-xl
              text-sm font-semibold
              text-red-600
              hover:bg-red-50
              transition
            "
          >
            <ArrowRightOnRectangleIcon className="h-5 w-5" />
            Keluar
          </button>

        </div>

      </aside>


      {/* =====================================================
          MAIN
      ====================================================== */}

      <main className="md:ml-64 h-screen">


        {/* =================================================
            TOPBAR
        ================================================== */}

        <header
          className="
            fixed
            top-0
            right-0
            left-0
            md:left-64
            h-20
            bg-white
            border-b border-gray-200
            flex items-center justify-between
            px-6 md:px-8
            z-40
          "
        >

          <div>
            <h2 className="text-xl font-bold text-gray-900">
              Pengajuan Warga
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Kelola pengajuan layanan dari warga Desa Sembon
            </p>
          </div>


          {/* ADMIN */}

          <div className="flex items-center gap-3">

            <div className="hidden sm:block text-right">

              <p className="text-sm font-semibold text-gray-900">
                Admin Desa Sembon
              </p>

              <p className="text-xs text-gray-500">
                Administrator
              </p>

            </div>

            <div
              className="
                w-10 h-10
                rounded-full
                bg-blue-600
                text-white
                flex items-center justify-center
                font-bold
              "
            >
              A
            </div>

          </div>

        </header>


        {/* =================================================
            CONTENT
        ================================================== */}

        <div className="h-screen overflow-y-auto pt-20">

          <div className="p-6 md:p-8">


            {/* =================================================
                HEADER HALAMAN
            ================================================== */}

            <section className="mb-6">

              <h1 className="text-2xl font-bold text-gray-900">
                Pengajuan Warga
              </h1>

              <p className="text-sm text-gray-500 mt-1">
                Periksa dan kelola pengajuan layanan administrasi
                yang dikirim oleh warga Desa Sembon.
              </p>

            </section>


            {/* =================================================
                STATISTIK
            ================================================== */}

            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">


              {/* Total */}

              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">

                <div className="flex items-center gap-4">

                  <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                    <ClipboardDocumentCheckIcon className="h-6 w-6" />
                  </div>

                  <div>

                    <p className="text-sm text-gray-500">
                      Total Pengajuan
                    </p>

                    <h3 className="text-2xl font-bold text-gray-900">
                      {pengajuan.length}
                    </h3>

                  </div>

                </div>

              </div>


              {/* Menunggu */}

              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">

                <div className="flex items-center gap-4">

                  <div className="w-11 h-11 rounded-xl bg-yellow-50 text-yellow-600 flex items-center justify-center">
                    <ClockIcon className="h-6 w-6" />
                  </div>

                  <div>

                    <p className="text-sm text-gray-500">
                      Menunggu
                    </p>

                    <h3 className="text-2xl font-bold text-gray-900">
                      {
                        pengajuan.filter(
                          (item) => item.status === "Menunggu"
                        ).length
                      }
                    </h3>

                  </div>

                </div>

              </div>


              {/* Diproses */}

              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">

                <div className="flex items-center gap-4">

                  <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                    <ArrowPathIcon className="h-6 w-6" />
                  </div>

                  <div>

                    <p className="text-sm text-gray-500">
                      Diproses
                    </p>

                    <h3 className="text-2xl font-bold text-gray-900">
                      {
                        pengajuan.filter(
                          (item) => item.status === "Diproses"
                        ).length
                      }
                    </h3>

                  </div>

                </div>

              </div>


              {/* Selesai */}

              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">

                <div className="flex items-center gap-4">

                  <div className="w-11 h-11 rounded-xl bg-green-50 text-green-600 flex items-center justify-center">
                    <CheckCircleIcon className="h-6 w-6" />
                  </div>

                  <div>

                    <p className="text-sm text-gray-500">
                      Selesai
                    </p>

                    <h3 className="text-2xl font-bold text-gray-900">
                      {
                        pengajuan.filter(
                          (item) => item.status === "Selesai"
                        ).length
                      }
                    </h3>

                  </div>

                </div>

              </div>

            </section>


            {/* =================================================
                FILTER
            ================================================== */}

            <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 mb-6">

              <div className="flex flex-col md:flex-row gap-4">

                {/* Search */}

                <div className="flex-1">

                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Cari Pengajuan
                  </label>

                  <div className="relative">

                    <MagnifyingGlassIcon
                      className="
                        absolute
                        left-4
                        top-1/2
                        -translate-y-1/2
                        h-5
                        w-5
                        text-gray-400
                      "
                    />

                    <input
                      type="text"
                      value={search}
                      onChange={(e) =>
                        setSearch(e.target.value)
                      }
                      placeholder="Cari nama warga atau jenis layanan..."
                      className="
                        w-full
                        pl-11 pr-4 py-3
                        border border-gray-200
                        rounded-xl
                        text-sm
                        outline-none
                        focus:border-blue-500
                        focus:ring-2
                        focus:ring-blue-100
                      "
                    />

                  </div>

                </div>


                {/* Status */}

                <div className="w-full md:w-56">

                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Status
                  </label>

                  <select
                    value={filterStatus}
                    onChange={(e) =>
                      setFilterStatus(e.target.value)
                    }
                    className="
                      w-full
                      px-4 py-3
                      border border-gray-200
                      rounded-xl
                      text-sm
                      bg-white
                      outline-none
                      focus:border-blue-500
                    "
                  >

                    <option value="Semua">
                      Semua Status
                    </option>

                    <option value="Menunggu">
                      Menunggu
                    </option>

                    <option value="Diproses">
                      Diproses
                    </option>

                    <option value="Selesai">
                      Selesai
                    </option>

                    <option value="Ditolak">
                      Ditolak
                    </option>

                  </select>

                </div>

              </div>

            </section>


            {/* =================================================
                DAFTAR PENGAJUAN
            ================================================== */}

            <section className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">

              {/* Header */}

              <div className="p-6 border-b border-gray-100">

                <h2 className="text-lg font-bold text-gray-900">
                  Daftar Pengajuan Warga
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  {filteredPengajuan.length} pengajuan ditemukan.
                </p>

              </div>


              {/* =================================================
                  DESKTOP TABLE
              ================================================== */}

              <div className="hidden lg:block overflow-x-auto">

                <table className="w-full">

                  <thead className="bg-gray-50">

                    <tr>

                      <th className="text-left px-6 py-4 text-xs font-bold text-gray-500 uppercase">
                        Warga
                      </th>

                      <th className="text-left px-6 py-4 text-xs font-bold text-gray-500 uppercase">
                        Layanan
                      </th>

                      <th className="text-left px-6 py-4 text-xs font-bold text-gray-500 uppercase">
                        Tanggal
                      </th>

                      <th className="text-left px-6 py-4 text-xs font-bold text-gray-500 uppercase">
                        Status
                      </th>

                      <th className="text-right px-6 py-4 text-xs font-bold text-gray-500 uppercase">
                        Aksi
                      </th>

                    </tr>

                  </thead>


                  <tbody className="divide-y divide-gray-100">

                    {filteredPengajuan.length > 0 ? (

                      filteredPengajuan.map((item) => (

                        <tr
                          key={item.id}
                          className="hover:bg-gray-50 transition"
                        >

                          {/* Warga */}

                          <td className="px-6 py-5">

                            <div className="flex items-center gap-3">

                              <div className="w-11 h-11 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                                {item.nama.charAt(0)}
                              </div>

                              <div>

                                <h3 className="font-semibold text-gray-900">
                                  {item.nama}
                                </h3>

                                <p className="text-xs text-gray-400 mt-1">
                                  NIK: {item.nik}
                                </p>

                              </div>

                            </div>

                          </td>


                          {/* Layanan */}

                          <td className="px-6 py-5">

                            <p className="text-sm font-semibold text-gray-900">
                              {item.layanan}
                            </p>

                          </td>


                          {/* Tanggal */}

                          <td className="px-6 py-5 text-sm text-gray-500">
                            {item.tanggal}
                          </td>


                          {/* Status */}

                          <td className="px-6 py-5">

                            <span
                              className={`
                                inline-flex
                                px-3 py-1
                                rounded-full
                                text-xs
                                font-semibold
                                ${getStatusClass(item.status)}
                              `}
                            >
                              {item.status}
                            </span>

                          </td>


                          {/* Aksi */}

                          <td className="px-6 py-5">

                            <div className="flex flex-col justify-end gap-2">

                              <button
                                onClick={() => handleWa(item)}
                                className="
                                  inline-flex
                                  items-center
                                  gap-1.5
                                  px-3 py-2
                                  rounded-lg
                                  text-xs
                                  font-semibold
                                  text-green-600
                                  bg-green-50
                                  hover:bg-green-100
                                  transition
                                "
                                title="Chat WhatsApp warga"
                              >
                                <ChatBubbleLeftRightIcon className="h-4 w-4" />
                                WhatsApp
                              </button>

                              <button
                                onClick={() =>
                                  handleDetail(item)
                                }
                                className="
                                  inline-flex
                                  items-center
                                  gap-1.5
                                  px-3 py-2
                                  rounded-lg
                                  text-xs
                                  font-semibold
                                  text-blue-600
                                  bg-blue-50
                                  hover:bg-blue-100
                                  transition
                                "
                              >
                                <EyeIcon className="h-4 w-4" />
                                Detail
                              </button>

                              <button
                                onClick={() =>
                                  handleDelete(item.id)
                                }
                                className="
                                  inline-flex
                                  items-center
                                  gap-1.5
                                  px-3 py-2
                                  rounded-lg
                                  text-xs
                                  font-semibold
                                  text-red-600
                                  bg-red-50
                                  hover:bg-red-100
                                  transition
                                "
                              >
                                <TrashIcon className="h-4 w-4" />
                                Hapus
                              </button>

                            </div>

                          </td>

                        </tr>

                      ))

                    ) : (

                      <tr>

                        <td
                          colSpan="5"
                          className="px-6 py-16 text-center"
                        >

                          <div className="flex justify-center mb-3 text-gray-400">
                            <ClipboardDocumentListIcon className="h-12 w-12" />
                          </div>

                          <p className="font-semibold text-gray-900">
                            Pengajuan tidak ditemukan
                          </p>

                          <p className="text-sm text-gray-500 mt-1">
                            Coba gunakan kata kunci atau status lain.
                          </p>

                        </td>

                      </tr>

                    )}

                  </tbody>

                </table>

              </div>


              {/* =================================================
                  MOBILE
              ================================================== */}

              <div className="lg:hidden divide-y divide-gray-100">

                {filteredPengajuan.length > 0 ? (

                  filteredPengajuan.map((item) => (

                    <div
                      key={item.id}
                      className="p-5"
                    >

                      <div className="flex gap-4">

                        <div
                          className="
                            w-11 h-11
                            rounded-full
                            bg-blue-50
                            text-blue-600
                            flex items-center
                            justify-center
                            font-bold
                            flex-shrink-0
                          "
                        >
                          {item.nama.charAt(0)}
                        </div>

                        <div className="flex-1">

                          <h3 className="font-bold text-gray-900">
                            {item.nama}
                          </h3>

                          <p className="text-xs text-gray-400 mt-1">
                            NIK: {item.nik}
                          </p>

                          <p className="text-sm font-semibold text-gray-800 mt-3">
                            {item.layanan}
                          </p>

                          <div className="flex flex-wrap gap-2 mt-3">

                            <span
                              className={`
                                px-2.5 py-1
                                rounded-full
                                text-xs
                                font-semibold
                                ${getStatusClass(item.status)}
                              `}
                            >
                              {item.status}
                            </span>

                          </div>

                        </div>

                      </div>


                      <div className="flex justify-between items-center mt-4">

                        <span className="text-xs text-gray-400">
                          {item.tanggal}
                        </span>

                        <div className="flex flex-col gap-2">

                          <button
                            onClick={() => handleWa(item)}
                            className="
                              inline-flex
                              items-center
                              gap-1.5
                              px-3 py-2
                              rounded-lg
                              text-xs
                              font-semibold
                              text-green-600
                              bg-green-50
                              hover:bg-green-100
                              transition
                            "
                            title="Chat WhatsApp warga"
                          >
                            <ChatBubbleLeftRightIcon className="h-4 w-4" />
                            WhatsApp
                          </button>

                          <button
                            onClick={() =>
                              handleDetail(item)
                            }
                            className="
                              inline-flex
                              items-center
                              gap-1.5
                              px-3 py-2
                              rounded-lg
                              text-xs
                              font-semibold
                              text-blue-600
                              bg-blue-50
                              hover:bg-blue-100
                              transition
                            "
                          >
                            <EyeIcon className="h-4 w-4" />
                            Detail
                          </button>

                          <button
                            onClick={() =>
                              handleDelete(item.id)
                            }
                            className="
                              inline-flex
                              items-center
                              gap-1.5
                              px-3 py-2
                              rounded-lg
                              text-xs
                              font-semibold
                              text-red-600
                              bg-red-50
                              hover:bg-red-100
                              transition
                            "
                          >
                            <TrashIcon className="h-4 w-4" />
                            Hapus
                          </button>

                        </div>

                      </div>

                    </div>

                  ))

                ) : (

                  <div className="p-10 text-center">

                    <div className="flex justify-center mb-3 text-gray-400">
                      <ClipboardDocumentListIcon className="h-12 w-12" />
                    </div>

                    <p className="font-semibold text-gray-900">
                      Pengajuan tidak ditemukan
                    </p>

                  </div>

                )}

              </div>

            </section>


            {/* Footer Space */}

            <div className="h-10"></div>

          </div>

        </div>

      </main>


      {/* =====================================================
          MODAL DETAIL PENGAJUAN
      ====================================================== */}

      {showModal && selectedPengajuan && (

        <div
          className="
            fixed inset-0
            bg-black/40
            flex items-center justify-center
            p-4
            z-[100]
          "
        >

          <div
            className="
              bg-white
              w-full max-w-lg
              rounded-2xl
              shadow-xl
              overflow-hidden
              max-h-[90vh]
              overflow-y-auto
            "
          >

            {/* Modal Header */}

            <div className="p-6 border-b border-gray-100 flex items-center justify-between">

              <div>

                <h2 className="text-xl font-bold text-gray-900">
                  Detail Pengajuan
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Informasi pengajuan warga
                </p>

              </div>

              <button
                onClick={() => setShowModal(false)}
                className="
                  w-9 h-9
                  rounded-lg
                  bg-gray-100
                  text-gray-500
                  hover:bg-gray-200
                  flex items-center justify-center
                  transition
                "
                aria-label="Tutup"
              >
                <XMarkIcon className="h-5 w-5" />
              </button>

            </div>


            {/* Detail */}

            <div className="p-6 space-y-5">

              {/* Nama */}

              <div>

                <p className="text-xs text-gray-400 uppercase font-semibold">
                  Nama Warga
                </p>

                <p className="font-semibold text-gray-900 mt-1">
                  {selectedPengajuan.nama}
                </p>

              </div>


              {/* NIK */}

              <div>

                <p className="text-xs text-gray-400 uppercase font-semibold">
                  NIK
                </p>

                <p className="font-semibold text-gray-900 mt-1">
                  {selectedPengajuan.nik}
                </p>

              </div>


              {/* Layanan */}

              <div>

                <p className="text-xs text-gray-400 uppercase font-semibold">
                  Jenis Layanan
                </p>

                <p className="font-semibold text-gray-900 mt-1">
                  {selectedPengajuan.layanan}
                </p>

              </div>


              {/* Tanggal */}

              <div>

                <p className="text-xs text-gray-400 uppercase font-semibold">
                  Tanggal Pengajuan
                </p>

                <p className="font-semibold text-gray-900 mt-1">
                  {selectedPengajuan.tanggal}
                </p>

              </div>


              {/* Keterangan */}

              <div>

                <p className="text-xs text-gray-400 uppercase font-semibold">
                  Keterangan
                </p>

                <div className="mt-2 p-4 rounded-xl bg-gray-50 text-sm text-gray-600">
                  {selectedPengajuan.keterangan}
                </div>

              </div>


              {/* Status */}

              <div>

                <p className="text-xs text-gray-400 uppercase font-semibold mb-2">
                  Status Pengajuan
                </p>

                <span
                  className={`
                    inline-flex
                    px-3 py-1
                    rounded-full
                    text-xs
                    font-semibold
                    ${getStatusClass(selectedPengajuan.status)}
                  `}
                >
                  {selectedPengajuan.status}
                </span>

                {selectedPengajuan.aktif === false || selectedPengajuan.status === "Selesai" ? (
                  <span className="text-xs font-medium text-gray-500">Arsip selesai — dinonaktifkan</span>
                ) : null}

              </div>

              {/* =================================================
                  INFO UNDANGAN (jika admin sudah menandai selesai)
              ================================================== */}

              {selectedPengajuan.undangan && (
                <div className="p-4 rounded-xl bg-green-50 border border-green-100">
                  <p className="text-xs text-green-600 uppercase font-semibold mb-3">
                    Undangan Datang ke Kantor Desa
                  </p>

                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 text-gray-800">
                      <CalendarDaysIcon className="h-4 w-4 text-green-600 flex-shrink-0" />
                      <span>{selectedPengajuan.undangan.tanggal}</span>
                    </div>

                    <div className="flex items-center gap-2 text-gray-800">
                      <ClockIcon className="h-4 w-4 text-green-600 flex-shrink-0" />
                      <span>Pukul {selectedPengajuan.undangan.jam} WIB</span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleWa(selectedPengajuan)}
                    className="
                      mt-3
                      w-full
                      flex items-center justify-center gap-2
                      px-4 py-2.5
                      rounded-lg
                      bg-green-600
                      text-white
                      text-sm
                      font-semibold
                      hover:bg-green-700
                      transition
                    "
                  >
                    <ChatBubbleLeftRightIcon className="h-4 w-4" />
                    Kirim Ulang via WhatsApp
                  </button>
                </div>
              )}

              {/* Ubah Status */}

              <div>

                <p className="text-sm font-semibold text-gray-700 mb-2">
                  Ubah Status
                </p>

                <div className="grid grid-cols-2 gap-2">

                  {/* Proses */}

                  <button
                    disabled={selectedPengajuan.aktif === false || selectedPengajuan.status === "Selesai"}
                    onClick={() =>
                      handleStatus(
                        selectedPengajuan.id,
                        "Diproses"
                      )
                    }
                    className="
                      inline-flex
                      items-center
                      justify-center
                      gap-2
                      px-3 py-2
                      rounded-lg
                      bg-blue-50
                      text-blue-600
                      text-xs
                      font-semibold
                      hover:bg-blue-100
                      disabled:cursor-not-allowed
                      disabled:opacity-50
                      transition
                    "
                  >
                    <PlayIcon className="h-4 w-4" />
                    Proses
                  </button>


                  {/* Selesai */}

                  <button
                    disabled={selectedPengajuan.aktif === false || selectedPengajuan.status === "Selesai"}
                    onClick={() => {
                      setShowModal(false);
                      openSelesaiModal(selectedPengajuan);
                    }}
                    className="
                      inline-flex
                      items-center
                      justify-center
                      gap-2
                      px-3 py-2
                      rounded-lg
                      bg-green-50
                      text-green-600
                      text-xs
                      font-semibold
                      hover:bg-green-100
                      disabled:cursor-not-allowed
                      disabled:opacity-50
                      transition
                    "
                  >
                    <CalendarDaysIcon className="h-4 w-4" />
                    Selesai
                  </button>


                  {/* Tolak */}

                  <button
                    disabled={selectedPengajuan.aktif === false || selectedPengajuan.status === "Selesai"}
                    onClick={() =>
                      handleStatus(
                        selectedPengajuan.id,
                        "Ditolak"
                      )
                    }
                    className="
                      inline-flex
                      items-center
                      justify-center
                      gap-2
                      px-3 py-2
                      rounded-lg
                      bg-red-50
                      text-red-600
                      text-xs
                      font-semibold
                      hover:bg-red-100
                      disabled:cursor-not-allowed
                      disabled:opacity-50
                      transition
                    "
                  >
                    <NoSymbolIcon className="h-4 w-4" />
                    Tolak
                  </button>


                  {/* Menunggu */}

                  <button
                    disabled={selectedPengajuan.aktif === false || selectedPengajuan.status === "Selesai"}
                    onClick={() =>
                      handleStatus(
                        selectedPengajuan.id,
                        "Menunggu"
                      )
                    }
                    className="
                      inline-flex
                      items-center
                      justify-center
                      gap-2
                      px-3 py-2
                      rounded-lg
                      bg-yellow-50
                      text-yellow-600
                      text-xs
                      font-semibold
                      hover:bg-yellow-100
                      disabled:cursor-not-allowed
                      disabled:opacity-50
                      transition
                    "
                  >
                    <ClockIcon className="h-4 w-4" />
                    Menunggu
                  </button>

                </div>

              </div>


              {/* Tutup */}

              <button
                onClick={() => setShowModal(false)}
                className="
                  w-full
                  px-5 py-3
                  rounded-xl
                  bg-gray-100
                  text-gray-700
                  text-sm
                  font-semibold
                  hover:bg-gray-200
                  transition
                "
              >
                Tutup
              </button>

            </div>

          </div>

        </div>

      )}

      {/* =====================================================
          MODAL SELESAI (FORM UNDANGAN DATANG KE KANTOR DESA)
      ====================================================== */}

      {showSelesaiModal && selesaiTarget && (

        <div
          className="
            fixed inset-0
            bg-black/40
            flex items-center justify-center
            p-4
            z-[110]
          "
        >

          <div
            className="
              bg-white
              w-full max-w-lg
              rounded-2xl
              shadow-xl
              overflow-hidden
              max-h-[90vh]
              overflow-y-auto
            "
          >

            {/* Modal Header */}

            <div className="p-6 border-b border-gray-100 flex items-center justify-between">

              <div>

                <h2 className="text-xl font-bold text-gray-900">
                  Tandai Selesai &amp; Undang Warga
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Atur jadwal datang ke Kantor Desa untuk {selesaiTarget.nama}
                </p>

              </div>

              <button
                onClick={closeSelesaiModal}
                className="
                  w-9 h-9
                  rounded-lg
                  bg-gray-100
                  text-gray-500
                  hover:bg-gray-200
                  flex items-center justify-center
                  transition
                "
                aria-label="Tutup"
              >
                <XMarkIcon className="h-5 w-5" />
              </button>

            </div>

            {/* Form */}

            <form onSubmit={handleSelesaiDenganUndangan} className="p-6 space-y-5">

              {/* Info Warga */}

              <div className="p-4 rounded-xl bg-gray-50">
                <p className="text-xs text-gray-400 uppercase font-semibold mb-1">
                  Pengajuan
                </p>
                <p className="font-semibold text-gray-900">
                  {selesaiTarget.nama} — {selesaiTarget.layanan}
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  WhatsApp: {selesaiTarget.whatsapp}
                </p>
              </div>

              {/* Tanggal Undangan */}

              <div>

                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Tanggal Datang ke Kantor Desa
                </label>

                <input
                  type="date"
                  value={undanganTanggal}
                  onChange={(e) => setUndanganTanggal(e.target.value)}
                  required
                  className="
                    w-full
                    px-4 py-3
                    border border-gray-200
                    rounded-xl
                    text-sm
                    bg-white
                    outline-none
                    focus:border-blue-500
                    focus:ring-2
                    focus:ring-blue-100
                  "
                />

              </div>

              {/* Jam Undangan */}

              <div>

                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Jam Datang (WIB)
                </label>

                <input
                  type="text"
                  value={undanganJam}
                  onChange={(e) => {
                    let v = e.target.value.replace(/[^0-9]/g, "").slice(0, 4);
                    if (v.length > 2) v = v.slice(0, 2) + "." + v.slice(2);
                    setUndanganJam(v);
                  }}
                  placeholder="HHMM (otomatis jadi HH.MM)"
                  maxLength={5}
                  required
                  className="
                    w-full
                    px-4 py-3
                    border border-gray-200
                    rounded-xl
                    text-sm
                    bg-white
                    outline-none
                    focus:border-blue-500
                    focus:ring-2
                    focus:ring-blue-100
                    font-mono
                  "
                />

              </div>

              {/* Preview Pesan */}

              {undanganTanggal && undanganJam && (
                <div className="p-4 rounded-xl bg-blue-50 border border-blue-100">
                  <p className="text-xs text-blue-600 uppercase font-semibold mb-2">
                    Pratinjau Pesan WhatsApp
                  </p>
                  <p className="text-sm text-blue-800 whitespace-pre-wrap leading-relaxed">
                    {`Yth. Bpk/Ibu ${selesaiTarget.nama},\n\nPengajuan layanan Anda dengan nomor NIK ${selesaiTarget.nik} telah selesai diproses.\n\nSilakan datang ke Kantor Desa Sembon pada:\n📅 Hari/Tanggal  : ${new Date(undanganTanggal + "T00:00:00").toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}\n🕐 Pukul        : ${undanganJam} WIB\n\nBawa dokumen persyaratan yang diperlukan. Terima kasih.`}
                  </p>
                </div>
              )}

              {/* Aksi */}

              <div className="grid grid-cols-2 gap-3 pt-2">

                <button
                  type="button"
                  onClick={closeSelesaiModal}
                  className="
                    px-5 py-3
                    rounded-xl
                    bg-gray-100
                    text-gray-700
                    text-sm
                    font-semibold
                    hover:bg-gray-200
                    transition
                  "
                >
                  Batal
                </button>

                <button
                  type="submit"
                  className="
                    px-5 py-3
                    rounded-xl
                    bg-green-600
                    text-white
                    text-sm
                    font-semibold
                    hover:bg-green-700
                    transition
                  "
                >
                  Simpan &amp; Kirim Undangan
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

      {/* =====================================================
          ALERT MODAL & TOAST
      ====================================================== */}

      <AlertModal
        {...alertModal}
        onClose={() => setAlertModal(null)}
      />

      <ToastContainer toasts={toasts} onRemove={removeToast} />

    </div>
  );
}

export default PengajuanWargaAdmin;
