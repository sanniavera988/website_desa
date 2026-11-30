import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addDoc, collection, deleteDoc, doc, serverTimestamp, updateDoc } from "firebase/firestore";
import { db } from "../../firebase";
import { useFirestoreCollection } from "../../hooks/useFirestoreCollection";

import {
  ChartBarIcon,
  DocumentTextIcon,
  NewspaperIcon,
  ArrowRightOnRectangleIcon,
  PencilSquareIcon,
  TrashIcon,
  MagnifyingGlassIcon,
  XMarkIcon,
  PlusIcon,
} from "@heroicons/react/24/outline";

function LayananManage() {
  const navigate = useNavigate();

  // =====================================================
  // DATA LAYANAN
  // =====================================================
  const { data: layananList } = useFirestoreCollection("layanan", "createdAt");

  // =====================================================
  // SEARCH
  // =====================================================
  const [search, setSearch] = useState("");

  // =====================================================
  // MODAL
  // =====================================================
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);

  // =====================================================
  // FORM
  // =====================================================
  const [form, setForm] = useState({
    title: "",
    description: "",
    icon: "document",
    items: [],
    status: "Aktif",           // Tambahkan field status
    jam: "08.00 - 15.00",     // Tambahkan field jam operasional
  });

  // =====================================================
  // INPUT BARU UNTUK ITEMS
  // =====================================================
  const [newItem, setNewItem] = useState("");

  // =====================================================
  // FILTER HASIL SEARCH
  // =====================================================
  const filtered = layananList.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  // =====================================================
  // HANDLE INPUT FORM
  // =====================================================
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // =====================================================
  // TAMBAH ITEM KE LIST
  // =====================================================
  const handleAddItem = () => {
    if (newItem.trim()) {
      setForm((prev) => ({
        ...prev,
        items: [...prev.items, newItem.trim()],
      }));
      setNewItem("");
    }
  };

  // =====================================================
  // HAPUS ITEM DARI LIST
  // =====================================================
  const handleRemoveItem = (index) => {
    setForm((prev) => ({
      ...prev,
      items: prev.items.filter((_, i) => i !== index),
    }));
  };

  // =====================================================
  // SUBMIT FORM
  // =====================================================
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title.trim()) {
      alert("Judul layanan wajib diisi.");
      return;
    }

    if (form.items.length === 0) {
      alert("Minimal 1 item harus ditambahkan.");
      return;
    }

    try {
      if (editingId) {
        // Edit
        await updateDoc(doc(db, "layanan", editingId), {
          ...form,
          updatedAt: serverTimestamp(),
        });
        alert("Layanan berhasil diperbarui.");
      } else {
        // Tambah
        await addDoc(collection(db, "layanan"), {
          ...form,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        alert("Layanan berhasil ditambahkan.");
      }
      resetForm();
    } catch (error) {
      console.error("Error:", error);
      alert("Gagal menyimpan layanan: " + error.message);
    }
  };

  // =====================================================
  // RESET FORM
  // =====================================================
  const resetForm = () => {
    setForm({
      title: "",
      description: "",
      icon: "document",
      items: [],
      status: "Aktif",
      jam: "08.00 - 15.00",
    });
    setNewItem("");
    setEditingId(null);
    setShowModal(false);
  };

  // =====================================================
  // EDIT
  // =====================================================
  const handleEdit = (item) => {
    setForm({
      title: item.title,
      description: item.description,
      icon: item.icon || "document",
      items: item.items || [],
      status: item.status || "Aktif",
      jam: item.jam || "08.00 - 15.00",
    });
    setEditingId(item.id);
    setShowModal(true);
  };

  // =====================================================
  // HAPUS
  // =====================================================
  const handleDelete = async (id) => {
    if (window.confirm("Apakah yakin ingin menghapus layanan ini?")) {
      try {
        await deleteDoc(doc(db, "layanan", id));
        alert("Layanan berhasil dihapus.");
      } catch (error) {
        console.error("Error:", error);
        alert("Gagal menghapus layanan.");
      }
    }
  };

  // =====================================================
  // ICON OPTIONS
  // =====================================================
  const iconOptions = [
    { value: "document", label: "Document" },
    { value: "user", label: "User" },
    { value: "home", label: "Home" },
    { value: "building", label: "Building" },
    { value: "users", label: "Users" },
    { value: "clipboard", label: "Clipboard" },
  ];

  return (
    <div className="h-screen bg-gray-100 overflow-hidden">
      {/* =====================================================
          SIDEBAR
      ====================================================== */}
      <aside className="hidden md:flex fixed top-0 left-0 w-64 h-screen bg-white border-r border-gray-200 flex-col z-50">
        {/* LOGO */}
        <button
          onClick={() => navigate("/admin")}
          className="h-20 px-5 flex items-center border-b border-gray-100 flex-shrink-0 w-full text-left hover:bg-gray-50 transition"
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
          <button
            onClick={() => navigate("/admin")}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-gray-600 hover:bg-blue-50 hover:text-blue-600 transition"
          >
            <ChartBarIcon className="h-5 w-5" />
            Dashboard
          </button>

          <button
            onClick={() => navigate("/admin/layanan-manage")}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold bg-blue-600 text-white shadow-sm"
          >
            <DocumentTextIcon className="h-5 w-5" />
            Kelola Layanan
          </button>

          <button
            onClick={() => navigate("/admin/beritaadmin")}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-gray-600 hover:bg-blue-50 hover:text-blue-600 transition"
          >
            <NewspaperIcon className="h-5 w-5" />
            Berita
          </button>
        </nav>

        {/* LOGOUT */}
        <div className="p-4 border-t border-gray-100 flex-shrink-0">
          <button
            onClick={() => navigate("/login")}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-red-600 hover:bg-red-50 transition"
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
        {/* TOPBAR */}
        <header className="fixed top-0 right-0 left-0 md:left-64 h-20 bg-white border-b border-gray-200 flex items-center justify-between px-6 md:px-8 z-40">
          <div>
            <h2 className="text-xl font-bold text-gray-900">Kelola Layanan</h2>
            <p className="text-sm text-gray-500 mt-1">Kelola layanan administrasi Desa Sembon</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:block text-right">
              <p className="text-sm font-semibold text-gray-900">Admin Desa Sembon</p>
              <p className="text-xs text-gray-500">Administrator</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
              A
            </div>
          </div>
        </header>

        {/* CONTENT */}
        <div className="h-screen overflow-y-auto pt-20">
          <div className="p-6 md:p-8">
            {/* HEADER */}
            <section className="mb-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">Layanan Desa</h1>
                  <p className="text-sm text-gray-500 mt-1">Kelola dan edit layanan administrasi yang tersedia.</p>
                </div>
                <button
                  onClick={() => {
                    resetForm();
                    setShowModal(true);
                  }}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-blue-600 text-white rounded-xl text-sm font-semibold hover:bg-blue-700 transition shadow-sm"
                >
                  <PlusIcon className="w-5 h-5" />
                  Tambah Layanan
                </button>
              </div>
            </section>

            {/* STATISTIK */}
            <section className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                <p className="text-sm text-gray-500">Total Layanan</p>
                <p className="mt-2 text-3xl font-bold text-gray-900">{layananList.length}</p>
              </div>
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                <p className="text-sm text-gray-500">Total Sub-Items</p>
                <p className="mt-2 text-3xl font-bold text-gray-900">
                  {layananList.reduce((sum, item) => sum + (item.items?.length || 0), 0)}
                </p>
              </div>
            </section>

            {/* SEARCH */}
            <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 mb-6">
              <div className="relative">
                <MagnifyingGlassIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Cari layanan..."
                  className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>
            </section>

            {/* TABEL LAYANAN */}
            <section className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              {/* Header */}
              <div className="p-6 border-b border-gray-100">
                <h2 className="text-lg font-bold text-gray-900">Daftar Layanan</h2>
                <p className="text-sm text-gray-500 mt-1">{filtered.length} layanan ditemukan.</p>
              </div>

              {/* Table */}
              <div className="overflow-x-auto">
                {filtered.length > 0 ? (
                  <table className="w-full min-w-[700px] text-sm">
                    <thead className="bg-gray-50 border-b border-gray-100">
                      <tr>
                        <th className="px-6 py-4 text-left font-bold text-gray-600">Judul</th>
                        <th className="px-6 py-4 text-left font-bold text-gray-600">Icon</th>
                        <th className="px-6 py-4 text-left font-bold text-gray-600">Items</th>
                        <th className="px-6 py-4 text-right font-bold text-gray-600">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {filtered.map((item) => (
                        <tr key={item.id} className="hover:bg-gray-50 transition">
                          <td className="px-6 py-4">
                            <div>
                              <p className="font-semibold text-gray-900">{item.title}</p>
                              <p className="text-xs text-gray-500 mt-1 line-clamp-1">{item.description}</p>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <span className="inline-flex px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-600">
                              {item.icon}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <span className="inline-flex px-3 py-1 rounded-full text-xs font-semibold bg-green-50 text-green-600">
                              {item.items?.length || 0} item
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex flex-col justify-end gap-2">
                              <button
                                onClick={() => handleEdit(item)}
                                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-blue-600 bg-blue-50 hover:bg-blue-100 transition"
                              >
                                <PencilSquareIcon className="w-4 h-4" />
                                Edit
                              </button>
                              <button
                                onClick={() => handleDelete(item.id)}
                                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-red-600 bg-red-50 hover:bg-red-100 transition"
                              >
                                <TrashIcon className="w-4 h-4" />
                                Hapus
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <div className="p-10 text-center">
                    <DocumentTextIcon className="w-10 h-10 text-gray-300 mx-auto mb-3" />
                    <p className="font-semibold text-gray-900">Layanan tidak ditemukan</p>
                    <p className="text-sm text-gray-500 mt-1">Coba gunakan kata kunci lain atau tambah layanan baru.</p>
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
          MODAL TAMBAH / EDIT LAYANAN
      ====================================================== */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-[100]">
          <div className="bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-xl">
            {/* Modal Header */}
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  {editingId ? "Edit Layanan" : "Tambah Layanan"}
                </h2>
                <p className="text-sm text-gray-500 mt-1">Isi informasi layanan administrasi desa.</p>
              </div>
              <button
                type="button"
                onClick={resetForm}
                className="w-9 h-9 rounded-lg bg-gray-100 text-gray-500 hover:bg-gray-200 transition flex items-center justify-center"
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
                  Judul Layanan
                </label>
                <input
                  type="text"
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="Contoh: Surat Keterangan"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  required
                />
              </div>

              {/* Deskripsi */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Deskripsi Layanan
                </label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Jelaskan tentang layanan ini..."
                  rows="3"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm outline-none resize-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* Icon */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Icon
                </label>
                <select
                  name="icon"
                  value={form.icon}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm bg-white outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                >
                  {iconOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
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
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm bg-white outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                >
                  <option value="Aktif">Aktif</option>
                  <option value="Tidak Aktif">Tidak Aktif</option>
                </select>
              </div>

              {/* Jam Operasional */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Jam Operasional
                </label>
                <input
                  type="text"
                  name="jam"
                  value={form.jam}
                  onChange={handleChange}
                  placeholder="Contoh: 08.00 - 15.00"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* Items */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Sub-Items Layanan
                </label>

                {/* List Items */}
                {form.items.length > 0 && (
                  <div className="mb-4 space-y-2">
                    {form.items.map((item, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between gap-3 p-3 bg-gray-50 rounded-lg border border-gray-200"
                      >
                        <span className="text-sm text-gray-700">{item}</span>
                        <button
                          type="button"
                          onClick={() => handleRemoveItem(index)}
                          className="text-red-600 hover:text-red-800"
                        >
                          <TrashIcon className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {/* Input Tambah */}
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newItem}
                    onChange={(e) => setNewItem(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleAddItem();
                      }
                    }}
                    placeholder="Ketik item baru dan tekan Enter..."
                    className="flex-1 px-4 py-3 border border-gray-200 rounded-xl text-sm outline-none focus:border-blue-500"
                  />
                  <button
                    type="button"
                    onClick={handleAddItem}
                    className="px-4 py-3 bg-blue-50 text-blue-600 rounded-xl text-sm font-semibold hover:bg-blue-100 transition"
                  >
                    Tambah
                  </button>
                </div>
              </div>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-3">
                <button
                  type="button"
                  onClick={resetForm}
                  className="flex-1 px-5 py-3 rounded-xl border border-gray-200 text-gray-600 text-sm font-semibold hover:bg-gray-50 transition"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="flex-1 px-5 py-3 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition"
                >
                  {editingId ? "Simpan Perubahan" : "Tambah Layanan"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default LayananManage;
