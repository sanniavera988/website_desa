import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "../../hooks/useAppContext";

// ===============================
// HELPER FORMAT TANGGAL
// ===============================
const BULAN = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

// "25 Agustus 2026" -> "2026-08-25" (format untuk input date)
const keISO = (tanggalIndo) => {
  if (!tanggalIndo) return "";
  const match = tanggalIndo.match(/^(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})$/);
  if (!match) return "";
  const bulanIndex = BULAN.findIndex(
    (b) => b.toLowerCase() === match[2].toLowerCase(),
  );
  if (bulanIndex === -1) return "";
  return `${match[3]}-${String(bulanIndex + 1).padStart(2, "0")}-${String(
    match[1],
  ).padStart(2, "0")}`;
};

// "2026-08-25" -> "25 Agustus 2026" (format tampilan yang disimpan)
const keIndo = (iso) => {
  if (!iso) return "";
  const match = iso.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return "";
  return `${Number(match[3])} ${BULAN[Number(match[2]) - 1]} ${match[1]}`;
};

const hariIniIndo = () => {
  const now = new Date();
  return `${now.getDate()} ${BULAN[now.getMonth()]} ${now.getFullYear()}`;
};

import {
  ChartBarIcon,
  NewspaperIcon,
  DocumentTextIcon,
  ClipboardDocumentListIcon,
  BanknotesIcon,
  HomeIcon,
  UsersIcon,
  ArrowRightOnRectangleIcon,
  CheckCircleIcon,
  PencilSquareIcon,
  TrashIcon,
  MagnifyingGlassIcon,
  XMarkIcon,
  PlusIcon,
} from "@heroicons/react/24/outline";

