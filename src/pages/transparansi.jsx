import { useNavigate } from "react-router-dom";
import { useFirestoreCollection } from "../hooks/useFirestoreCollection";
import Icon from "../components/icon";

function Transparansi() {
  const navigate = useNavigate();
  const { data: transparansi, loading } = useFirestoreCollection("transparansi", "createdAt");

  // Filter yang dipublikasikan
  const dataPublished = transparansi.filter((item) => item.status === "Dipublikasikan");

  return (
    <main className="page">
      <section className="bg-gray-50 pt-6 pb-8">
        <div className="container mx-auto px-6">
          {loading ? (
            <div className="text-center py-10">
              <div className="animate-spin rounded-full h-10 w-10 border-4 border-blue-600 border-t-transparent mx-auto mb-4"></div>
              <p className="text-gray-600">Memuat data transparansi...</p>
            </div>
          ) : dataPublished.length === 0 ? (
            <p className="mt-10 text-center text-gray-500">Belum ada data transparansi yang dipublikasikan.</p>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {dataPublished.map((item) => (
                <article key={item.id} className="rounded-2xl bg-white p-7 border border-gray-200 shadow-sm hover:shadow-lg transition-shadow duration-300">
                  <div className="mb-5 flex items-start justify-between gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100">
                      <Icon name={item.kategori === "Pembangunan" ? "building" : "money"} className="h-6 w-6 text-blue-600" />
                    </div>
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">{item.kategori || "Transparansi"}</span>
                  </div>
                  <h2 className="text-xl font-bold text-gray-900">{item.judul}</h2>
                  <p className="mt-3 text-2xl font-bold text-blue-600">{item.jumlah}</p>
                  {item.tahun && <p className="mt-2 text-sm text-gray-500">Tahun {item.tahun}{item.tanggal ? ` · ${item.tanggal}` : ""}</p>}
                  {item.keterangan && <p className="mt-4 whitespace-pre-wrap text-sm leading-6 text-gray-600">{item.keterangan}</p>}
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
      <section className="bg-white py-16">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-gray-900">Memiliki Pertanyaan Mengenai Anggaran Desa?</h2>
          <button onClick={() => navigate("/kontak")} className="mt-6 rounded-lg bg-blue-600 px-7 py-3 font-semibold text-white transition hover:bg-blue-700">Hubungi Pemerintah Desa</button>
        </div>
      </section>
    </main>
  );
}

export default Transparansi;