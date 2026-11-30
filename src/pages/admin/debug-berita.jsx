import { useEffect, useState } from "react";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../../firebase";

/**
 * Debug component untuk diagnosa berita
 * Menampilkan semua berita di Firestore dan filtered berita
 * Path: /admin/debug-berita
 */
function DebugBerita() {
  const [allBerita, setAllBerita] = useState([]);
  const [filteredBerita, setFilteredBerita] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        console.log("🔍 Fetching semua berita...");
        
        // 1. Ambil SEMUA berita tanpa filter
        const allSnapshot = await getDocs(collection(db, "berita"));
        const all = allSnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setAllBerita(all);
        console.log("✅ Total berita (tanpa filter):", all.length, all);

        // 2. Ambil berita DIPUBLIKASIKAN saja
        const publishedSnapshot = await getDocs(
          query(collection(db, "berita"), where("status", "==", "Dipublikasikan"))
        );
        const published = publishedSnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setFilteredBerita(published);
        console.log("✅ Berita dipublikasikan:", published.length, published);

        setLoading(false);
      } catch (err) {
        console.error("❌ Error fetching berita:", err);
        setError(err.message);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <div className="p-8">Loading...</div>;
  }

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">🔧 Debug Berita</h1>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
            ❌ Error: {error}
          </div>
        )}

        {/* Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-sm text-gray-600">Total Berita</h3>
            <p className="text-3xl font-bold text-blue-600">{allBerita.length}</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-sm text-gray-600">Dipublikasikan</h3>
            <p className="text-3xl font-bold text-green-600">
              {filteredBerita.length}
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-sm text-gray-600">Draft / Lainnya</h3>
            <p className="text-3xl font-bold text-yellow-600">
              {allBerita.length - filteredBerita.length}
            </p>
          </div>
        </div>

        {/* Semua Berita */}
        <div className="bg-white rounded-lg shadow mb-8">
          <div className="p-6 border-b">
            <h2 className="text-xl font-bold">📋 Semua Berita ({allBerita.length})</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold">ID</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Judul</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Status</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Kategori</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Tanggal</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {allBerita.length > 0 ? (
                  allBerita.map((item) => (
                    <tr key={item.id} className="hover:bg-gray-50">
                      <td className="px-6 py-3 text-sm font-mono text-gray-600">
                        {item.id.substring(0, 8)}...
                      </td>
                      <td className="px-6 py-3 text-sm">{item.judul || "-"}</td>
                      <td className="px-6 py-3 text-sm">
                        <span
                          className={`px-2 py-1 rounded text-xs font-semibold ${
                            item.status === "Dipublikasikan"
                              ? "bg-green-100 text-green-700"
                              : "bg-yellow-100 text-yellow-700"
                          }`}
                        >
                          {item.status || "N/A"}
                        </span>
                      </td>
                      <td className="px-6 py-3 text-sm">{item.kategori || "-"}</td>
                      <td className="px-6 py-3 text-sm">{item.tanggal || "-"}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="px-6 py-3 text-center text-gray-500">
                      Tidak ada berita
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Berita Dipublikasikan */}
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b">
            <h2 className="text-xl font-bold">
              ✅ Berita Dipublikasikan ({filteredBerita.length})
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold">ID</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Judul</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Status</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Kategori</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Tanggal</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {filteredBerita.length > 0 ? (
                  filteredBerita.map((item) => (
                    <tr key={item.id} className="hover:bg-gray-50 bg-green-50">
                      <td className="px-6 py-3 text-sm font-mono text-gray-600">
                        {item.id.substring(0, 8)}...
                      </td>
                      <td className="px-6 py-3 text-sm font-semibold">
                        {item.judul}
                      </td>
                      <td className="px-6 py-3 text-sm">
                        <span className="px-2 py-1 rounded text-xs font-semibold bg-green-100 text-green-700">
                          {item.status}
                        </span>
                      </td>
                      <td className="px-6 py-3 text-sm">{item.kategori}</td>
                      <td className="px-6 py-3 text-sm">{item.tanggal}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="px-6 py-3 text-center text-gray-500">
                      Tidak ada berita dipublikasikan
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {allBerita.length > filteredBerita.length && (
            <div className="p-6 bg-yellow-50 border-t">
              <p className="text-sm text-yellow-700">
                ⚠️ Ada {allBerita.length - filteredBerita.length} berita dengan
                status bukan "Dipublikasikan". Cek berita lain untuk lihat
                statusnya.
              </p>
            </div>
          )}
        </div>

        {/* JSON Output */}
        <div className="mt-8 bg-gray-900 text-gray-100 p-6 rounded-lg overflow-x-auto">
          <h3 className="text-sm font-bold mb-3">📄 Raw Data (JSON)</h3>
          <pre className="text-xs">
            {JSON.stringify(
              {
                total: allBerita.length,
                published: filteredBerita.length,
                draft: allBerita.length - filteredBerita.length,
                allBerita: allBerita,
                filteredBerita: filteredBerita,
              },
              null,
              2
            )}
          </pre>
        </div>
      </div>
    </div>
  );
}

export default DebugBerita;
