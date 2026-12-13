import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useFirestoreCollection } from "../../hooks/useFirestoreCollection";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";
import Icon from "../../components/icon";

function PesanWargaKades() {
  const navigate = useNavigate();
  const { data: pesan, loading, error } = useFirestoreCollection("pesan");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);

  const filteredPesan = pesan.filter((item) => {
    const keyword = search.toLowerCase();
    return [item.nama, item.email, item.subjek, item.pesan]
      .some((value) => String(value || "").toLowerCase().includes(keyword));
  });

  return (
    <main className="min-h-screen bg-gray-50 px-5 py-8 md:px-8">
      <div className="mx-auto max-w-6xl">
        <header className="mb-8 flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-blue-600">DASHBOARD KEPALA DESA</p>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Pesan Warga</h1>
            <p className="mt-2 text-gray-600">Lihat pesan yang dikirim warga melalui formulir kontak.</p>
          </div>
          <button onClick={() => navigate("/kades")} className="inline-flex items-center gap-1.5 rounded-lg border border-blue-600 text-blue-600 font-medium px-3 py-1.5 text-sm hover:bg-blue-50 hover:border-blue-700 hover:text-blue-700 transition shrink-0">
            <ArrowLeftIcon className="w-4 h-4 flex-shrink-0" />
            Kembali ke Dashboard Kades
          </button>
        </header>

        <section className="rounded-2xl bg-white p-6 shadow-sm">
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"><p className="font-semibold text-gray-800">{pesan.length} pesan diterima</p><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Cari pesan..." className="w-full rounded-xl border border-gray-300 px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500 sm:max-w-sm" /></div>
          {loading && <p className="py-10 text-center text-gray-500">Memuat pesan...</p>}
          {error && <p className="rounded-xl bg-red-50 p-4 text-red-700">{error}</p>}
          {!loading && !error && filteredPesan.length === 0 && <p className="py-10 text-center text-gray-500">Belum ada pesan.</p>}
          <div className="space-y-3">{filteredPesan.map((item) => <button key={item.id} onClick={() => setSelected(item)} className="flex w-full flex-col gap-2 rounded-xl border border-gray-200 p-4 text-left hover:border-blue-300 hover:bg-blue-50 sm:flex-row sm:items-center sm:justify-between"><div className="min-w-0"><p className="font-bold text-gray-900">{item.subjek}</p><p className="mt-1 truncate text-sm text-gray-600">{item.nama} · {item.email}</p></div><span className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${item.status === "Dibaca" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>{item.status || "Baru"}</span></button>)}</div>
        </section>

        {selected && <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"><section className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl"><div className="flex items-start justify-between gap-4"><div><p className="text-sm text-blue-600">Dari {selected.nama}</p><h2 className="text-xl font-bold text-gray-900">{selected.subjek}</h2></div><button onClick={() => setSelected(null)} aria-label="Tutup"><Icon name="close" className="h-6 w-6" /></button></div><p className="mt-2 text-sm text-gray-600">{selected.email}</p><p className="mt-6 whitespace-pre-wrap leading-7 text-gray-800">{selected.pesan}</p><p className="mt-8 rounded-xl bg-gray-50 p-3 text-sm text-gray-500">Halaman ini hanya untuk melihat pesan. Kepala desa tidak dapat membalas, mengubah, atau menghapus pesan.</p></section></div>}
      </div>
    </main>
  );
}

export default PesanWargaKades;
