import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addDoc, collection, deleteDoc, doc, serverTimestamp, updateDoc } from "firebase/firestore";
import { db, storage } from "../../firebase";
import { ref, uploadBytes, getDownloadURL, deleteObject } from "firebase/storage";
import { useFirestoreCollection } from "../../hooks/useFirestoreCollection";
import Icon from "../../components/icon";

function PemerintahanDesaAdmin() {
  const navigate = useNavigate();
  const { data: perangkat } = useFirestoreCollection("perangkatDesa");
  const [form, setForm] = useState({ id: "", nama: "", jabatan: "", foto: "" });
  const [editing, setEditing] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [uploading, setUploading] = useState(false);

  const resetForm = () => {
    setForm({ id: "", nama: "", jabatan: "", foto: "" });
    setEditing(false);
    setSelectedFile(null);
    setImagePreview(null);
  };

  // Compress image before upload (max 800px, quality 0.8)
  const compressImage = (file, maxWidth = 800, quality = 0.8) => {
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

  const handlePhoto = async (event) => {
    const file = event.target.files?.[0];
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

    setSelectedFile(file);
    setImagePreview(URL.createObjectURL(file));
    setForm((current) => ({ ...current, foto: URL.createObjectURL(file) }));
  };

  const handleRemovePhoto = () => {
    setSelectedFile(null);
    setImagePreview(null);
    setForm((current) => ({ ...current, foto: "" }));
  };

  const uploadPhoto = async (file, oldPhotoUrl = null) => {
    if (!file) return oldPhotoUrl || "";

    // Hapus foto lama dari Firebase Storage (jika ada dan bukan DataURL)
    if (oldPhotoUrl && oldPhotoUrl.startsWith("https://firebasestorage.googleapis.com")) {
      try {
        const oldRef = ref(storage, oldPhotoUrl);
        await deleteObject(oldRef);
        console.log("✅ Foto lama dihapus dari Storage");
      } catch (err) {
        console.warn("⚠️ Gagal hapus foto lama:", err);
      }
    }

    setUploading(true);
    try {
      // Kompres gambar
      const compressedFile = await compressImage(file);
      console.log("📦 Foto dikompres:", { original: file.size, compressed: compressedFile.size });

      // Upload ke Firebase Storage
      const timestamp = Date.now();
      const fileName = `perangkat/perangkat_${timestamp}_${compressedFile.name}`;
      const storageRef = ref(storage, fileName);
      await uploadBytes(storageRef, compressedFile);
      const downloadURL = await getDownloadURL(storageRef);
      console.log("✅ Foto diupload ke Storage:", downloadURL);
      return downloadURL;
    } catch (err) {
      console.error("❌ Gagal upload foto:", err);
      throw new Error("Gagal mengupload foto: " + err.message, { cause: err });
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!form.nama.trim() || !form.jabatan.trim()) return;

    try {
      let fotoUrl = form.foto;

      // Upload foto baru jika ada file yang dipilih
      if (selectedFile) {
        const oldFoto = editing ? form.foto : null;
        fotoUrl = await uploadPhoto(selectedFile, oldFoto);
      }

      const data = {
        nama: form.nama.trim(),
        jabatan: form.jabatan.trim(),
        foto: fotoUrl,
      };

      if (editing) {
        await updateDoc(doc(db, "perangkatDesa", form.id), { ...data, updatedAt: serverTimestamp() });
        alert("Perangkat desa berhasil diperbarui.");
      } else {
        await addDoc(collection(db, "perangkatDesa"), { ...data, createdAt: serverTimestamp(), updatedAt: serverTimestamp() });
        alert("Perangkat desa berhasil ditambahkan.");
      }
      resetForm();
    } catch (error) {
      console.error("Gagal menyimpan perangkat desa:", error);
      alert("Data gagal disimpan: " + error.message);
    }
  };

  const handleEdit = (item) => {
    setForm(item);
    setEditing(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (window.confirm("Hapus data perangkat desa ini?")) {
      // Cari item untuk hapus foto dari Storage
      const item = perangkat.find((p) => p.id === id);
      if (item?.foto && item.foto.startsWith("https://firebasestorage.googleapis.com")) {
        try {
          const photoRef = ref(storage, item.foto);
          await deleteObject(photoRef);
          console.log("✅ Foto dihapus dari Storage");
        } catch (err) {
          console.warn("⚠️ Gagal hapus foto:", err);
        }
      }
      await deleteDoc(doc(db, "perangkatDesa", id));
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 md:pl-64">
      <aside className="hidden md:flex fixed inset-y-0 left-0 w-64 flex-col border-r border-gray-200 bg-white">
        <button onClick={() => navigate("/admin")} className="flex h-20 items-center gap-3 border-b border-gray-100 px-5 text-left hover:bg-gray-50">
          <img src="/logokab.jpg" alt="Logo Desa Sembon" className="h-11 w-11 rounded-full object-contain" />
          <span><strong className="block text-gray-900">Desa Sembon</strong><small className="text-gray-500">Admin Dashboard</small></span>
        </button>

        <nav className="flex-1 space-y-2 overflow-y-auto p-4">
          <button onClick={() => navigate("/admin")} className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-gray-600 hover:bg-blue-50 hover:text-blue-600">
            <Icon name="chart" className="h-5 w-5" /> Dashboard
          </button>
          <button onClick={() => navigate("/admin/beritaadmin")} className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-gray-600 hover:bg-blue-50 hover:text-blue-600">
            <Icon name="news" className="h-5 w-5" /> Berita
          </button>
          <button onClick={() => navigate("/admin/layananadmin")} className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-gray-600 hover:bg-blue-50 hover:text-blue-600">
            <Icon name="document" className="h-5 w-5" /> Layanan
          </button>
          <button onClick={() => navigate("/admin/pengajuanwargaadmin")} className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-gray-600 hover:bg-blue-50 hover:text-blue-600">
            <Icon name="clipboard" className="h-5 w-5" /> Pengajuan Warga
          </button>
          <button onClick={() => navigate("/admin/transparansiadmin")} className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-gray-600 hover:bg-blue-50 hover:text-blue-600">
            <Icon name="money" className="h-5 w-5" /> Transparansi
          </button>
          <button onClick={() => navigate("/admin/profildesaadmin")} className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-gray-600 hover:bg-blue-50 hover:text-blue-600">
            <Icon name="home" className="h-5 w-5" /> Profil Desa
          </button>
          <button className="flex w-full items-center gap-3 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-sm">
            <Icon name="users" className="h-5 w-5" /> Pemerintahan Desa
          </button>
        </nav>

        <div className="border-t border-gray-100 p-4">
          <button onClick={() => navigate("/login")} className="flex w-full items-center gap-3 px-4 py-3 text-sm font-semibold text-red-600 transition-colors hover:text-red-700">
            <Icon name="logout" className="h-5 w-5" /> Keluar
          </button>
        </div>
      </aside>

      <main className="mx-auto max-w-6xl p-6 md:p-10">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-blue-600">ADMIN DESA</p>
            <h1 className="text-3xl font-bold text-gray-900">Pemerintahan Desa</h1>
            <p className="mt-2 text-gray-600">Kelola nama, jabatan, dan foto perangkat Desa Sembon.</p>
          </div>
          <button onClick={() => navigate("/admin")} className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 font-semibold text-gray-700 hover:bg-gray-50">
            <Icon name="arrowLeft" className="h-5 w-5" /> Kembali
          </button>
        </div>

        <section className="mb-8 rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-xl font-bold text-gray-900">{editing ? "Edit Perangkat Desa" : "Tambah Perangkat Desa"}</h2>
          <form onSubmit={handleSubmit} className="grid gap-5 md:grid-cols-2">
            <label className="block text-sm font-semibold text-gray-700">Nama
              <input required value={form.nama} onChange={(e) => setForm({ ...form, nama: e.target.value })} className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500" placeholder="Contoh: Budi Santoso" />
            </label>
            <label className="block text-sm font-semibold text-gray-700">Jabatan
              <input required value={form.jabatan} onChange={(e) => setForm({ ...form, jabatan: e.target.value })} className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500" placeholder="Contoh: Kepala Urusan Tata Usaha" />
            </label>
            <label className="block text-sm font-semibold text-gray-700 md:col-span-2">Foto
              {/* Preview - show existing image or new file preview */}
              {(imagePreview || (editing && form.foto)) && (
                <div className="relative mt-2 group">
                  <img
                    src={imagePreview || form.foto}
                    alt="Preview"
                    className="h-40 w-auto max-w-full rounded-xl object-cover border border-gray-200"
                  />
                  {/* Hapus foto overlay */}
                  <button
                    type="button"
                    onClick={handleRemovePhoto}
                    className="absolute top-2 right-2 w-8 h-8 rounded-full bg-red-600 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg hover:bg-red-700"
                    aria-label="Hapus foto"
                  >
                    <Icon name="trash" className="h-4 w-4" />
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
                onChange={handlePhoto}
                className="mt-2 block w-full text-sm text-gray-600 file:mr-4 file:rounded-lg file:border-0 file:bg-blue-50 file:px-4 file:py-2 file:font-semibold file:text-blue-700"
                disabled={uploading}
              />
            </label>
            <div className="flex gap-3 md:col-span-2">
              <button type="submit" className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"><Icon name="check" className="h-5 w-5" /> {editing ? "Simpan Perubahan" : "Tambah Perangkat"}</button>
              {editing && <button type="button" onClick={resetForm} className="rounded-xl border border-gray-300 px-5 py-3 font-semibold text-gray-700 hover:bg-gray-50">Batal</button>}
            </div>
          </form>
        </section>

        <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {perangkat.map((item) => (
            <article key={item.id} className="overflow-hidden rounded-2xl bg-white shadow-sm">
              <div className="flex h-52 items-center justify-center bg-blue-50">
                {item.foto ? <img src={item.foto} alt={item.nama} className="h-full w-full object-cover" /> : <Icon name="user" className="h-20 w-20 text-blue-300" />}
              </div>
              <div className="p-5">
                <h2 className="text-lg font-bold text-gray-900">{item.nama}</h2>
                <p className="mt-1 text-sm text-gray-600">{item.jabatan}</p>
                <div className="mt-5 flex flex-col gap-3">
                  <button onClick={() => handleEdit(item)} className="inline-flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-2 text-sm font-semibold text-blue-700 hover:bg-blue-100"><Icon name="edit" className="h-4 w-4" /> Edit</button>
                  <button onClick={() => handleDelete(item.id)} className="inline-flex items-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-red-700 hover:bg-red-100"><Icon name="trash" className="h-4 w-4" /> Hapus</button>
                </div>
              </div>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}

export default PemerintahanDesaAdmin;
