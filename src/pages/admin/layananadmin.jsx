import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useFirestoreCollection } from "../../hooks/useFirestoreCollection";

function LayananAdmin() {
  const navigate = useNavigate();
  const { data: pengajuan, loading, error } = useFirestoreCollection("pengajuan");
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("Semua");

  const filtered = pengajuan.filter((item) => {
    const keyword = search.toLowerCase();
    const found = [item.nama, item.layanan, item.nik]
      .some((value) => String(value || "").toLowerCase().includes(keyword));
    return found && (filterStatus === "Semua" || item.status === filterStatus);
  });

  const stats = {
    total: pengajuan.length,
    menunggu: pengajuan.filter((i) => i.status === "Menunggu").length,
    diproses: pengajuan.filter((i) => i.status === "Diproses").length,
    selesai: pengajuan.filter((i) => i.status === "Selesai").length,
    ditolak: pengajuan.filter((i) => i.status === "Ditolak").length,
  };

  return (
    <main className="min-h-screen bg-gray-100 p-6 md:ml-64 md:p-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-blue-600">ADMIN DESA</p>
            <h1 className="text-3xl font-bold text-gray-900">Layanan Desa</h1>
            <p className="mt-2 text-gray-600">Ringkasan pengajuan layanan warga.</p>
          </div>
          <div className="flex gap-2">
            <button onClick={() => navigate("/admin/layanan-manage")} className="rounded-xl bg-gray-100 px-4 py-2.5 font-semibold text-gray-700 hover:bg-gray-200">Kelola Master Layanan</button>
            <button onClick={() => navigate("/admin/pengajuanwargaadmin")} className="rounded-xl bg-blue-600 px-4 py-2.5 font-semibold text-white hover:bg-blue-700">Kelola Pengajuan</button>
          </div>
        </header>

        <section className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <div className="rounded-2xl bg-white p-5 shadow-sm"><p className="text-sm text-gray-500">Total Pengajuan</p><p className="mt-2 text-3xl font-bold text-gray-900">{stats.total}</p></div>
          <div className="rounded-2xl bg-white p-5 shadow-sm"><p className="text-sm text-gray-500">Menunggu</p><p className="mt-2 text-3xl font-bold text-yellow-600">{stats.menunggu}</p></div>
          <div className="rounded-2xl bg-white p-5 shadow-sm"><p className="text-sm text-gray-500">Diproses</p><p className="mt-2 text-3xl font-bold text-blue-600">{stats.diproses}</p></div>
          <div className="rounded-2xl bg-white p-5 shadow-sm"><p className="text-sm text-gray-500">Selesai</p><p className="mt-2 text-3xl font-bold text-green-600">{stats.selesai}</p></div>
          <div className="rounded-2xl bg-white p-5 shadow-sm"><p className="text-sm text-gray-500">Ditolak</p><p className="mt-2 text-3xl font-bold text-red-600">{stats.ditolak}</p></div>
        </section>

        <section className="rounded-2xl bg-white p-6 shadow-sm">
          <div className="mb-6 flex flex-col gap-4 md:flex-row">
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Cari nama, NIK, atau layanan..." className="flex-1 rounded-xl border border-gray-300 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500" />
            <select value={filterStatus} onChange={(event) => setFilterStatus(event.target.value)} className="rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"><option value="Semua">Semua Status</option><option value="Menunggu">Menunggu</option><option value="Diproses">Diproses</option><option value="Selesai">Selesai</option><option value="Ditolak">Ditolak</option></select>
          </div>
          {loading && <p className="py-10 text-center text-gray-500">Memuat pengajuan...</p>}
          {error && <p className="rounded-xl bg-red-50 p-4 text-red-700">{error}</p>}
          {!loading && !error && <div className="overflow-x-auto"><table className="w-full min-w-[700px] text-sm"><thead className="border-b bg-gray-50 text-left text-gray-600"><tr><th className="px-4 py-3">Nama</th><th className="px-4 py-3">NIK</th><th className="px-4 py-3">Layanan</th><th className="px-4 py-3">Tanggal</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">WhatsApp</th></tr></thead><tbody>{filtered.map((item) => <tr key={item.id} className="border-b border-gray-100"><td className="px-4 py-4 font-medium text-gray-900">{item.nama}</td><td className="px-4 py-4 text-gray-600">{item.nik}</td><td className="px-4 py-4 text-gray-600">{item.layanan}</td><td className="px-4 py-4 text-gray-600">{item.tanggal}</td><td className="px-4 py-4"><span className={`rounded-full px-3 py-1 text-xs font-semibold ${item.status === "Selesai" ? "bg-green-100 text-green-700" : item.status === "Diproses" ? "bg-blue-100 text-blue-700" : item.status === "Ditolak" ? "bg-red-100 text-red-700" : "bg-yellow-100 text-yellow-700"}`}>{item.status}</span></td><td className="px-4 py-4 text-gray-600">{item.whatsapp}</td></tr>)}{filtered.length === 0 && <tr><td colSpan="6" className="px-4 py-10 text-center text-gray-500">Tidak ada pengajuan yang sesuai.</td></tr>}</tbody></table></div>}
        </section>
      </div>
    </main>
  );
}

export default LayananAdmin;
