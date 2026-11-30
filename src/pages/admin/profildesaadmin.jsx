import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { doc, getDoc, serverTimestamp, setDoc } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { db, storage } from "../../firebase";
import Icon from "../../components/icon";

import {
  PencilIcon,
  UserIcon,
  MapIcon,
  BuildingOffice2Icon,
  HomeIcon,
  HomeModernIcon,
  UsersIcon,
  UserGroupIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";

const emptyProfil = { namaDesa: "", kecamatan: "", kabupaten: "", provinsi: "", kodePos: "", alamat: "", telepon: "", email: "", website: "", kepalaDesa: "", jabatan: "", visi: "", misi: "", misiWujud: "", luasWilayah: "", jumlahDusun: "", jumlahRT: "", jumlahRW: "", jumlahPenduduk: "", jumlahKK: "", sejarah: "", fotoKepalaDesa: "" };

function ProfilDesaAdmin() {
  const navigate = useNavigate();

  // =====================================================
  // DATA PROFIL DESA
  // =====================================================
  const [profil, setProfil] = useState(emptyProfil);

  useEffect(() => {
    getDoc(doc(db, "pengaturan", "profilDesa")).then((snapshot) => {
      if (snapshot.exists()) setProfil({ ...emptyProfil, ...snapshot.data() });
    }).catch((error) => console.error("Gagal memuat profil desa:", error));
  }, []);

  // =====================================================
    // STATUS EDIT
    // =====================================================
    const [isEditing, setIsEditing] = useState(false);

    // =====================================================
    // FILE UPLOAD STATE (Foto Kepala Desa)
        // =====================================================
        const [selectedFile, setSelectedFile] = useState(null);
        const [imagePreview, setImagePreview] = useState(null);

    // =====================================================
    // HANDLE INPUT
    // =====================================================
    const handleChange = (e) => {
      const { name, value } = e.target;

      setProfil((prev) => ({
        ...prev,
        [name]: value,
      }));
    };

    // =====================================================
    // HANDLE FILE SELECTION
    // =====================================================
    const handleFileSelect = (e) => {
      const file = e.target.files[0];
      if (file) {
        if (file.size > 5 * 1024 * 1024) {
          alert("Ukuran file maksimal 5MB. Silakan pilih file yang lebih kecil.");
          return;
        }
        if (!file.type.startsWith("image/")) {
          alert("Format file harus berupa gambar (JPG, PNG, WebP).");
          return;
        }

        // Kompres gambar sebelum upload (max width 800px, quality 0.8)
        compressImage(file, 800, 0.8).then((compressedFile) => {
          setSelectedFile(compressedFile);
          setImagePreview(URL.createObjectURL(compressedFile));
          console.log("🗜️ Gambar dikompres:", {
            original: file.size,
            compressed: compressedFile.size,
            ratio: ((compressedFile.size / file.size) * 100).toFixed(1) + "%"
          });
        }).catch((err) => {
          console.error("Gagal kompres gambar:", err);
          // Fallback: gunakan file asli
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

    // =====================================================
    // SIMPAN
    // =====================================================
    const handleSave = async () => {
      try {
        console.log("📤 [Admin] Menyimpan profil ke Firestore...");
        console.log("📤 [Admin] Data yang disimpan:", profil);

        // Upload foto ke Firebase Storage jika ada file baru
                let fotoUrl = profil.fotoKepalaDesa || "";
                if (selectedFile) {
                  try {
                    const filename = `profil/kepala-desa_${Date.now()}_${selectedFile.name}`;
                    const storageRef = ref(storage, filename);
                    await uploadBytes(storageRef, selectedFile);
                    fotoUrl = await getDownloadURL(storageRef);
                    console.log("✅ Foto Kepala Desa diupload ke Storage:", fotoUrl);
                  } catch (uploadError) {
                    console.error("❌ Error upload foto:", uploadError);
                    throw new Error("Gagal mengupload foto: " + uploadError.message, { cause: uploadError });
                  }
                }

        // Simpan ke Firestore dengan URL foto
        await setDoc(doc(db, "pengaturan", "profilDesa"), { ...profil, fotoKepalaDesa: fotoUrl, updatedAt: serverTimestamp() }, { merge: true });

        console.log("✅ [Admin] Profil berhasil disimpan ke Firestore");
        setIsEditing(false);
        alert("Profil Desa berhasil diperbarui.\n\nBuka /admin/debug-profil atau refresh halaman publik untuk verifikasi.");
      } catch (error) {
        console.error("❌ [Admin] Gagal menyimpan profil desa:", error);
        alert("Profil Desa gagal disimpan ke Firebase.\n\nError: " + error.message);
      }
    };

  // =====================================================
  // RESET
    // =====================================================
    const handleReset = () => {
      setProfil(emptyProfil);
      setIsEditing(false);
      setSelectedFile(null);
      setImagePreview(null);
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
          <div
            className="
              w-11
              h-11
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
            <Icon name="chart" className="h-5 w-5" />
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
              text-gray-600
              hover:bg-blue-50
              hover:text-blue-600
              transition
            "
          >
            <Icon name="news" className="h-5 w-5" />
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
            <Icon name="document" className="h-5 w-5" />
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
            <Icon name="clipboard" className="h-5 w-5" />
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
            <Icon name="money" className="h-5 w-5" />
            Transparansi
          </button>

          {/* Profil Aktif */}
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
              bg-blue-600
              text-white
              shadow-sm
            "
          >
            <Icon name="home" className="h-5 w-5" />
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
            <Icon name="users" className="h-5 w-5" />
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
            <h2 className="text-xl font-bold text-gray-900">
              Profil Desa
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Kelola informasi dan profil Desa Sembon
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
                w-10
                h-10
                rounded-full
                bg-blue-600
                text-white
                flex
                items-center
                justify-center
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
                  flex
                  flex-col
                  md:flex-row
                  md:items-center
                  md:justify-between
                  gap-4
                "
              >

                <div>
                  <h1 className="text-2xl font-bold text-gray-900">
                    Profil Desa Sembon
                  </h1>

                  <p className="text-sm text-gray-500 mt-1">
                    Kelola informasi umum, pemerintahan, wilayah,
                    serta sejarah Desa Sembon.
                  </p>
                </div>

                <div className="flex gap-3">

                  {isEditing ? (
                    <>
                      <button
                        onClick={handleReset}
                        className="
                          px-5
                          py-3
                          rounded-xl
                          border
                          border-gray-200
                          bg-white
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
                        onClick={handleSave}
                        className="
                          px-5
                          py-3
                          rounded-xl
                          bg-blue-600
                          text-white
                          text-sm
                          font-semibold
                          hover:bg-blue-700
                          transition
                          shadow-sm
                        "
                      >
                        Simpan Perubahan
                      </button>
                    </>
                  ) : (
                    <button
                      onClick={() => setIsEditing(true)}
                      className="
                        px-5
                        py-3
                        rounded-xl
                        bg-blue-600
                        text-white
                        text-sm
                        font-semibold
                        hover:bg-blue-700
                        transition
                        shadow-sm
                        flex
                        items-center
                        gap-2
                      "
                    >
                      <PencilIcon className="w-5 h-5" />
                      Edit Profil
                    </button>
                  )}

                </div>

              </div>

            </section>

            {/* =================================================
                INFORMASI UMUM
            ================================================== */}
            <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">

              <div className="mb-6">

                <h2 className="text-lg font-bold text-gray-900">
                  Informasi Umum Desa
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Informasi dasar mengenai Desa Sembon.
                </p>

              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                {/* Nama Desa */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Nama Desa
                  </label>

                  <input
                    type="text"
                    name="namaDesa"
                    value={profil.namaDesa}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className="
                      w-full
                      px-4
                      py-3
                      border
                      border-gray-200
                      rounded-xl
                      text-sm
                      outline-none
                      disabled:bg-gray-50
                      disabled:text-gray-600
                      focus:border-blue-500
                      focus:ring-2
                      focus:ring-blue-100
                    "
                  />
                </div>

                {/* Kecamatan */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Kecamatan
                  </label>

                  <input
                    type="text"
                    name="kecamatan"
                    value={profil.kecamatan}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className="
                      w-full
                      px-4
                      py-3
                      border
                      border-gray-200
                      rounded-xl
                      text-sm
                      outline-none
                      disabled:bg-gray-50
                      disabled:text-gray-600
                      focus:border-blue-500
                    "
                  />
                </div>

                {/* Kabupaten */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Kabupaten
                  </label>

                  <input
                    type="text"
                    name="kabupaten"
                    value={profil.kabupaten}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className="
                      w-full
                      px-4
                      py-3
                      border
                      border-gray-200
                      rounded-xl
                      text-sm
                      outline-none
                      disabled:bg-gray-50
                      disabled:text-gray-600
                      focus:border-blue-500
                    "
                  />
                </div>

                {/* Provinsi */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Provinsi
                  </label>

                  <input
                    type="text"
                    name="provinsi"
                    value={profil.provinsi}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className="
                      w-full
                      px-4
                      py-3
                      border
                      border-gray-200
                      rounded-xl
                      text-sm
                      outline-none
                      disabled:bg-gray-50
                      disabled:text-gray-600
                      focus:border-blue-500
                    "
                  />
                </div>

                {/* Kode Pos */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Kode Pos
                  </label>

                  <input
                    type="text"
                    name="kodePos"
                    value={profil.kodePos}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className="
                      w-full
                      px-4
                      py-3
                      border
                      border-gray-200
                      rounded-xl
                      text-sm
                      outline-none
                      disabled:bg-gray-50
                      disabled:text-gray-600
                      focus:border-blue-500
                    "
                  />
                </div>

                {/* Telepon */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Nomor Telepon
                  </label>

                  <input
                    type="text"
                    name="telepon"
                    value={profil.telepon}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className="
                      w-full
                      px-4
                      py-3
                      border
                      border-gray-200
                      rounded-xl
                      text-sm
                      outline-none
                      disabled:bg-gray-50
                      disabled:text-gray-600
                      focus:border-blue-500
                    "
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Email Desa
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={profil.email}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className="
                      w-full
                      px-4
                      py-3
                      border
                      border-gray-200
                      rounded-xl
                      text-sm
                      outline-none
                      disabled:bg-gray-50
                      disabled:text-gray-600
                      focus:border-blue-500
                    "
                  />
                </div>

                {/* Website */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Website Desa
                  </label>

                  <input
                    type="text"
                    name="website"
                    value={profil.website}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className="
                      w-full
                      px-4
                      py-3
                      border
                      border-gray-200
                      rounded-xl
                      text-sm
                      outline-none
                      disabled:bg-gray-50
                      disabled:text-gray-600
                      focus:border-blue-500
                    "
                  />
                </div>

              </div>

              {/* Alamat */}
              <div className="mt-5">

                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Alamat Kantor Desa
                </label>

                <textarea
                  name="alamat"
                  value={profil.alamat}
                  onChange={handleChange}
                  disabled={!isEditing}
                  rows="3"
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
                    disabled:bg-gray-50
                    disabled:text-gray-600
                    focus:border-blue-500
                    focus:ring-2
                    focus:ring-blue-100
                  "
                />

              </div>

            </section>

            {/* =================================================
                KEPALA DESA
            ================================================== */}
            <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">

              <div className="mb-6">

                <h2 className="text-lg font-bold text-gray-900">
                  Pemerintahan Desa
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Informasi kepala pemerintahan Desa Sembon.
                </p>

              </div>

              <div className="flex flex-col md:flex-row gap-6 items-start">

                {/* Foto */}
                                <div className="w-full md:w-40">

                                  <div
                                    className="
                                      w-32
                                      h-40
                                      mx-auto
                                      md:mx-0
                                      rounded-2xl
                                      bg-gray-100
                                      border
                                      border-gray-200
                                      flex
                                      items-center
                                      justify-center
                                      relative
                                      overflow-hidden
                                    "
                                  >
                                    {(imagePreview || profil.fotoKepalaDesa) ? (
                                      <img
                                        src={imagePreview || profil.fotoKepalaDesa}
                                        alt="Foto Kepala Desa"
                                        className="w-full h-full object-cover"
                                      />
                                    ) : (
                                      <UserIcon className="w-16 h-16 text-gray-400" />
                                    )}
                                    {isEditing && (
                                      <label className="absolute inset-0 flex items-center justify-center bg-black/40 text-white opacity-0 hover:opacity-100 transition-opacity cursor-pointer">
                                        <span className="text-sm font-medium">Ganti Foto</span>
                                        <input
                                          type="file"
                                          accept="image/*"
                                          onChange={handleFileSelect}
                                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                        />
                                      </label>
                                    )}
                                  </div>

                                  {isEditing && (imagePreview || profil.fotoKepalaDesa) && (
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setImagePreview(null);
                                        setSelectedFile(null);
                                      }}
                                      className="mt-2 text-xs text-red-600 hover:text-red-700 flex items-center justify-center gap-1 w-full"
                                    >
                                      <XMarkIcon className="w-3 h-3" />
                                      Hapus Foto
                                    </button>
                                  )}

                                  <p className="text-xs text-gray-400 text-center md:text-left mt-3">
                                    Foto Kepala Desa
                                  </p>

                                </div>

                <div className="flex-1 w-full">

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                    {/* Nama */}
                    <div>

                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Nama Kepala Desa
                      </label>

                      <input
                        type="text"
                        name="kepalaDesa"
                        value={profil.kepalaDesa}
                        onChange={handleChange}
                        disabled={!isEditing}
                        className="
                          w-full
                          px-4
                          py-3
                          border
                          border-gray-200
                          rounded-xl
                          text-sm
                          outline-none
                          disabled:bg-gray-50
                          disabled:text-gray-600
                          focus:border-blue-500
                        "
                      />

                    </div>

                    {/* Jabatan */}
                    <div>

                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Jabatan
                      </label>

                      <input
                        type="text"
                        name="jabatan"
                        value={profil.jabatan}
                        onChange={handleChange}
                        disabled={!isEditing}
                        className="
                          w-full
                          px-4
                          py-3
                          border
                          border-gray-200
                          rounded-xl
                          text-sm
                          outline-none
                          disabled:bg-gray-50
                          disabled:text-gray-600
                          focus:border-blue-500
                        "
                      />

                    </div>

                  </div>

                </div>

              </div>

            </section>

            {/* =================================================
                VISI & MISI
            ================================================== */}
            <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">

              <div className="mb-6">

                <h2 className="text-lg font-bold text-gray-900">
                  Visi & Misi Desa
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Visi dan misi yang menjadi dasar pembangunan Desa Sembon.
                </p>

              </div>

              {/* Visi */}
              <div className="mb-5">

                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Visi Desa
                </label>

                <textarea
                  name="visi"
                  value={profil.visi}
                  onChange={handleChange}
                  disabled={!isEditing}
                  rows="4"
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
                    disabled:bg-gray-50
                    disabled:text-gray-600
                    focus:border-blue-500
                  "
                />

              </div>

              {/* Misi */}
                            <div>

                              <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Misi Desa
                              </label>

                              <textarea
                                name="misi"
                                value={profil.misi}
                                onChange={handleChange}
                                disabled={!isEditing}
                                rows="6"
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
                                  disabled:bg-gray-50
                                  disabled:text-gray-600
                                  focus:border-blue-500
                                "
                              />

                            </div>

                            {/* Mewujudkan Visi Misi */}
                            <div className="mt-5">

                              <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Mewujudkan Visi Misi
                              </label>

                              <textarea
                                name="misiWujud"
                                value={profil.misiWujud}
                                onChange={handleChange}
                                disabled={!isEditing}
                                rows="6"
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
                                  disabled:bg-gray-50
                                  disabled:text-gray-600
                                  focus:border-blue-500
                                "
                                placeholder="Tuliskan langkah-langkah mewujudkan visi misi Desa Sembon..."
                              />

                            </div>

                          </section>

            {/* =================================================
                DATA WILAYAH
            ================================================== */}
            <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">

              <div className="mb-6">

                <h2 className="text-lg font-bold text-gray-900">
                  Data Wilayah & Kependudukan
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Informasi statistik dasar Desa Sembon.
                </p>

              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

                {/* Luas Wilayah */}
                <div className="border border-gray-100 rounded-xl p-5">

                  <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center mb-4">
                    <MapIcon className="w-6 h-6 text-blue-600" />
                  </div>

                  <p className="text-sm text-gray-500">
                    Luas Wilayah
                  </p>

                  {isEditing ? (
                    <input
                      type="text"
                      name="luasWilayah"
                      value={profil.luasWilayah}
                      onChange={handleChange}
                      className="
                        mt-2
                        w-full
                        px-3
                        py-2
                        border
                        border-gray-200
                        rounded-lg
                        text-sm
                      "
                    />
                  ) : (
                    <h3 className="text-xl font-bold text-gray-900 mt-2">
                      {profil.luasWilayah}
                    </h3>
                  )}

                </div>

                {/* Dusun */}
                <div className="border border-gray-100 rounded-xl p-5">

                  <div className="w-11 h-11 rounded-xl bg-green-50 flex items-center justify-center mb-4">
                    <BuildingOffice2Icon className="w-6 h-6 text-green-600" />
                  </div>

                  <p className="text-sm text-gray-500">
                    Jumlah Dusun
                  </p>

                  {isEditing ? (
                    <input
                      type="text"
                      name="jumlahDusun"
                      value={profil.jumlahDusun}
                      onChange={handleChange}
                      className="
                        mt-2
                        w-full
                        px-3
                        py-2
                        border
                        border-gray-200
                        rounded-lg
                        text-sm
                      "
                    />
                  ) : (
                    <h3 className="text-xl font-bold text-gray-900 mt-2">
                      {profil.jumlahDusun}
                    </h3>
                  )}

                </div>

                {/* RT */}
                <div className="border border-gray-100 rounded-xl p-5">

                  <div className="w-11 h-11 rounded-xl bg-yellow-50 flex items-center justify-center mb-4">
                    <HomeIcon className="w-6 h-6 text-yellow-600" />
                  </div>

                  <p className="text-sm text-gray-500">
                    Jumlah RT
                  </p>

                  {isEditing ? (
                    <input
                      type="text"
                      name="jumlahRT"
                      value={profil.jumlahRT}
                      onChange={handleChange}
                      className="
                        mt-2
                        w-full
                        px-3
                        py-2
                        border
                        border-gray-200
                        rounded-lg
                        text-sm
                      "
                    />
                  ) : (
                    <h3 className="text-xl font-bold text-gray-900 mt-2">
                      {profil.jumlahRT}
                    </h3>
                  )}

                </div>

                {/* RW */}
                <div className="border border-gray-100 rounded-xl p-5">

                  <div className="w-11 h-11 rounded-xl bg-purple-50 flex items-center justify-center mb-4">
                    <HomeModernIcon className="w-6 h-6 text-purple-600" />
                  </div>

                  <p className="text-sm text-gray-500">
                    Jumlah RW
                  </p>

                  {isEditing ? (
                    <input
                      type="text"
                      name="jumlahRW"
                      value={profil.jumlahRW}
                      onChange={handleChange}
                      className="
                        mt-2
                        w-full
                        px-3
                        py-2
                        border
                        border-gray-200
                        rounded-lg
                        text-sm
                      "
                    />
                  ) : (
                    <h3 className="text-xl font-bold text-gray-900 mt-2">
                      {profil.jumlahRW}
                    </h3>
                  )}

                </div>

                {/* Penduduk */}
                <div className="border border-gray-100 rounded-xl p-5">

                  <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center mb-4">
                    <UsersIcon className="w-6 h-6 text-blue-600" />
                  </div>

                  <p className="text-sm text-gray-500">
                    Jumlah Penduduk
                  </p>

                  {isEditing ? (
                    <input
                      type="text"
                      name="jumlahPenduduk"
                      value={profil.jumlahPenduduk}
                      onChange={handleChange}
                      className="
                        mt-2
                        w-full
                        px-3
                        py-2
                        border
                        border-gray-200
                        rounded-lg
                        text-sm
                      "
                    />
                  ) : (
                    <h3 className="text-xl font-bold text-gray-900 mt-2">
                      {profil.jumlahPenduduk}
                    </h3>
                  )}

                </div>

                {/* Kepala Keluarga */}
                <div className="border border-gray-100 rounded-xl p-5">

                  <div className="w-11 h-11 rounded-xl bg-red-50 flex items-center justify-center mb-4">
                    <UserGroupIcon className="w-6 h-6 text-red-600" />
                  </div>

                  <p className="text-sm text-gray-500">
                    Jumlah Kepala Keluarga
                  </p>

                  {isEditing ? (
                    <input
                      type="text"
                      name="jumlahKK"
                      value={profil.jumlahKK}
                      onChange={handleChange}
                      className="
                        mt-2
                        w-full
                        px-3
                        py-2
                        border
                        border-gray-200
                        rounded-lg
                        text-sm
                      "
                    />
                  ) : (
                    <h3 className="text-xl font-bold text-gray-900 mt-2">
                      {profil.jumlahKK}
                    </h3>
                  )}

                </div>

              </div>

            </section>

            {/* =================================================
                SEJARAH DESA
            ================================================== */}
            <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">

              <div className="mb-6">

                <h2 className="text-lg font-bold text-gray-900">
                  Sejarah Desa
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Informasi singkat mengenai sejarah Desa Sembon.
                </p>

              </div>

              <textarea
                name="sejarah"
                value={profil.sejarah}
                onChange={handleChange}
                disabled={!isEditing}
                rows="8"
                className="
                  w-full
                  px-4
                  py-3
                  border
                  border-gray-200
                  rounded-xl
                  text-sm
                  leading-7
                  outline-none
                  resize-none
                  disabled:bg-gray-50
                  disabled:text-gray-600
                  focus:border-blue-500
                  focus:ring-2
                  focus:ring-blue-100
                "
              />

            </section>

            {/* FOOTER SPACE */}
            <div className="h-10"></div>

          </div>

        </div>

      </main>

    </div>
  );
}

export default ProfilDesaAdmin;
