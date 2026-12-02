import Icon from "../components/icon";
import SectionTitle from "../components/sectiontitle";
import { useFirestoreCollection } from "../hooks/useFirestoreCollection";
import { useFirestoreDocument } from "../hooks/useFirestoreDocument";

function Profile() {
  const profil = useFirestoreDocument("pengaturan", "profilDesa") || {};
  
  console.log("📄 [Profil Page] Profil yang diterima:", profil);
  
  const { data: perangkat } = useFirestoreCollection("perangkatDesa");
  const stats = [
    ["users", profil.jumlahPenduduk, "Jumlah Penduduk"],
    ["home", profil.jumlahKK, "Kepala Keluarga"],
    ["building", profil.jumlahDusun, "Jumlah Dusun"],
    ["pin", profil.jumlahRT, "Jumlah RT"]
  ];
  
  const wilayah = [
    { label: "Luas Wilayah", value: profil.luasWilayah, icon: "map" },
    { label: "Jumlah Dusun", value: profil.jumlahDusun, icon: "building" },
    { label: "Jumlah RW", value: profil.jumlahRW, icon: "home" },
    { label: "Jumlah RT", value: profil.jumlahRT, icon: "pin" }
  ];

  return (
    <main className="page">
      {/* ABOUT & VISION/MISSION SECTION */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="space-y-24">
            {/* Tentang Desa */}
            <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-3xl p-10 md:p-16 border-2 border-blue-200 shadow-lg hover:shadow-xl transition-shadow mb-8">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Tentang Desa</h2>
              <p className="text-lg text-gray-900 leading-relaxed whitespace-pre-wrap">{profil.sejarah || "Informasi sejarah desa belum tersedia"}</p>
            </div>

            {/* Visi */}
            <div className="bg-gradient-to-r from-blue-100 to-blue-50 rounded-3xl p-10 md:p-16 border-2 border-blue-200 shadow-lg hover:shadow-xl transition-shadow mb-8">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Visi</h2>
              <p className="text-lg text-gray-900 leading-relaxed">{profil.visi || "Visi belum ditetapkan"}</p>
            </div>

            {/* Misi */}
            <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-3xl p-10 md:p-16 border-2 border-blue-200 shadow-lg hover:shadow-xl transition-shadow mb-8">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Misi</h2>
              <p className="text-lg text-gray-900 leading-relaxed whitespace-pre-wrap">{profil.misi || "Misi belum ditetapkan"}</p>
            </div>

            {/* Mewujudkan Visi Misi */}
            {profil.misiWujud && (
              <div className="bg-gradient-to-r from-blue-100 to-blue-50 rounded-3xl p-10 md:p-16 border-2 border-blue-200 shadow-lg hover:shadow-xl transition-shadow mb-0">
                <h2 className="text-4xl font-bold text-gray-900 mb-4">Mewujudkan Visi Misi</h2>
                <p className="text-lg text-gray-900 leading-relaxed whitespace-pre-wrap">{profil.misiWujud}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* DATA STATISTIK & WILAYAH SECTION */}
      <section className="bg-white pt-0 pb-20">
        <div className="container mx-auto px-6">
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-1">Data Desa</h3>
          <p className="text-center text-gray-600 text-base md:text-lg mb-6">Data terkini yang dikelola Pemerintah Desa</p>
          <div className="mt-1 grid grid-cols-2 gap-2 lg:grid-cols-4">
            {stats.map(([icon, value, label]) => (
              <div key={label} className="rounded-2xl bg-white p-6 text-center shadow-sm hover:shadow-md transition-shadow">
                <Icon name={icon} className="mx-auto h-7 w-7 text-blue-600" />
                <p className="mt-4 text-3xl font-bold text-gray-900">{value || "-"}</p>
                <p className="mt-2 text-sm text-gray-600">{label}</p>
              </div>
            ))}
          </div>

          <SectionTitle title="Data Wilayah" subtitle="Informasi statistik wilayah administratif" className="mt-4" />
          <div className="mt-1 grid grid-cols-2 gap-2 lg:grid-cols-4">
            {wilayah.map((item) => (
              <div key={item.label} className="rounded-2xl bg-white p-6 text-center shadow-sm hover:shadow-md transition-shadow">
                <Icon name={item.icon} className="mx-auto h-7 w-7 text-blue-600" />
                <p className="mt-4 text-3xl font-bold text-gray-900">{item.value || "-"}</p>
                <p className="mt-2 text-sm text-gray-600">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PEMERINTAHAN DESA SECTION */}
      {perangkat && perangkat.length > 0 && (
        <section className="bg-gray-50 py-20">
          <div className="container mx-auto px-6">
            <SectionTitle title="Pemerintahan Desa" subtitle="Struktur pemerintahan Desa Sembon" />
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {perangkat.map((item) => (
                <article key={item.id} className="overflow-hidden rounded-2xl bg-white shadow-sm hover:shadow-md transition-shadow">
                  {item.foto ? (
                    <img src={item.foto} alt={item.nama} className="h-52 w-full object-cover" />
                  ) : (
                    <div className="h-52 w-full bg-gray-200 flex items-center justify-center">
                      <Icon name="user" className="h-16 w-16 text-gray-400" />
                    </div>
                  )}
                  <div className="p-5 text-center">
                    <h3 className="font-bold text-gray-900">{item.nama}</h3>
                    <p className="mt-1 text-sm text-gray-600">{item.jabatan}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}

export default Profile;
