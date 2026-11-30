import { useState } from "react";
import { useAppContext } from "../../hooks/useAppContext";
import {
  PlusIcon,
  PencilIcon,
  TrashIcon,
  CheckCircleIcon,
} from "@heroicons/react/24/outline";

function AdminDashboard() {
  const {
    profil,
    updateProfil,
    websiteContent,
    updateWebsiteContent,
    berita,
    addBerita,
    updateBerita,
    deleteBerita,
    layanan,
    addLayanan,
    updateLayanan,
    deleteLayanan,
    transparansi,
    addTransparansi,
    updateTransparansi,
    deleteTransparansi,
    resetData,
  } = useAppContext();

  const [activeTab, setActiveTab] = useState("profil");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [successMsg, setSuccessMsg] = useState("");

  // ============== PROFIL ==============
  const [profilForm, setProfilForm] = useState(profil);

  const handleSaveProfil = () => {
    updateProfil(profilForm);
    setSuccessMsg("Profil Desa berhasil diperbarui!");
    setTimeout(() => setSuccessMsg(""), 3000);
  };

  const handleProfilChange = (e) => {
    const { name, value } = e.target;
    setProfilForm(prev => ({ ...prev, [name]: value }));
  };

  // ============== WEBSITE CONTENT ==============
  const [contentForm, setContentForm] = useState({
    hero_subtitle: websiteContent.hero_subtitle,
    hero_description: websiteContent.hero_description,
    stats_title: websiteContent.stats_title,
    stats_subtitle: websiteContent.stats_subtitle,
    tentang_desa_title: websiteContent.tentang_desa_title,
    tentang_desa_description: websiteContent.tentang_desa_description,
    layanan_title: websiteContent.layanan_title,
    layanan_subtitle: websiteContent.layanan_subtitle,
    footer_brand_tagline: websiteContent.footer_brand_tagline,
    footer_address: websiteContent.footer_address,
    footer_phone: websiteContent.footer_phone,
    footer_email: websiteContent.footer_email,
    footer_copyright: websiteContent.footer_copyright,
    footer_credit: websiteContent.footer_credit,
  });

  const handleSaveContent = () => {
    updateWebsiteContent(contentForm);
    setSuccessMsg("Konten Website berhasil diperbarui!");
    setTimeout(() => setSuccessMsg(""), 3000);
  };

  const handleContentChange = (e) => {
    const { name, value } = e.target;
    setContentForm(prev => ({ ...prev, [name]: value }));
  };

  // ============== BERITA ==============
  const [beritaForm, setBeritaForm] = useState({
    judul: "",
    kategori: "",
    isi: "",
    gambar: "",
    tanggal: new Date().toLocaleDateString("id-ID"),
    status: "Dipublikasikan",
  });

  const handleBeritaChange = (e) => {
    const { name, value } = e.target;
    setBeritaForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSaveBerita = () => {
    if (editingId) {
      updateBerita(editingId, beritaForm);
      setSuccessMsg("Berita berhasil diperbarui!");
    } else {
      addBerita(beritaForm);
      setSuccessMsg("Berita berhasil ditambahkan!");
    }
    setBeritaForm({
      judul: "",
      kategori: "",
      isi: "",
      gambar: "",
      tanggal: new Date().toLocaleDateString("id-ID"),
      status: "Dipublikasikan",
    });
    setEditingId(null);
    setShowForm(false);
    setTimeout(() => setSuccessMsg(""), 3000);
  };

  const handleEditBerita = (item) => {
    setBeritaForm(item);
    setEditingId(item.id);
    setShowForm(true);
  };

  // ============== LAYANAN ==============
  const [layananForm, setLayananForm] = useState({
    nama: "",
    kategori: "",
    deskripsi: "",
    syarat: "",
    biaya: "",
    waktu: "",
    status: "Aktif",
  });

  const handleLayananChange = (e) => {
    const { name, value } = e.target;
    setLayananForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSaveLayanan = () => {
    if (editingId) {
      updateLayanan(editingId, layananForm);
      setSuccessMsg("Layanan berhasil diperbarui!");
    } else {
      addLayanan(layananForm);
      setSuccessMsg("Layanan berhasil ditambahkan!");
    }
    setLayananForm({
      nama: "",
      kategori: "",
      deskripsi: "",
      syarat: "",
      biaya: "",
      waktu: "",
      status: "Aktif",
    });
    setEditingId(null);
    setShowForm(false);
    setTimeout(() => setSuccessMsg(""), 3000);
  };

  const handleEditLayanan = (item) => {
    setLayananForm(item);
    setEditingId(item.id);
    setShowForm(true);
  };

  // ============== TRANSPARANSI ==============
  const [transparansiForm, setTransparansiForm] = useState({
    judul: "",
    kategori: "",
    jumlah: "",
    tahun: new Date().getFullYear(),
    keterangan: "",
    status: "Dipublikasikan",
  });

  const handleTransparansiChange = (e) => {
    const { name, value } = e.target;
    setTransparansiForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSaveTransparansi = () => {
    if (editingId) {
      updateTransparansi(editingId, transparansiForm);
      setSuccessMsg("Transparansi berhasil diperbarui!");
    } else {
      addTransparansi(transparansiForm);
      setSuccessMsg("Transparansi berhasil ditambahkan!");
    }
    setTransparansiForm({
      judul: "",
      kategori: "",
      jumlah: "",
      tahun: new Date().getFullYear(),
      keterangan: "",
      status: "Dipublikasikan",
    });
    setEditingId(null);
    setShowForm(false);
    setTimeout(() => setSuccessMsg(""), 3000);
  };

  const handleEditTransparansi = (item) => {
    setTransparansiForm(item);
    setEditingId(item.id);
    setShowForm(true);
  };

  return (
    <main className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">

        {/* ============== HEADER ============== */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600 mt-2">Kelola semua konten website dan dashboard Desa Sembon</p>
        </div>

        {/* ============== SUCCESS MESSAGE ============== */}
        {successMsg && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-3">
            <CheckCircleIcon className="w-5 h-5 text-green-600" />
            <p className="text-green-700 font-medium">{successMsg}</p>
          </div>
        )}

        {/* ============== TABS ============== */}
        <div className="mb-8 border-b border-gray-200">
          <div className="flex gap-8 overflow-x-auto">
            {[
              { id: "profil", label: "Profil Desa" },
              { id: "konten", label: "Konten Website" },
              { id: "berita", label: "Berita" },
              { id: "layanan", label: "Layanan" },
              { id: "transparansi", label: "Transparansi" },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setShowForm(false);
                  setEditingId(null);
                }}
                className={`py-3 px-1 font-medium text-sm border-b-2 transition ${
                  activeTab === tab.id
                    ? "border-blue-600 text-blue-600"
                    : "border-transparent text-gray-600 hover:text-gray-900"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* ============== TAB CONTENT ============== */}
        <div className="bg-white rounded-lg shadow-sm p-6">

          {/* ============== PROFIL DESA ============== */}
          {activeTab === "profil" && (
            <div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Nama Desa</label>
                  <input
                    type="text"
                    name="namaDesa"
                    value={profilForm.namaDesa}
                    onChange={handleProfilChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Kecamatan</label>
                  <input
                    type="text"
                    name="kecamatan"
                    value={profilForm.kecamatan}
                    onChange={handleProfilChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Kabupaten</label>
                  <input
                    type="text"
                    name="kabupaten"
                    value={profilForm.kabupaten}
                    onChange={handleProfilChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Provinsi</label>
                  <input
                    type="text"
                    name="provinsi"
                    value={profilForm.provinsi}
                    onChange={handleProfilChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Kepala Desa</label>
                  <input
                    type="text"
                    name="kepalaDesa"
                    value={profilForm.kepalaDesa}
                    onChange={handleProfilChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Jumlah Penduduk</label>
                  <input
                    type="text"
                    name="jumlahPenduduk"
                    value={profilForm.jumlahPenduduk}
                    onChange={handleProfilChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Visi</label>
                  <textarea
                    name="visi"
                    value={profilForm.visi}
                    onChange={handleProfilChange}
                    rows="3"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Misi</label>
                  <textarea
                    name="misi"
                    value={profilForm.misi}
                    onChange={handleProfilChange}
                    rows="3"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <button
                onClick={handleSaveProfil}
                className="mt-6 px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition"
              >
                Simpan Perubahan
              </button>
            </div>
          )}

          {/* ============== KONTEN WEBSITE ============== */}
          {activeTab === "konten" && (
            <div>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Subtitle Hero</label>
                  <input
                    type="text"
                    name="hero_subtitle"
                    value={contentForm.hero_subtitle}
                    onChange={handleContentChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Deskripsi Hero</label>
                  <textarea
                    name="hero_description"
                    value={contentForm.hero_description}
                    onChange={handleContentChange}
                    rows="4"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Judul Statistik</label>
                    <input
                      type="text"
                      name="stats_title"
                      value={contentForm.stats_title}
                      onChange={handleContentChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Subtitle Statistik</label>
                    <input
                      type="text"
                      name="stats_subtitle"
                      value={contentForm.stats_subtitle}
                      onChange={handleContentChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Judul Tentang Desa</label>
                  <input
                    type="text"
                    name="tentang_desa_title"
                    value={contentForm.tentang_desa_title}
                    onChange={handleContentChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Deskripsi Tentang Desa</label>
                  <textarea
                    name="tentang_desa_description"
                    value={contentForm.tentang_desa_description}
                    onChange={handleContentChange}
                    rows="4"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Judul Layanan</label>
                  <input
                    type="text"
                    name="layanan_title"
                    value={contentForm.layanan_title}
                    onChange={handleContentChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Subtitle Layanan</label>
                  <input
                    type="text"
                    name="layanan_subtitle"
                    value={contentForm.layanan_subtitle}
                    onChange={handleContentChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* ============== FOOTER SECTION ============== */}
                <div className="pt-6 border-t border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">🦶 Footer Section</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Brand Tagline</label>
                      <textarea
                        name="footer_brand_tagline"
                        value={contentForm.footer_brand_tagline}
                        onChange={handleContentChange}
                        rows="2"
                        placeholder="Deskripsi singkat tentang Desa Sembon"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Alamat</label>
                        <input
                          type="text"
                          name="footer_address"
                          value={contentForm.footer_address}
                          onChange={handleContentChange}
                          placeholder="Jl. Raya Sembon, Kec. Sembon, Kab. Tulungagung, Jawa Timur"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Telepon</label>
                        <input
                          type="text"
                          name="footer_phone"
                          value={contentForm.footer_phone}
                          onChange={handleContentChange}
                          placeholder="(0355) 123456"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                        <input
                          type="email"
                          name="footer_email"
                          value={contentForm.footer_email}
                          onChange={handleContentChange}
                          placeholder="desasembon@tulungagung.go.id"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Copyright</label>
                        <input
                          type="text"
                          name="footer_copyright"
                          value={contentForm.footer_copyright}
                          onChange={handleContentChange}
                          placeholder="© 2024 Desa Sembon. All rights reserved."
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Kredit Website</label>
                      <input
                        type="text"
                        name="footer_credit"
                        value={contentForm.footer_credit}
                        onChange={handleContentChange}
                        placeholder="Dibuat oleh Tim IT Desa Sembon"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                </div>
              </div>
              <button
                onClick={handleSaveContent}
                className="mt-6 px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition"
              >
                Simpan Perubahan
              </button>
            </div>
          )}

          {/* ============== BERITA ============== */}
          {activeTab === "berita" && (
            <div>
              {!showForm ? (
                <div>
                  <button
                    onClick={() => {
                      setShowForm(true);
                      setBeritaForm({
                        judul: "",
                        kategori: "",
                        isi: "",
                        gambar: "",
                        tanggal: new Date().toLocaleDateString("id-ID"),
                        status: "Dipublikasikan",
                      });
                      setEditingId(null);
                    }}
                    className="mb-6 px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition flex items-center gap-2"
                  >
                    <PlusIcon className="w-5 h-5" />
                    Tambah Berita
                  </button>
                  <div className="space-y-4">
                    {berita.map(item => (
                      <div key={item.id} className="border border-gray-200 rounded-lg p-4 flex items-center justify-between">
                        <div>
                          <h3 className="font-bold text-gray-900">{item.judul}</h3>
                          <p className="text-sm text-gray-600">{item.tanggal}</p>
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleEditBerita(item)}
                            className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-lg font-medium hover:bg-yellow-200 transition flex items-center gap-1"
                          >
                            <PencilIcon className="w-4 h-4" />
                            Edit
                          </button>
                          <button
                            onClick={() => {
                              deleteBerita(item.id);
                              setSuccessMsg("Berita berhasil dihapus!");
                              setTimeout(() => setSuccessMsg(""), 3000);
                            }}
                            className="px-3 py-1 bg-red-100 text-red-700 rounded-lg font-medium hover:bg-red-200 transition flex items-center gap-1"
                          >
                            <TrashIcon className="w-4 h-4" />
                            Hapus
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div>
                  <div className="space-y-4 mb-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Judul</label>
                      <input
                        type="text"
                        name="judul"
                        value={beritaForm.judul}
                        onChange={handleBeritaChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Kategori</label>
                      <input
                        type="text"
                        name="kategori"
                        value={beritaForm.kategori}
                        onChange={handleBeritaChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Isi Berita</label>
                      <textarea
                        name="isi"
                        value={beritaForm.isi}
                        onChange={handleBeritaChange}
                        rows="5"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">URL Gambar</label>
                      <input
                        type="text"
                        name="gambar"
                        value={beritaForm.gambar}
                        onChange={handleBeritaChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                      <select
                        name="status"
                        value={beritaForm.status}
                        onChange={handleBeritaChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option>Dipublikasikan</option>
                        <option>Draft</option>
                      </select>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <button
                      onClick={handleSaveBerita}
                      className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition"
                    >
                      Simpan
                    </button>
                    <button
                      onClick={() => {
                        setShowForm(false);
                        setEditingId(null);
                      }}
                      className="px-6 py-2 bg-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-400 transition"
                    >
                      Batal
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ============== LAYANAN ============== */}
          {activeTab === "layanan" && (
            <div>
              {!showForm ? (
                <div>
                  <button
                    onClick={() => {
                      setShowForm(true);
                      setLayananForm({
                        nama: "",
                        kategori: "",
                        deskripsi: "",
                        syarat: "",
                        biaya: "",
                        waktu: "",
                        status: "Aktif",
                      });
                      setEditingId(null);
                    }}
                    className="mb-6 px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition flex items-center gap-2"
                  >
                    <PlusIcon className="w-5 h-5" />
                    Tambah Layanan
                  </button>
                  <div className="space-y-4">
                    {layanan.map(item => (
                      <div key={item.id} className="border border-gray-200 rounded-lg p-4 flex items-center justify-between">
                        <div>
                          <h3 className="font-bold text-gray-900">{item.nama}</h3>
                          <p className="text-sm text-gray-600">{item.kategori}</p>
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleEditLayanan(item)}
                            className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-lg font-medium hover:bg-yellow-200 transition flex items-center gap-1"
                          >
                            <PencilIcon className="w-4 h-4" />
                            Edit
                          </button>
                          <button
                            onClick={() => {
                              deleteLayanan(item.id);
                              setSuccessMsg("Layanan berhasil dihapus!");
                              setTimeout(() => setSuccessMsg(""), 3000);
                            }}
                            className="px-3 py-1 bg-red-100 text-red-700 rounded-lg font-medium hover:bg-red-200 transition flex items-center gap-1"
                          >
                            <TrashIcon className="w-4 h-4" />
                            Hapus
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div>
                  <div className="space-y-4 mb-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Nama Layanan</label>
                      <input
                        type="text"
                        name="nama"
                        value={layananForm.nama}
                        onChange={handleLayananChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Kategori</label>
                      <select
                        name="kategori"
                        value={layananForm.kategori}
                        onChange={handleLayananChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="">Pilih kategori...</option>
                        <option value="Surat Keterangan">Surat Keterangan</option>
                        <option value="Surat Pengantar">Surat Pengantar</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Deskripsi</label>
                      <textarea
                        name="deskripsi"
                        value={layananForm.deskripsi}
                        onChange={handleLayananChange}
                        rows="4"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Syarat</label>
                      <textarea
                        name="syarat"
                        value={layananForm.syarat}
                        onChange={handleLayananChange}
                        rows="3"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Biaya</label>
                      <input
                        type="text"
                        name="biaya"
                        value={layananForm.biaya}
                        onChange={handleLayananChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Waktu Penyelesaian</label>
                      <input
                        type="text"
                        name="waktu"
                        value={layananForm.waktu}
                        onChange={handleLayananChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                      <select
                        name="status"
                        value={layananForm.status}
                        onChange={handleLayananChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option>Aktif</option>
                        <option>Non-Aktif</option>
                      </select>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <button
                      onClick={handleSaveLayanan}
                      className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition"
                    >
                      Simpan
                    </button>
                    <button
                      onClick={() => {
                        setShowForm(false);
                        setEditingId(null);
                      }}
                      className="px-6 py-2 bg-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-400 transition"
                    >
                      Batal
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ============== TRANSPARANSI ============== */}
          {activeTab === "transparansi" && (
            <div>
              {!showForm ? (
                <div>
                  <button
                    onClick={() => {
                      setShowForm(true);
                      setTransparansiForm({
                        judul: "",
                        kategori: "",
                        jumlah: "",
                        tahun: new Date().getFullYear(),
                        keterangan: "",
                        status: "Dipublikasikan",
                      });
                      setEditingId(null);
                    }}
                    className="mb-6 px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition flex items-center gap-2"
                  >
                    <PlusIcon className="w-5 h-5" />
                    Tambah Transparansi
                  </button>
                  <div className="space-y-4">
                    {transparansi.map(item => (
                      <div key={item.id} className="border border-gray-200 rounded-lg p-4 flex items-center justify-between">
                        <div>
                          <h3 className="font-bold text-gray-900">{item.judul}</h3>
                          <p className="text-sm text-gray-600">{item.jumlah} - {item.tahun}</p>
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleEditTransparansi(item)}
                            className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-lg font-medium hover:bg-yellow-200 transition flex items-center gap-1"
                          >
                            <PencilIcon className="w-4 h-4" />
                            Edit
                          </button>
                          <button
                            onClick={() => {
                              deleteTransparansi(item.id);
                              setSuccessMsg("Transparansi berhasil dihapus!");
                              setTimeout(() => setSuccessMsg(""), 3000);
                            }}
                            className="px-3 py-1 bg-red-100 text-red-700 rounded-lg font-medium hover:bg-red-200 transition flex items-center gap-1"
                          >
                            <TrashIcon className="w-4 h-4" />
                            Hapus
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div>
                  <div className="space-y-4 mb-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Judul</label>
                      <input
                        type="text"
                        name="judul"
                        value={transparansiForm.judul}
                        onChange={handleTransparansiChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Kategori</label>
                      <input
                        type="text"
                        name="kategori"
                        value={transparansiForm.kategori}
                        onChange={handleTransparansiChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Jumlah</label>
                      <input
                        type="text"
                        name="jumlah"
                        value={transparansiForm.jumlah}
                        onChange={handleTransparansiChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Tahun</label>
                      <input
                        type="number"
                        name="tahun"
                        value={transparansiForm.tahun}
                        onChange={handleTransparansiChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Keterangan</label>
                      <textarea
                        name="keterangan"
                        value={transparansiForm.keterangan}
                        onChange={handleTransparansiChange}
                        rows="4"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                      <select
                        name="status"
                        value={transparansiForm.status}
                        onChange={handleTransparansiChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option>Dipublikasikan</option>
                        <option>Draft</option>
                      </select>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <button
                      onClick={handleSaveTransparansi}
                      className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition"
                    >
                      Simpan
                    </button>
                    <button
                      onClick={() => {
                        setShowForm(false);
                        setEditingId(null);
                      }}
                      className="px-6 py-2 bg-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-400 transition"
                    >
                      Batal
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

        </div>

        {/* ============== RESET DATA ============== */}
        <div className="mt-8 p-6 bg-red-50 border border-red-200 rounded-lg">
          <h3 className="font-bold text-red-900 mb-2">Danger Zone</h3>
          <p className="text-sm text-red-700 mb-4">Klik tombol di bawah untuk mengembalikan semua data ke kondisi awal.</p>
          <button
            onClick={() => {
              if (window.confirm("Apakah Anda yakin? Data yang sudah diubah akan hilang!")) {
                resetData();
                setSuccessMsg("Data berhasil direset ke kondisi awal!");
                setTimeout(() => setSuccessMsg(""), 3000);
              }
            }}
            className="px-4 py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition"
          >
            Reset Semua Data
          </button>
        </div>

      </div>
    </main>
  );
}

export default AdminDashboard;
