import { useState, useEffect } from "react";
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
import { db, storage } from "../../firebase";
import { ref, uploadBytes, getDownloadURL, deleteObject } from "firebase/storage";
import { PencilIcon, CheckIcon, XMarkIcon } from "@heroicons/react/24/outline";

const emptyContent = {
  hero_subtitle: "",
  hero_description: "",
  tentang_desa_title: "",
  tentang_desa_description: "",
  tentang_desa_image: "",
  layanan_title: "",
  layanan_subtitle: "",
  stats_title: "",
  stats_subtitle: "",
  // Footer fields
  footer_brand_tagline: "",
  footer_address: "",
  footer_phone: "",
  footer_email: "",
  footer_copyright: "",
  footer_credit: "",
};

function WebsiteContentAdmin() {
  const [content, setContent] = useState(emptyContent);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saved, setSaved] = useState(false);
  // Image upload state
  const [selectedFile, setSelectedFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [uploading, setUploading] = useState(false);

  // Load data
  useEffect(() => {
    const loadContent = async () => {
      try {
        const docSnap = await getDoc(doc(db, "pengaturan", "websiteContent"));
        if (docSnap.exists()) {
          setContent({ ...emptyContent, ...docSnap.data() });
        }
        setLoading(false);
      } catch (error) {
        console.error("Error loading content:", error);
        setLoading(false);
      }
    };
    loadContent();
  }, []);

  // Compress image before upload (max 1200px, quality 0.8)
  const compressImage = (file, maxWidth = 1200, quality = 0.8) => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement("canvas");
          let { width, height } = img;
          if (width > maxWidth) {
            height = (height * maxWidth) / width;
            width = maxWidth;
          }
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, width, height);
          canvas.toBlob(
            (blob) => resolve(new File([blob], file.name, { type: "image/jpeg", lastModified: Date.now() })),
            "image/jpeg",
            quality
          );
        };
        img.src = e.target.result;
      };
      reader.readAsDataURL(file);
    });
  };

  const handleFileSelect = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validasi
    if (file.size > 5 * 1024 * 1024) {
      alert("Ukuran file maksimal 5MB. Silakan pilih file yang lebih kecil.");
      return;
    }
    if (!file.type.startsWith("image/")) {
      alert("Format file harus berupa gambar (JPG, PNG, WebP).");
      return;
    }

    // Kompres gambar
    try {
      const compressedFile = await compressImage(file);
      console.log("🗜️ Gambar dikompres:", {
        original: file.size,
        compressed: compressedFile.size,
        ratio: ((compressedFile.size / file.size) * 100).toFixed(1) + "%"
      });
      setSelectedFile(compressedFile);
      setImagePreview(URL.createObjectURL(compressedFile));
      // Update content dengan preview URL sementara
      handleChange("tentang_desa_image", URL.createObjectURL(compressedFile));
    } catch (err) {
      console.error("❌ Gagal kompres gambar:", err);
      alert("Gagal memproses gambar. Silakan coba lagi.");
    }
  };

  const handleRemoveImage = () => {
    setSelectedFile(null);
    setImagePreview(null);
    handleChange("tentang_desa_image", "");
  };

  const uploadImage = async (file, oldImageUrl = null) => {
    if (!file) return oldImageUrl || "";

    // Hapus gambar lama dari Firebase Storage (jika ada dan bukan DataURL/Blob)
    if (oldImageUrl && oldImageUrl.startsWith("https://firebasestorage.googleapis.com")) {
      try {
        const oldRef = ref(storage, oldImageUrl);
        await deleteObject(oldRef);
        console.log("✅ Gambar lama dihapus dari Storage");
      } catch (err) {
        console.warn("⚠️ Gagal hapus gambar lama:", err);
      }
    }

    setUploading(true);
    try {
      // Upload ke Firebase Storage
      const timestamp = Date.now();
      const fileName = `website/tentang-desa_${timestamp}_${file.name}`;
      const storageRef = ref(storage, fileName);
      await uploadBytes(storageRef, file);
      const downloadURL = await getDownloadURL(storageRef);
      console.log("✅ Gambar diupload ke Storage:", downloadURL);
      return downloadURL;
    } catch (err) {
      console.error("❌ Gagal upload gambar:", err);
      throw new Error("Gagal mengupload gambar: " + err.message, { cause: err });
    } finally {
      setUploading(false);
    }
  };

  const handleChange = (field, value) => {
    setContent(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    try {
      let finalContent = { ...content };

      // Upload gambar baru jika ada file yang dipilih
      if (selectedFile) {
        const oldImageUrl = content.tentang_desa_image && content.tentang_desa_image.startsWith("https://firebasestorage.googleapis.com")
          ? content.tentang_desa_image
          : null;
        finalContent.tentang_desa_image = await uploadImage(selectedFile, oldImageUrl);
      }

      await setDoc(doc(db, "pengaturan", "websiteContent"), {
        ...finalContent,
        updatedAt: serverTimestamp()
      }, { merge: true });
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
      setIsEditing(false);
      setSelectedFile(null);
      setImagePreview(null);
    } catch (error) {
      alert("Error menyimpan: " + error.message);
    }
  };

  if (loading) {
    return <div className="p-8 text-center">Memuat...</div>;
  }

  return (
    <div className="h-screen bg-gray-100 overflow-hidden md:ml-64">
      <div className="h-screen overflow-y-auto pt-20 p-6 md:p-8">
        <div className="max-w-4xl mx-auto">
          {/* HEADER */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              <h1 className="text-3xl font-bold text-gray-900">Kelola Konten Website</h1>
              {saved && <span className="text-green-600 font-semibold">✅ Tersimpan</span>}
            </div>
            <p className="text-gray-600">Edit teks dan konten yang ditampilkan di website utama</p>
          </div>

          {/* FORM */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
            
            {/* HERO SECTION */}
            <div className="mb-8 pb-8 border-b">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">🎯 Hero Section (Bagian Depan Home)</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Subtitle/Slogan Desa
                  </label>
                  <input
                    type="text"
                    value={content.hero_subtitle}
                    onChange={(e) => handleChange("hero_subtitle", e.target.value)}
                    disabled={!isEditing}
                    placeholder="Contoh: Desa Sembon - Desa yang Maju dan Sejahtera"
                    className="w-full px-4 py-2 border rounded-lg disabled:bg-gray-50"
                  />
                  <p className="text-xs text-gray-500 mt-1">Tampil di banner atas home</p>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Deskripsi Desa (Hero)
                  </label>
                  <textarea
                    value={content.hero_description}
                    onChange={(e) => handleChange("hero_description", e.target.value)}
                    disabled={!isEditing}
                    placeholder="Contoh: Kami adalah desa yang terus berkembang dengan semangat kebersamaan..."
                    rows="4"
                    className="w-full px-4 py-2 border rounded-lg disabled:bg-gray-50"
                  />
                  <p className="text-xs text-gray-500 mt-1">Tampil di banner atas home</p>
                </div>
              </div>
            </div>

            {/* TENTANG DESA */}
            <div className="mb-8 pb-8 border-b">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">📖 Tentang Desa Section</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Judul Tentang Desa
                  </label>
                  <input
                    type="text"
                    value={content.tentang_desa_title}
                    onChange={(e) => handleChange("tentang_desa_title", e.target.value)}
                    disabled={!isEditing}
                    placeholder="Contoh: Mengenal Lebih Dekat Desa Sembon"
                    className="w-full px-4 py-2 border rounded-lg disabled:bg-gray-50"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Deskripsi Tentang Desa
                  </label>
                  <textarea
                    value={content.tentang_desa_description}
                    onChange={(e) => handleChange("tentang_desa_description", e.target.value)}
                    disabled={!isEditing}
                    placeholder="Deskripsi lengkap tentang desa..."
                    rows="4"
                    className="w-full px-4 py-2 border rounded-lg disabled:bg-gray-50"
                  />
                  <p className="text-xs text-gray-500 mt-1">Tampil di section "Tentang Desa" di home</p>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Gambar Tentang Desa
                  </label>
                  {/* Preview - show existing image or new file preview */}
                  {(imagePreview || (content.tentang_desa_image && !selectedFile)) && (
                    <div className="relative mt-2 group">
                      <img
                        src={imagePreview || content.tentang_desa_image}
                        alt="Preview"
                        className="h-48 w-auto max-w-full rounded-xl object-cover border border-gray-200"
                      />
                      {/* Hapus gambar overlay */}
                      <button
                        type="button"
                        onClick={handleRemoveImage}
                        className="absolute top-2 right-2 w-8 h-8 rounded-full bg-red-600 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg hover:bg-red-700"
                        aria-label="Hapus gambar"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                      </button>
                      {uploading && (
                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center rounded-xl">
                          <div className="text-white text-sm font-medium">Mengupload...</div>
                        </div>
                      )}
                    </div>
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileSelect}
                    className="mt-2 block w-full text-sm text-gray-600 file:mr-4 file:rounded-lg file:border-0 file:bg-blue-50 file:px-4 file:py-2 file:font-semibold file:text-blue-700"
                    disabled={uploading || !isEditing}
                  />
                  <p className="text-xs text-gray-500 mt-1">Upload gambar (max 5MB, JPG/PNG/WebP). Akan dikompres otomatis.</p>
                </div>
              </div>
            </div>

            {/* STATISTIK */}
            <div className="mb-8 pb-8 border-b">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">📊 Statistik Section</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Judul Statistik
                  </label>
                  <input
                    type="text"
                    value={content.stats_title}
                    onChange={(e) => handleChange("stats_title", e.target.value)}
                    disabled={!isEditing}
                    placeholder="Contoh: Desa Sembon dalam Angka"
                    className="w-full px-4 py-2 border rounded-lg disabled:bg-gray-50"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Subtitle Statistik
                  </label>
                  <input
                    type="text"
                    value={content.stats_subtitle}
                    onChange={(e) => handleChange("stats_subtitle", e.target.value)}
                    disabled={!isEditing}
                    placeholder="Contoh: Informasi singkat mengenai kondisi desa"
                    className="w-full px-4 py-2 border rounded-lg disabled:bg-gray-50"
                  />
                </div>
              </div>
            </div>

            {/* LAYANAN */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">🏪 Layanan Section</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Judul Layanan
                  </label>
                  <input
                    type="text"
                    value={content.layanan_title}
                    onChange={(e) => handleChange("layanan_title", e.target.value)}
                    disabled={!isEditing}
                    placeholder="Contoh: Layanan Desa"
                    className="w-full px-4 py-2 border rounded-lg disabled:bg-gray-50"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Subtitle Layanan
                  </label>
                  <input
                    type="text"
                    value={content.layanan_subtitle}
                    onChange={(e) => handleChange("layanan_subtitle", e.target.value)}
                    disabled={!isEditing}
                    placeholder="Contoh: Akses berbagai layanan administrasi Desa Sembon"
                    className="w-full px-4 py-2 border rounded-lg disabled:bg-gray-50"
                  />
                </div>
              </div>
            </div>

            {/* FOOTER */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">🦶 Footer Section</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Tagline Brand (Deskripsi Singkat)
                  </label>
                  <textarea
                    value={content.footer_brand_tagline}
                    onChange={(e) => handleChange("footer_brand_tagline", e.target.value)}
                    disabled={!isEditing}
                    placeholder="Contoh: Media informasi, komunikasi, & pelayanan masyarakat Desa Sembon."
                    rows="2"
                    className="w-full px-4 py-2 border rounded-lg disabled:bg-gray-50"
                  />
                  <p className="text-xs text-gray-500 mt-1">Tampil di kolom brand footer</p>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Alamat Kantor
                  </label>
                  <input
                    type="text"
                    value={content.footer_address}
                    onChange={(e) => handleChange("footer_address", e.target.value)}
                    disabled={!isEditing}
                    placeholder="Contoh: Kantor Desa Sembon, Kec. Sembon, Kab. Tulungagung"
                    className="w-full px-4 py-2 border rounded-lg disabled:bg-gray-50"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Nomor Telepon
                  </label>
                  <input
                    type="text"
                    value={content.footer_phone}
                    onChange={(e) => handleChange("footer_phone", e.target.value)}
                    disabled={!isEditing}
                    placeholder="Contoh: (0355) 123456"
                    className="w-full px-4 py-2 border rounded-lg disabled:bg-gray-50"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    value={content.footer_email}
                    onChange={(e) => handleChange("footer_email", e.target.value)}
                    disabled={!isEditing}
                    placeholder="Contoh: desasembon@gmail.com"
                    className="w-full px-4 py-2 border rounded-lg disabled:bg-gray-50"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Teks Copyright
                  </label>
                  <input
                    type="text"
                    value={content.footer_copyright}
                    onChange={(e) => handleChange("footer_copyright", e.target.value)}
                    disabled={!isEditing}
                    placeholder="Contoh: Pemerintah Desa Sembon. Semua Hak Dilindungi."
                    className="w-full px-4 py-2 border rounded-lg disabled:bg-gray-50"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Kredit Website
                  </label>
                  <input
                    type="text"
                    value={content.footer_credit}
                    onChange={(e) => handleChange("footer_credit", e.target.value)}
                    disabled={!isEditing}
                    placeholder="Contoh: Website Desa Sembon"
                    className="w-full px-4 py-2 border rounded-lg disabled:bg-gray-50"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* ACTION BUTTONS */}
          <div className="mt-8 flex gap-4 justify-end">
            {isEditing && (
              <>
                <button
                  onClick={() => setIsEditing(false)}
                  className="px-6 py-3 border border-gray-300 text-gray-900 rounded-xl font-semibold hover:bg-gray-50 transition flex items-center gap-2"
                >
                  <XMarkIcon className="w-5 h-5" />
                  Batal
                </button>
                <button
                  onClick={handleSave}
                  className="px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition flex items-center gap-2"
                >
                  <CheckIcon className="w-5 h-5" />
                  Simpan
                </button>
              </>
            )}
            {!isEditing && (
              <button
                onClick={() => setIsEditing(true)}
                className="px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition flex items-center gap-2"
              >
                <PencilIcon className="w-5 h-5" />
                Edit Konten
              </button>
            )}
          </div>

          {/* INFO */}
          <div className="mt-8 bg-blue-50 border border-blue-100 rounded-2xl p-6">
            <h3 className="font-bold text-gray-900 mb-3">ℹ️ Informasi</h3>
            <ul className="text-sm text-gray-600 space-y-2">
              <li>✓ Edit semua teks yang tampil di website utama</li>
              <li>✓ Perubahan langsung terlihat di website (real-time)</li>
              <li>✓ Data tersimpan di Firestore</li>
              <li>✓ Semua field opsional - bisa kosong jika tidak ingin menampilkan</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WebsiteContentAdmin;
