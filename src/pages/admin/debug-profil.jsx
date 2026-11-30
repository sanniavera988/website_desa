import { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../../firebase";

function DebugProfil() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const checkData = async () => {
      try {
        const snapshot = await getDoc(doc(db, "pengaturan", "profilDesa"));
        if (snapshot.exists()) {
          setData(snapshot.data());
          console.log("✅ Data ditemukan di Firestore:", snapshot.data());
        } else {
          setData(null);
          console.log("❌ Dokumen tidak ada di Firestore");
        }
      } catch (err) {
        setError(err.message);
        console.error("❌ Error membaca Firestore:", err);
      } finally {
        setLoading(false);
      }
    };

    checkData();
  }, []);

  if (loading) return <div className="p-6">Memuat...</div>;

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto">
        
        <div className="bg-white rounded-lg p-6 mb-6">
          <h1 className="text-2xl font-bold mb-4">🔍 Debug Profil Desa</h1>
          
          {error && (
            <div className="bg-red-50 border border-red-200 rounded p-4 mb-4">
              <p className="text-red-700 font-semibold">Error:</p>
              <p className="text-red-600">{error}</p>
            </div>
          )}

          {data === null ? (
            <div className="bg-yellow-50 border border-yellow-200 rounded p-4">
              <p className="text-yellow-800 font-semibold">⚠️ Dokumen pengaturan/profilDesa TIDAK ADA di Firestore</p>
              <p className="text-yellow-700 mt-2">Silakan buat dokumen tersebut atau admin harus save profil minimal sekali</p>
            </div>
          ) : (
            <div className="bg-green-50 border border-green-200 rounded p-4 mb-4">
              <p className="text-green-800 font-semibold">✅ Dokumen DITEMUKAN di Firestore</p>
            </div>
          )}

          {data && (
            <div className="mt-6">
              <h2 className="text-xl font-bold mb-4">📋 Field-field yang tersimpan:</h2>
              <div className="bg-gray-50 p-4 rounded border border-gray-200 max-h-96 overflow-y-auto">
                <pre className="text-sm font-mono whitespace-pre-wrap">
                  {JSON.stringify(data, null, 2)}
                </pre>
              </div>
            </div>
          )}
        </div>

        {/* Field yang diharapkan di Profil */}
        <div className="bg-white rounded-lg p-6 mb-6">
          <h2 className="text-xl font-bold mb-4">📝 Field yang DIHARAPKAN:</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              "namaDesa", "kecamatan", "kabupaten", "provinsi", "alamat",
              "telepon", "email", "visi", "misi", "sejarah", "jumlahPenduduk", "jumlahKK"
            ].map((field) => (
              <div key={field} className="p-3 bg-gray-50 rounded border border-gray-200">
                <p className="text-sm font-mono">
                  {field}
                  {data && field in data ? (
                    <span className="ml-2 text-green-600">✅</span>
                  ) : (
                    <span className="ml-2 text-red-600">❌</span>
                  )}
                </p>
                {data && data[field] && (
                  <p className="text-xs text-gray-600 mt-1 truncate">
                    {String(data[field]).substring(0, 50)}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Copy Firestore Path */}
        <div className="bg-blue-50 border border-blue-200 rounded p-4">
          <p className="text-blue-900 font-semibold">📌 Path yang dicek:</p>
          <p className="text-blue-800 font-mono">pengaturan / profilDesa</p>
          <p className="text-sm text-blue-700 mt-2">
            Buka: <a 
              href="https://console.firebase.google.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="underline font-bold"
            >
              Firebase Console → Firestore → pengaturan → profilDesa
            </a>
          </p>
        </div>

      </div>
    </div>
  );
}

export default DebugProfil;