function BeritaAdmin() {
  const navigate = useNavigate();
  const { berita, addBerita, updateBerita, deleteBerita } = useAppContext();

  // ===============================
  // SEARCH
  // ===============================
  const [search, setSearch] = useState("");

  // ===============================
  // FILTER KATEGORI
  // ===============================
  const [filterKategori, setFilterKategori] = useState("Semua");

  // ===============================
  // MODAL TAMBAH BERITA
  // ===============================
  const [showModal, setShowModal] = useState(false);

  // ===============================
  // FORM - default tanggal hari ini & status Dipublikasikan
  // ===============================
  const [form, setForm] = useState({
    judul: "",
    kategori: "Pemerintahan",
    tanggal: hariIniIndo(),
    status: "Dipublikasikan",
    penulis: "Admin Desa",
    isi: "",
    gambar: "",
  });

  // ===============================
  // FILE UPLOAD STATE
  // ===============================
  const [selectedFile, setSelectedFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  // ===============================
  // SUBMIT STATE
  // ===============================
  const [isSubmitting, setIsSubmitting] = useState(false);

  // ===============================
  // EDIT DATA
  // ===============================
  const [editingId, setEditingId] = useState(null);

  // ===============================
  // HASIL FILTER
  // ===============================
  const filteredBerita = berita.filter((item) => {
    const cocokSearch = item.judul.toLowerCase().includes(search.toLowerCase());

    const cocokKategori =
      filterKategori === "Semua" || item.kategori === filterKategori;

    return cocokSearch && cocokKategori;
  });

  // ===============================
  // INPUT FORM
  // ===============================
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ===============================
  // HANDLE FILE SELECTION
  // ===============================
  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    console.log("📁 File selected:", file?.name, file?.size, file?.type);
    if (file) {
      // Validasi konsisten: 5MB max (sama dengan validasi submit)
      if (file.size > 5 * 1024 * 1024) {
        alert("Ukuran file maksimal 5MB. Silakan pilih file yang lebih kecil.");
        return;
      }
      if (!file.type.startsWith("image/")) {
        alert("Format file harus berupa gambar (JPG, PNG, WebP).");
        return;
      }

      // Kompres gambar sebelum upload (max width 1200px, quality 0.8)
      compressImage(file, 1200, 0.8).then((compressedFile) => {
        console.log("✅ Compression success:", compressedFile.size);
        setSelectedFile(compressedFile);
        setImagePreview(URL.createObjectURL(compressedFile));
        console.log("🗜️ Gambar dikompres:", {
          original: file.size,
          compressed: compressedFile.size,
          ratio: ((compressedFile.size / file.size) * 100).toFixed(1) + "%"
        });
      }).catch((err) => {
        console.error("❌ Gagal kompres gambar:", err);
        // Fallback: gunakan file asli (sudah divalidasi < 5MB)
        setSelectedFile(file);
        setImagePreview(URL.createObjectURL(file));
      });
    }
  };

  // Fungsi kompres gambar client-side
  const compressImage = (file, maxWidth, quality) => {
    return new Promise((resolve) => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      const img = new Image();
      img.onload = () => {
        // Hitung dimensi baru
        let { width, height } = img;
        if (width > maxWidth) {
          height = (height * maxWidth) / width;
          width = maxWidth;
        }
        canvas.width = width;
        canvas.height = height;

        // Draw dan kompres
        ctx.drawImage(img, 0, 0, width, height);
        canvas.toBlob(
          (blob) => resolve(new File([blob], file.name, { type: file.type, lastModified: Date.now() })),
          file.type,
          quality
        );
      };
      img.src = URL.createObjectURL(file);
    });
  };

  // ===============================
  // TAMBAH / EDIT BERITA
  // ===============================
  const handleSubmit = async (e) => {
    e.preventDefault();

    // DEBUG: Log form state
    console.log("📝 handleSubmit triggered", {
      judul: form.judul,
      isi: form.isi,
      hasFile: !!selectedFile,
      fileSize: selectedFile?.size,
      fileType: selectedFile?.type,
      editingId
    });

    if (!form.judul.trim()) {
      alert("Judul berita wajib diisi.");
      return;
    }

    if (!form.isi.trim()) {
      alert("Isi berita wajib diisi.");
      return;
    }

    // VALIDATION: Ensure status is exactly one of two values
    if (form.status !== "Dipublikasikan" && form.status !== "Draft") {
      alert("❌ Status tidak valid. Pilih 'Draft' atau 'Dipublikasikan'.");
      console.error("Invalid status attempted:", form.status);
      return;
    }

    // WARNING: If status is Draft, confirm user intention
    if (form.status === "Draft") {
      const confirm = window.confirm(
        "⚠️ Berita akan disimpan sebagai DRAFT.\n\n" +
        "Berita Draft TIDAK akan tampil di website publik.\n\n" +
        "Lanjutkan?"
      );
      if (!confirm) return;
    }

    // CONFIRMATION: If status is Dipublikasikan, confirm
    if (form.status === "Dipublikasikan") {
      console.log("✅ Berita akan DIPUBLIKASIKAN - akan tampil di website");
    }

    // Validasi file sebelum upload (hindari buang waktu)
    if (selectedFile) {
      if (selectedFile.size > 5 * 1024 * 1024) {
        alert(
          "Ukuran gambar maksimal 5MB. Silakan pilih gambar yang lebih kecil.",
        );
        return;
      }
      if (!selectedFile.type.startsWith("image/")) {
        alert("Format file harus berupa gambar (JPG, PNG, WebP).");
        return;
      }
    }

    setIsSubmitting(true);
    try {
      const beritaData = { ...form };

      // DEBUG: Log data yang akan disimpan
      console.log("📝 DEBUG: Berita akan disimpan dengan data:", {
        judul: beritaData.judul,
        status: beritaData.status,
        kategori: beritaData.kategori,
        tanggal: beritaData.tanggal,
        penulis: beritaData.penulis,
        isi: beritaData.isi ? beritaData.isi.substring(0, 50) + "..." : "",
        gambar: beritaData.gambar || "(tidak ada)",
        hasFile: !!selectedFile,
        fileSize: selectedFile?.size,
        fileType: selectedFile?.type,
      });

      if (editingId !== null) {
        console.log("📤 Calling updateBerita with:", { editingId, hasFile: !!selectedFile });
        await updateBerita(editingId, beritaData, selectedFile);
        console.log("✅ Berita berhasil diupdate dengan ID:", editingId);
      } else {
        console.log("📤 Calling addBerita with:", { hasFile: !!selectedFile });
        await addBerita(beritaData, selectedFile);
        console.log("✅ Berita berhasil ditambahkan");
      }

      alert(
        editingId !== null
          ? "Berita berhasil diperbarui."
          : "Berita berhasil ditambahkan.",
      );
      resetForm();
    } catch (error) {
      console.error("Gagal menyimpan berita:", error);
      // DEBUG: Log full error object
      console.error("🔍 Full error:", {
        code: error?.code,
        message: error?.message,
        name: error?.name,
        stack: error?.stack,
        cause: error?.cause
      });
      const pesan = error?.code || error?.message || "Terjadi kesalahan.";
      let teks = "Gagal menyimpan berita. ";
      if (
        pesan.includes("permission-denied") ||
        pesan.includes("PERMISSION_DENIED")
      ) {
        teks +=
          "Akses ditolak (rules Firebase Storage). Pastikan rules mengizinkan write ke folder 'berita/'. Cek Firebase Console > Storage > Rules.";
      } else if (
        pesan.includes("quota") ||
        pesan.includes("QUOTA") ||
        pesan.toLowerCase().includes("storage")
      ) {
        teks += "Kemungkinan penyimpanan Firebase penuh atau upload gagal.";
      } else if (
        pesan.includes("network") ||
        pesan.includes("offline") ||
        pesan.includes("UNAVAILABLE")
      ) {
        teks += "Periksa koneksi internet.";
      } else if (
        pesan.includes("unauthenticated") ||
        pesan.includes("UNAUTHENTICATED")
      ) {
        teks += "Sesi login habis. Silakan login ulang.";
      } else {
        teks += "Detail error: " + pesan + " (cek Console F12)";
      }
      alert(teks);
    } finally {
      setIsSubmitting(false);
    }
  };

  // ===============================
  // RESET FORM
  // ===============================
  const resetForm = () => {
    setForm({
      judul: "",
      kategori: "Pemerintahan",
      tanggal: hariIniIndo(),
      status: "Dipublikasikan",
      penulis: "Admin Desa",
      isi: "",
      gambar: "",
    });

    setEditingId(null);
    setShowModal(false);
    setSelectedFile(null);
    setImagePreview(null);
  };

  // ===============================
  // EDIT
  // ===============================
  const handleEdit = (item) => {
    setForm({
      judul: item.judul,
      kategori: item.kategori,
      tanggal: item.tanggal,
      status: item.status,
      penulis: item.penulis,
      isi: item.isi || "",
      gambar: item.gambar,
    });

    setEditingId(item.id);
    setShowModal(true);
    setSelectedFile(null);
    setImagePreview(null);
  };

  // ===============================
  // HAPUS
  // ===============================
  const handleDelete = async (id) => {
    const konfirmasi = window.confirm(
      "Apakah kamu yakin ingin menghapus berita ini?",
    );

    if (!konfirmasi) return;

    await deleteBerita(id);
  };

  return (
    <div className="h-screen bg-gray-100 overflow-hidden">
      {/* =====================================================
          SIDEBAR
      ====================================================== */}
      <aside
        className="
          hidden md:flex
          fixed
          top-0
          left-0
          w-64
          h-screen
          bg-white
          border-r
          border-gray-200
          flex-col
          z-50
        "
      >
        {/* LOGO */}
        <button
          onClick={() => navigate("/login")}
          className="
            h-20
            px-5
            flex
            items-center
            border-b
            border-gray-100
            flex-shrink-0
            w-full
            text-left
            hover:bg-gray-50
            transition
          "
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

        {/* MENU */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {/* Dashboard */}
          <button
            onClick={() => navigate("/admin")}
            className="
              w-full
              flex
              items-center
              gap-3
              px-4
              py-3
              rounded-xl
              text-sm
              font-semibold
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
              w-full
              flex
              items-center
              gap-3
              px-4
              py-3
              rounded-xl
              text-sm
              font-semibold
              bg-blue-600
              text-white
              shadow-sm
            "
          >
            <NewspaperIcon className="h-5 w-5" />
            Berita
          </button>

          {/* Layanan */}
          <button
            onClick={() => navigate("/admin/layananadmin")}
            className="
              w-full
              flex
              items-center
              gap-3
              px-4
              py-3
              rounded-xl
              text-sm
              font-semibold
              text-gray-600
              hover:bg-blue-50
              hover:text-blue-600
              transition
            "
          >
            <DocumentTextIcon className="h-5 w-5" />
            Layanan
          </button>

          {/* Pengajuan */}
          <button
            onClick={() => navigate("/admin/pengajuanwargaadmin")}
            className="
              w-full
              flex
              items-center
              gap-3
              px-4
              py-3
              rounded-xl
              text-sm
              font-semibold
              text-gray-600
              hover:bg-blue-50
              hover:text-blue-600
              transition
            "
          >
            <ClipboardDocumentListIcon className="h-5 w-5" />
            Pengajuan Warga
          </button>

          {/* Transparansi */}
          <button
            onClick={() => navigate("/admin/transparansiadmin")}
            className="
              w-full
              flex
              items-center
              gap-3
              px-4
              py-3
              rounded-xl
              text-sm
              font-semibold
              text-gray-600
              hover:bg-blue-50
              hover:text-blue-600
              transition
            "
          >
            <BanknotesIcon className="h-5 w-5" />
            Transparansi
          </button>

          {/* Profil */}
          <button
            onClick={() => navigate("/admin/profildesaadmin")}
            className="
              w-full
              flex
              items-center
              gap-3
              px-4
              py-3
              rounded-xl
              text-sm
              font-semibold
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
              w-full
              flex
              items-center
              gap-3
              px-4
              py-3
              rounded-xl
              text-sm
              font-semibold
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

        {/* LOGOUT */}
        <div className="p-4 border-t border-gray-100 flex-shrink-0">
          <button
            onClick={() => navigate("/login")}
            className="
              w-full
              flex
              items-center
              gap-3
              px-4
              py-3
              rounded-xl
              text-sm
              font-semibold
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
            border-b
            border-gray-200
            flex
            items-center
            justify-between
            px-6
            md:px-8
            z-40
          "
        >
          <div>
            <h2 className="text-xl font-bold text-gray-900">Kelola Berita</h2>

            <p className="text-sm text-gray-500 mt-1">
              Kelola berita dan informasi Desa Sembon
            </p>
          </div>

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
            CONTENT
        ================================================== */}
        <div className="h-screen overflow-y-auto pt-20">
          <div className="p-6 md:p-8">
            {/* ================= HEADER HALAMAN ================= */}
            <section className="mb-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">
                    Berita Desa
                  </h1>

                  <p className="text-sm text-gray-500 mt-1">
                    Kelola berita dan informasi yang ditampilkan pada website
                    Desa Sembon.
                  </p>
                </div>

                {/* Tambah Berita */}
                <button
                  onClick={() => {
                    setEditingId(null);

                    setForm({
                      judul: "",
                      kategori: "Pemerintahan",
                      tanggal: hariIniIndo(),
                      status: "Dipublikasikan",
                      penulis: "Admin Desa",
                      isi: "",
                      gambar: "",
                    });

                    setShowModal(true);
                  }}
                  className="
                    inline-flex
                    items-center
                    justify-center
                    gap-2
                    px-5
                    py-3
                    bg-blue-600
                    text-white
                    rounded-xl
                    text-sm
                    font-semibold
                    hover:bg-blue-700
                    transition
                    shadow-sm
                  "
                >
                  <PlusIcon className="w-5 h-5" />
                  Tambah Berita
                </button>
              </div>
            </section>

            {/* ================= STATISTIK BERITA ================= */}
            <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              {/* Total */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center">
                    <NewspaperIcon className="w-6 h-6 text-blue-600" />
                  </div>

                  <div>
                    <p className="text-sm text-gray-500">Total Berita</p>

                    <h3 className="text-2xl font-bold text-gray-900">
                      {berita.length}
                    </h3>
                  </div>
                </div>
              </div>

              {/* Published */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-green-50 flex items-center justify-center">
                    <CheckCircleIcon className="w-6 h-6 text-green-600" />
                  </div>

                  <div>
                    <p className="text-sm text-gray-500">Dipublikasikan</p>

                    <h3 className="text-2xl font-bold text-gray-900">
                      {
                        berita.filter(
                          (item) => item.status === "Dipublikasikan",
                        ).length
                      }
                    </h3>
                  </div>
                </div>
              </div>

              {/* Draft */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-yellow-50 flex items-center justify-center">
                    <DocumentTextIcon className="w-6 h-6 text-yellow-600" />
                  </div>

                  <div>
                    <p className="text-sm text-gray-500">Draft</p>

                    <h3 className="text-2xl font-bold text-gray-900">
                      {berita.filter((item) => item.status === "Draft").length}
                    </h3>
                  </div>
                </div>
              </div>
            </section>

            {/* ================= FILTER ================= */}
            <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 mb-6">
              <div className="flex flex-col md:flex-row gap-4">
                {/* Search */}
                <div className="flex-1">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Cari Berita
                  </label>

                  <div className="relative">
                    <MagnifyingGlassIcon
                      className="
                        absolute
                        left-4
                        top-1/2
                        -translate-y-1/2
                        w-5
                        h-5
                        text-gray-400
                      "
                    />

                    <input
                      type="text"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Cari judul berita..."
                      className="
                        w-full
                        pl-11
                        pr-4
                        py-3
                        border
                        border-gray-200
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

                {/* Kategori */}
                <div className="w-full md:w-56">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Kategori
                  </label>

                  <select
                    value={filterKategori}
                    onChange={(e) => setFilterKategori(e.target.value)}
                    className="
                      w-full
                      px-4
                      py-3
                      border
                      border-gray-200
                      rounded-xl
                      text-sm
                      bg-white
                      outline-none
                      focus:border-blue-500
                    "
                  >
                    <option value="Semua">Semua Kategori</option>

                    <option value="Pemerintahan">Pemerintahan</option>

                    <option value="Kegiatan">Kegiatan</option>

                    <option value="Pelayanan">Pelayanan</option>
                  </select>
                </div>
              </div>
            </section>

            {/* ================= DAFTAR BERITA ================= */}
            <section className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              {/* Header */}
              <div className="p-6 border-b border-gray-100">
                <h2 className="text-lg font-bold text-gray-900">
                  Daftar Berita
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  {filteredBerita.length} berita ditemukan.
                </p>
              </div>

              {/* Desktop Table */}
              <div className="hidden lg:block overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="text-left px-6 py-4 text-xs font-bold text-gray-500 uppercase">
                        Berita
                      </th>

                      <th className="text-left px-6 py-4 text-xs font-bold text-gray-500 uppercase">
                        Kategori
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
                    {filteredBerita.length > 0 ? (
                      filteredBerita.map((item) => (
                        <tr
                          key={item.id}
                          className="hover:bg-gray-50 transition"
                        >
                          {/* Berita */}
                          <td className="px-6 py-5">
                            <div className="flex items-center gap-4">
                              <div className="w-16 h-14 rounded-xl bg-gray-100 overflow-hidden flex-shrink-0">
                                {item.gambar ? (
                                  <img
                                    src={item.gambar}
                                    alt={item.judul}
                                    className="w-full h-full object-cover"
                                  />
                                ) : (
                                  <div className="w-full h-full flex items-center justify-center">
                                    <NewspaperIcon className="w-6 h-6 text-gray-400" />
                                  </div>
                                )}
                              </div>

                              <div>
                                <h3 className="font-semibold text-gray-900">
                                  {item.judul}
                                </h3>

                                <p className="text-xs text-gray-400 mt-1">
                                  Oleh {item.penulis}
                                </p>
                              </div>
                            </div>
                          </td>

                          {/* Kategori */}
                          <td className="px-6 py-5">
                            <span className="inline-flex px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-600">
                              {item.kategori}
                            </span>
                          </td>

                          {/* Tanggal */}
                          <td className="px-6 py-5 text-sm text-gray-500">
                            {item.tanggal || "-"}
                          </td>

                          {/* Status */}
                          <td className="px-6 py-5">
                            <span
                              className={`
                                inline-flex
                                px-3
                                py-1
                                rounded-full
                                text-xs
                                font-semibold
                                ${
                                  item.status === "Dipublikasikan"
                                    ? "bg-green-50 text-green-600"
                                    : "bg-yellow-50 text-yellow-600"
                                }
                              `}
                            >
                              {item.status}
                            </span>
                          </td>

                          {/* Aksi */}
                          <td className="px-6 py-5">
                            <div className="flex flex-col justify-end gap-2">
                              <button
                                onClick={() => handleEdit(item)}
                                className="
                                  inline-flex
                                  items-center
                                  gap-1.5
                                  px-3
                                  py-2
                                  rounded-lg
                                  text-xs
                                  font-semibold
                                  text-blue-600
                                  bg-blue-50
                                  hover:bg-blue-100
                                  transition
                                "
                              >
                                <PencilSquareIcon className="w-4 h-4" />
                                Edit
                              </button>

                              <button
                                onClick={() => handleDelete(item.id)}
                                className="
                                  inline-flex
                                  items-center
                                  gap-1.5
                                  px-3
                                  py-2
                                  rounded-lg
                                  text-xs
                                  font-semibold
                                  text-red-600
                                  bg-red-50
                                  hover:bg-red-100
                                  transition
                                "
                              >
                                <TrashIcon className="w-4 h-4" />
                                Hapus
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="5" className="px-6 py-16 text-center">
                          <div className="flex justify-center mb-3">
                            <NewspaperIcon className="w-10 h-10 text-gray-300" />
                          </div>

                          <p className="font-semibold text-gray-900">
                            Berita tidak ditemukan
                          </p>

                          <p className="text-sm text-gray-500 mt-1">
                            Coba gunakan kata kunci atau kategori lain.
                          </p>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Mobile */}
              <div className="lg:hidden divide-y divide-gray-100">
                {filteredBerita.length > 0 ? (
                  filteredBerita.map((item) => (
                    <div key={item.id} className="p-5">
                      <div className="flex gap-4">
                        <div className="w-20 h-20 rounded-xl bg-gray-100 overflow-hidden flex-shrink-0">
                          {item.gambar ? (
                            <img
                              src={item.gambar}
                              alt={item.judul}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <NewspaperIcon className="w-7 h-7 text-gray-400" />
                            </div>
                          )}
                        </div>

                        <div className="flex-1">
                          <h3 className="font-bold text-gray-900">
                            {item.judul}
                          </h3>

                          <p className="text-xs text-gray-400 mt-1">
                            Oleh {item.penulis}
                          </p>

                          <div className="flex flex-wrap gap-2 mt-3">
                            <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-600">
                              {item.kategori}
                            </span>

                            <span
                              className={`
                                px-2.5
                                py-1
                                rounded-full
                                text-xs
                                font-semibold
                                ${
                                  item.status === "Dipublikasikan"
                                    ? "bg-green-50 text-green-600"
                                    : "bg-yellow-50 text-yellow-600"
                                }
                              `}
                            >
                              {item.status}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex justify-between items-center mt-4">
                        <span className="text-xs text-gray-400">
                          {item.tanggal || "-"}
                        </span>

                        <div className="flex flex-col gap-2">
                          <button
                            onClick={() => handleEdit(item)}
                            className="
                              inline-flex
                              items-center
                              gap-1.5
                              px-3
                              py-2
                              rounded-lg
                              text-xs
                              font-semibold
                              text-blue-600
                              bg-blue-50
                            "
                          >
                            <PencilSquareIcon className="w-4 h-4" />
                            Edit
                          </button>

                          <button
                            onClick={() => handleDelete(item.id)}
                            className="
                              inline-flex
                              items-center
                              gap-1.5
                              px-3
                              py-2
                              rounded-lg
                              text-xs
                              font-semibold
                              text-red-600
                              bg-red-50
                            "
                          >
                            <TrashIcon className="w-4 h-4" />
                            Hapus
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="p-10 text-center">
                    <div className="flex justify-center mb-3">
                      <NewspaperIcon className="w-10 h-10 text-gray-300" />
                    </div>

                    <p className="font-semibold text-gray-900">
                      Berita tidak ditemukan
                    </p>
                  </div>
                )}
              </div>
            </section>

            {/* Footer space */}
            <div className="h-10"></div>
          </div>
        </div>
      </main>

      {/* =====================================================
          MODAL TAMBAH / EDIT BERITA
      ====================================================== */}
      {showModal && (
        <div
          className="
            fixed
            inset-0
            bg-black/40
            flex
            items-center
            justify-center
            p-4
            z-[100]
          "
        >
          <div
            className="
              bg-white
              w-full
              max-w-2xl
              max-h-[90vh]
              overflow-y-auto
              rounded-2xl
              shadow-xl
            "
          >
            {/* Modal Header */}
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  {editingId !== null ? "Edit Berita" : "Tambah Berita"}
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Isi informasi berita Desa Sembon.
                </p>
              </div>

              <button
                type="button"
                onClick={resetForm}
                className="
                  w-9
                  h-9
                  rounded-lg
                  bg-gray-100
                  text-gray-500
                  hover:bg-gray-200
                  transition
                  flex
                  items-center
                  justify-center
                "
                aria-label="Tutup modal"
              >
                <XMarkIcon className="w-5 h-5" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              {/* Judul */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Judul Berita
                </label>

                <input
                  type="text"
                  name="judul"
                  value={form.judul}
                  onChange={handleChange}
                  placeholder="Masukkan judul berita"
                  className="
                    w-full
                    px-4
                    py-3
                    border
                    border-gray-200
                    rounded-xl
                    text-sm
                    outline-none
                    focus:border-blue-500
                    focus:ring-2
                    focus:ring-blue-100
                  "
                  required
                />
              </div>

              {/* Kategori + Tanggal */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Kategori
                  </label>

                  <select
                    name="kategori"
                    value={form.kategori}
                    onChange={handleChange}
                    className="
                      w-full
                      px-4
                      py-3
                      border
                      border-gray-200
                      rounded-xl
                      text-sm
                      bg-white
                      outline-none
                      focus:border-blue-500
                    "
                  >
                    <option value="Pemerintahan">Pemerintahan</option>

                    <option value="Kegiatan">Kegiatan</option>

                    <option value="Pelayanan">Pelayanan</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Tanggal
                  </label>

                  <input
                    type="date"
                    name="tanggal"
                    value={keISO(form.tanggal)}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        tanggal: keIndo(e.target.value),
                      }))
                    }
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              </div>

              {/* Penulis */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Penulis
                </label>

                <input
                  type="text"
                  name="penulis"
                  value={form.penulis}
                  onChange={handleChange}
                  className="
                    w-full
                    px-4
                    py-3
                    border
                    border-gray-200
                    rounded-xl
                    text-sm
                    outline-none
                    focus:border-blue-500
                  "
                />
              </div>

              {/* Status */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Status
                </label>

                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                  className="
                    w-full
                    px-4
                    py-3
                    border
                    border-gray-200
                    rounded-xl
                    text-sm
                    bg-white
                    outline-none
                    focus:border-blue-500
                  "
                >
                  <option value="Draft">Draft</option>

                  <option value="Dipublikasikan">Dipublikasikan</option>
                </select>
              </div>

              {/* Isi Berita */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Isi Berita
                </label>

                <textarea
                  name="isi"
                  value={form.isi}
                  onChange={handleChange}
                  rows="6"
                  placeholder="Tuliskan isi berita..."
                  className="
                    w-full
                    px-4
                    py-3
                    border
                    border-gray-200
                    rounded-xl
                    text-sm
                    outline-none
                    resize-none
                    focus:border-blue-500
                    focus:ring-2
                    focus:ring-blue-100
                  "
                />
              </div>

              {/* Gambar */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Upload Foto Berita
                </label>

                {/* Preview - show existing image or new file preview */}
                {(imagePreview || (editingId && form.gambar)) && (
                  <div className="mb-4 relative">
                    <img
                      src={imagePreview || form.gambar}
                      alt="Preview"
                      className="w-full h-40 object-cover rounded-xl border border-gray-200"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setImagePreview(null);
                        setSelectedFile(null);
                      }}
                      className="absolute top-2 right-2 bg-red-600 text-white rounded-lg p-1.5 hover:bg-red-700"
                    >
                      <XMarkIcon className="w-4 h-4" />
                    </button>
                    {!imagePreview && editingId && (
                      <span className="absolute bottom-2 left-2 bg-black/50 text-white text-xs px-2 py-1 rounded">
                        Gambar lama
                      </span>
                    )}
                  </div>
                )}

                {/* File Input */}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileSelect}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm"
                />

                <p className="text-xs text-gray-400 mt-2">
                  Format: JPG, PNG, WebP. Ukuran maksimal: 5MB
                </p>
              </div>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-3">
                <button
                  type="button"
                  onClick={resetForm}
                  className="
                    flex-1
                    px-5
                    py-3
                    rounded-xl
                    border
                    border-gray-200
                    text-gray-600
                    text-sm
                    font-semibold
                    hover:bg-gray-50
                    transition
                  "
                >
                  Batal
                </button>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="
                                    flex-1
                                    px-5
                                    py-3
                                    rounded-xl
                                    bg-blue-600
                                    text-white
                                    text-sm
                                    font-semibold
                                    hover:bg-blue-700
                                    transition
                                    disabled:opacity-50
                                    disabled:cursor-not-allowed
                                    flex
                                    items-center
                                    justify-center
                                    gap-2
                                  "
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Menyimpan...
                    </>
                  ) : editingId !== null ? (
                    "Simpan Perubahan"
                  ) : (
                    "Tambah Berita"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default BeritaAdmin;
