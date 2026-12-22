import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addDoc, collection, deleteDoc, doc, serverTimestamp, updateDoc } from "firebase/firestore";
import { db } from "../../firebase";
import { useFirestoreCollection } from "../../hooks/useFirestoreCollection";
import Icon from "../../components/icon";
import { exportToExcel, exportToWord, EXPORT_COLUMNS } from "../../utils/export";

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
  MagnifyingGlassIcon,
  XMarkIcon,
  CheckCircleIcon,
  PencilSquareIcon,
} from "@heroicons/react/24/outline";

function TransparansiAdmin() {
  const navigate = useNavigate();

  // ===============================
  // DATA TRANSPARANSI
  // ===============================
  const { data: transparansi } = useFirestoreCollection("transparansi");

  // ===============================
  // SEARCH
  // ===============================
  const [search, setSearch] = useState("");

  // ===============================
  // FILTER
  // ===============================
  const [filterKategori, setFilterKategori] = useState("Semua");

  // ===============================
  // MODAL
  // ===============================
  const [showModal, setShowModal] = useState(false);

  // ===============================
  // EDIT
  // ===============================
  const [editingId, setEditingId] = useState(null);

  // ===============================
  // FORM
  // ===============================
  const [form, setForm] = useState({
    tahun: "2026",
    kategori: "APBDes",
    judul: "",
    jumlah: "",
    status: "Draft",
    tanggal: hariIniIndo(),
    keterangan: "",
  });

  // ===============================
  // FILTER DATA
  // ===============================
  const filteredData = transparansi.filter((item) => {
    const cocokSearch = item.judul
      .toLowerCase()
      .includes(search.toLowerCase());

    const cocokKategori =
      filterKategori === "Semua" ||
      item.kategori === filterKategori;

    return cocokSearch && cocokKategori;
  });

  // ===============================
  // HANDLE INPUT
  // ===============================
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ===============================
  // RESET FORM
  // ===============================
  const resetForm = () => {
    setForm({
      tahun: "2026",
      kategori: "APBDes",
      judul: "",
      jumlah: "",
      status: "Draft",
      tanggal: hariIniIndo(),
      keterangan: "",
    });

    setEditingId(null);
    setShowModal(false);
  };

  // ===============================
  // TAMBAH / EDIT
  // ===============================
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.judul.trim()) {
      alert("Judul transparansi wajib diisi.");
      return;
    }

    if (!form.jumlah.trim()) {
      alert("Jumlah anggaran wajib diisi.");
      return;
    }

    if (editingId !== null) {
      await updateDoc(doc(db, "transparansi", editingId), { ...form, updatedAt: serverTimestamp() });

      alert("Data transparansi berhasil diperbarui.");
    } else {
      await addDoc(collection(db, "transparansi"), { ...form, createdAt: serverTimestamp(), updatedAt: serverTimestamp() });

      alert("Data transparansi berhasil ditambahkan.");
    }

    resetForm();
  };

  // ===============================
  // EDIT DATA
  // ===============================
  const handleEdit = (item) => {
    setForm({
      tahun: item.tahun,
      kategori: item.kategori,
      judul: item.judul,
      jumlah: item.jumlah,
      status: item.status,
      tanggal: item.tanggal,
      keterangan: item.keterangan || "",
    });

    setEditingId(item.id);
    setShowModal(true);
  };

  // ===============================
  // HAPUS DATA
  // ===============================
  const handleDelete = async (id) => {
    const konfirmasi = window.confirm(
      "Apakah kamu yakin ingin menghapus data transparansi ini?"
    );

    if (!konfirmasi) return;

    await deleteDoc(doc(db, "transparansi", id));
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

        {/* LOGO */}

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

        {/* MENU */}

        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">

          {/* Dashboard */}

          <button
            onClick={() => navigate("/admin/dashboard")}
            className="
              w-full flex items-center gap-3
              px-4 py-3 rounded-xl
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
              px-4 py-3 rounded-xl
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
              px-4 py-3 rounded-xl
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

          {/* Pengajuan */}

          <button
            onClick={() => navigate("/admin/pengajuanwargaadmin")}
            className="
              w-full flex items-center gap-3
              px-4 py-3 rounded-xl
              text-sm font-semibold
              text-gray-600
              hover:bg-blue-50
              hover:text-blue-600
              transition
            "
          >
            <ClipboardDocumentListIcon className="h-5 w-5" />
            Pengajuan Warga
          </button>

          {/* Transparansi AKTIF */}

          <button
            onClick={() => navigate("/admin/transparansiadmin")}
            className="
              w-full flex items-center gap-3
              px-4 py-3 rounded-xl
              text-sm font-semibold
              bg-blue-600
              text-white
              shadow-sm
            "
          >
            <BanknotesIcon className="h-5 w-5" />
            Transparansi
          </button>

          {/* Profil */}

          <button
            onClick={() => navigate("/admin/profildesaadmin")}
            className="
              w-full flex items-center gap-3
              px-4 py-3 rounded-xl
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
              px-4 py-3 rounded-xl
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

        {/* LOGOUT */}

        <div className="p-4 border-t border-gray-100 flex-shrink-0">

          <button
            onClick={() => navigate("/login")}
            className="flex w-full items-center gap-3 px-4 py-3 text-sm font-semibold text-red-600 transition-colors hover:text-red-700"
          >
            <Icon name="logout" className="h-5 w-5" />
            Keluar
          </button>

        </div>

      </aside>

      {/* =====================================================
          MAIN
      ====================================================== */}

      <main className="md:ml-64 h-screen">

        {/* TOPBAR */}

        <header
          className="
            fixed top-0 right-0 left-0 md:left-64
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
              Transparansi Desa
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Kelola informasi keuangan Desa Sembon
            </p>
          </div>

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

        {/* CONTENT */}

        <div className="h-screen overflow-y-auto pt-20">

          <div className="p-6 md:p-8">

            {/* HEADER */}

            <section className="mb-6">

              <div
                className="
                  flex flex-col
                  md:flex-row
                  md:items-center
                  md:justify-between
                  gap-4
                "
              >

                <div>
                  <h1 className="text-2xl font-bold text-gray-900">
                    Transparansi Desa
                  </h1>

                  <p className="text-sm text-gray-500 mt-1">
                    Kelola data APBDes, pendapatan, belanja,
                    dan pembangunan Desa Sembon.
                  </p>
                </div>

                <button
                  onClick={() => {
                    setEditingId(null);

                    setForm({
                      tahun: "2026",
                      kategori: "APBDes",
                      judul: "",
                      jumlah: "",
                      status: "Draft",
                      tanggal: "",
                      keterangan: "",
                    });

                    setShowModal(true);
                  }}
                  className="
                    px-5 py-3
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
                  + Tambah Data
                </button>

              </div>

            </section>

            {/* =================================================
                STATISTIK
            ================================================== */}

            <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">

              {/* TOTAL */}

              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">

                <div className="flex items-center gap-4">

                  <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center">

                    <BanknotesIcon className="w-6 h-6 text-blue-600" />

                  </div>

                  <div>
                    <p className="text-sm text-gray-500">
                      Total Data
                    </p>

                    <h3 className="text-2xl font-bold text-gray-900">
                      {transparansi.length}
                    </h3>
                  </div>

                </div>

              </div>

              {/* PUBLISHED */}

              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">

                <div className="flex items-center gap-4">

                  <div className="w-11 h-11 rounded-xl bg-green-50 flex items-center justify-center">

                    <CheckCircleIcon className="w-6 h-6 text-green-600" />

                  </div>

                  <div>
                    <p className="text-sm text-gray-500">
                      Dipublikasikan
                    </p>

                    <h3 className="text-2xl font-bold text-gray-900">
                      {
                        transparansi.filter(
                          (item) =>
                            item.status === "Dipublikasikan"
                        ).length
                      }
                    </h3>
                  </div>

                </div>

              </div>

              {/* DRAFT */}

              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">

                <div className="flex items-center gap-4">

                  <div className="w-11 h-11 rounded-xl bg-yellow-50 flex items-center justify-center">

                    <PencilSquareIcon className="w-6 h-6 text-yellow-600" />

                  </div>

                  <div>
                    <p className="text-sm text-gray-500">
                      Draft
                    </p>

                    <h3 className="text-2xl font-bold text-gray-900">
                      {
                        transparansi.filter(
                          (item) =>
                            item.status === "Draft"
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

                {/* SEARCH */}

                <div className="flex-1">

                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Cari Data
                  </label>

                  <div className="relative">

                    <MagnifyingGlassIcon
                      className="
                        absolute
                        left-4
                        top-1/2
                        -translate-y-1/2
                        w-5 h-5
                        text-gray-400
                      "
                    />

                    <input
                      type="text"
                      value={search}
                      onChange={(e) =>
                        setSearch(e.target.value)
                      }
                      placeholder="Cari data transparansi..."
                      className="
                        w-full
                        pl-11 pr-4
                        py-3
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

                {/* KATEGORI */}

                <div className="w-full md:w-56">

                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Kategori
                  </label>

                  <select
                    value={filterKategori}
                    onChange={(e) =>
                      setFilterKategori(e.target.value)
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
                      Semua Kategori
                    </option>

                    <option value="APBDes">
                      APBDes
                    </option>

                    <option value="Pendapatan">
                      Pendapatan
                    </option>

                    <option value="Belanja">
                      Belanja
                    </option>

                    <option value="Pembangunan">
                      Pembangunan
                    </option>
                  </select>

                </div>

              </div>

            </section>

            {/* =================================================
                DAFTAR TRANSPARANSI
            ================================================== */}

            <section className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">

              <div className="p-6 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

                <div>
                  <h2 className="text-lg font-bold text-gray-900">
                    Daftar Transparansi
                  </h2>

                  <p className="text-sm text-gray-500 mt-1">
                    {filteredData.length} data ditemukan.
                  </p>
                </div>

                {/* Export Buttons */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => exportToExcel(filteredData, "data-transparansi", "Transparansi")}
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-green-50 text-green-700 text-sm font-semibold hover:bg-green-100 transition"
                    disabled={filteredData.length === 0}
                    title="Export ke Excel"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
                    Excel
                  </button>
                  <button
                    onClick={() => exportToWord(filteredData, "data-transparansi", "Data Transparansi Desa Sembon", EXPORT_COLUMNS.transparansi)}
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-blue-50 text-blue-700 text-sm font-semibold hover:bg-blue-100 transition"
                    disabled={filteredData.length === 0}
                    title="Export ke Word"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
                    Word
                  </button>
                </div>
              </div>

              {/* DESKTOP */}

              <div className="hidden lg:block overflow-x-auto">

                <table className="w-full">

                  <thead className="bg-gray-50">

                    <tr>

                      <th className="text-left px-6 py-4 text-xs font-bold text-gray-500 uppercase">
                        Informasi
                      </th>

                      <th className="text-left px-6 py-4 text-xs font-bold text-gray-500 uppercase">
                        Kategori
                      </th>

                      <th className="text-left px-6 py-4 text-xs font-bold text-gray-500 uppercase">
                        Jumlah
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

                    {filteredData.length > 0 ? (

                      filteredData.map((item) => (

                        <tr
                          key={item.id}
                          className="hover:bg-gray-50 transition"
                        >

                          <td className="px-6 py-5">

                            <h3 className="font-semibold text-gray-900">
                              {item.judul}
                            </h3>

                            <p className="text-xs text-gray-400 mt-1">
                              Tahun {item.tahun} •{" "}
                              {item.tanggal || "-"}
                            </p>

                          </td>

                          <td className="px-6 py-5">

                            <span className="inline-flex px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-600">
                              {item.kategori}
                            </span>

                          </td>

                          <td className="px-6 py-5 text-sm font-semibold text-gray-900">
                            {item.jumlah || "-"}
                          </td>

                          <td className="px-6 py-5">

                            <span
                              className={`
                                inline-flex
                                px-3 py-1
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

                          <td className="px-6 py-5">

                                                      <div className="flex flex-col justify-end gap-2">

                                                        <button
                                                          onClick={() =>
                                                            handleEdit(item)
                                                          }
                                                          className="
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
                                                          Edit
                                                        </button>

                                                        <button
                                                          onClick={() =>
                                                            handleDelete(item.id)
                                                          }
                                                          className="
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

                          <BanknotesIcon className="w-10 h-10 mx-auto mb-3 text-gray-300" />

                          <p className="font-semibold text-gray-900">
                            Data tidak ditemukan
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

              {/* MOBILE */}

              <div className="lg:hidden divide-y divide-gray-100">

                {filteredData.length > 0 ? (

                  filteredData.map((item) => (

                    <div
                      key={item.id}
                      className="p-5"
                    >

                      <h3 className="font-bold text-gray-900">
                        {item.judul}
                      </h3>

                      <p className="text-xs text-gray-400 mt-1">
                        Tahun {item.tahun} •{" "}
                        {item.tanggal || "-"}
                      </p>

                      <div className="flex flex-wrap gap-2 mt-3">

                        <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-600">
                          {item.kategori}
                        </span>

                        <span
                          className={`
                            px-2.5 py-1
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

                      <p className="font-semibold text-gray-900 mt-4">
                        {item.jumlah}
                      </p>

                      <div className="flex flex-col gap-2 mt-4">

                                              <button
                                                onClick={() =>
                                                  handleEdit(item)
                                                }
                                                className="
                                                  px-3 py-2
                                                  rounded-lg
                                                  text-xs
                                                  font-semibold
                                                  text-blue-600
                                                  bg-blue-50
                                                "
                                              >
                                                Edit
                                              </button>

                                              <button
                                                onClick={() =>
                                                  handleDelete(item.id)
                                                }
                                                className="
                                                  px-3 py-2
                                                  rounded-lg
                                                  text-xs
                                                  font-semibold
                                                  text-red-600
                                                  bg-red-50
                                                "
                                              >
                                                Hapus
                                              </button>

                                            </div>

                    </div>

                  ))

                ) : (

                  <div className="p-10 text-center">

                    <BanknotesIcon className="w-10 h-10 mx-auto mb-3 text-gray-300" />

                    <p className="font-semibold text-gray-900">
                      Data tidak ditemukan
                    </p>

                  </div>

                )}

              </div>

            </section>

            <div className="h-10"></div>

          </div>

        </div>

      </main>

      {/* =====================================================
          MODAL
      ====================================================== */}

      {showModal && (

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
              w-full
              max-w-2xl
              max-h-[90vh]
              overflow-y-auto
              rounded-2xl
              shadow-xl
            "
          >

            {/* HEADER MODAL */}

            <div
              className="
                p-6
                border-b border-gray-100
                flex items-center justify-between
              "
            >

              <div>

                <h2 className="text-xl font-bold text-gray-900">
                  {editingId !== null
                    ? "Edit Data Transparansi"
                    : "Tambah Data Transparansi"}
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Isi informasi keuangan Desa Sembon.
                </p>

              </div>

              <button
                type="button"
                onClick={resetForm}
                className="
                  w-9 h-9
                  rounded-lg
                  bg-gray-100
                  text-gray-500
                  hover:bg-gray-200
                  transition
                  flex items-center justify-center
                "
              >
                <XMarkIcon className="w-5 h-5" />
              </button>

            </div>

            {/* FORM */}

            <form
              onSubmit={handleSubmit}
              className="p-6 space-y-5"
            >

              {/* TAHUN + KATEGORI */}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                <div>

                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Tahun
                  </label>

                  <input
                    type="text"
                    name="tahun"
                    value={form.tahun}
                    onChange={handleChange}
                    placeholder="Contoh: 2026"
                    className="
                      w-full px-4 py-3
                      border border-gray-200
                      rounded-xl text-sm
                      outline-none
                      focus:border-blue-500
                      focus:ring-2
                      focus:ring-blue-100
                    "
                  />

                </div>

                <div>

                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Kategori
                  </label>

                  <select
                    name="kategori"
                    value={form.kategori}
                    onChange={handleChange}
                    className="
                      w-full px-4 py-3
                      border border-gray-200
                      rounded-xl text-sm
                      bg-white
                      outline-none
                      focus:border-blue-500
                    "
                  >
                    <option value="APBDes">
                      APBDes
                    </option>

                    <option value="Pendapatan">
                      Pendapatan
                    </option>

                    <option value="Belanja">
                      Belanja
                    </option>

                    <option value="Pembangunan">
                      Pembangunan
                    </option>
                  </select>

                </div>

              </div>

              {/* JUDUL */}

              <div>

                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Judul Data
                </label>

                <input
                  type="text"
                  name="judul"
                  value={form.judul}
                  onChange={handleChange}
                  placeholder="Contoh: APBDes Tahun 2026"
                  className="
                    w-full px-4 py-3
                    border border-gray-200
                    rounded-xl text-sm
                    outline-none
                    focus:border-blue-500
                    focus:ring-2
                    focus:ring-blue-100
                  "
                  required
                />

              </div>

              {/* JUMLAH */}

              <div>

                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Jumlah Anggaran
                </label>

                <input
                  type="text"
                  name="jumlah"
                  value={form.jumlah}
                  onChange={handleChange}
                  placeholder="Contoh: Rp 1.850.000.000"
                  className="
                    w-full px-4 py-3
                    border border-gray-200
                    rounded-xl text-sm
                    outline-none
                    focus:border-blue-500
                    focus:ring-2
                    focus:ring-blue-100
                  "
                  required
                />

              </div>

              {/* TANGGAL */}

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

              {/* STATUS */}

              <div>

                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Status
                </label>

                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                  className="
                    w-full px-4 py-3
                    border border-gray-200
                    rounded-xl text-sm
                    bg-white
                    outline-none
                    focus:border-blue-500
                  "
                >
                  <option value="Draft">
                    Draft
                  </option>

                  <option value="Dipublikasikan">
                    Dipublikasikan
                  </option>
                </select>

              </div>

              {/* KETERANGAN */}

              <div>

                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Keterangan
                </label>

                <textarea
                  name="keterangan"
                  value={form.keterangan}
                  onChange={handleChange}
                  rows="5"
                  placeholder="Tuliskan keterangan mengenai data transparansi..."
                  className="
                    w-full px-4 py-3
                    border border-gray-200
                    rounded-xl text-sm
                    outline-none
                    resize-none
                    focus:border-blue-500
                    focus:ring-2
                    focus:ring-blue-100
                  "
                />

              </div>

              {/* BUTTON */}

              <div className="flex flex-col sm:flex-row gap-3 pt-3">

                <button
                  type="button"
                  onClick={resetForm}
                  className="
                    flex-1
                    px-5 py-3
                    rounded-xl
                    border border-gray-200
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
                  className="
                    flex-1
                    px-5 py-3
                    rounded-xl
                    bg-blue-600
                    text-white
                    text-sm
                    font-semibold
                    hover:bg-blue-700
                    transition
                  "
                >
                  {editingId !== null
                    ? "Simpan Perubahan"
                    : "Tambah Data"}
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  );
}

export default TransparansiAdmin;
