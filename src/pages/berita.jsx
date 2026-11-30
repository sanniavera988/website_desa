import { useAppContext } from "../hooks/useAppContext";
import NewsCard from "../components/NewsCard";

function Berita() {
  const { berita } = useAppContext();

  // Filter berita yang dipublikasikan
  const beritaDipublikasikan = berita.filter(b => b.status === "Dipublikasikan");

  // DEBUG: Log untuk troubleshooting
  if (beritaDipublikasikan.length === 0) {
    console.warn("⚠️ TIDAK ADA BERITA DIPUBLIKASIKAN (Halaman /berita)", {
      totalBerita: beritaDipublikasikan.length,
      semua_berita: berita
    });
  }

  return (
    <main className="page">

          {/* ================= BERITA TERBARU ================= */}
          <section className="pt-6 pb-8 bg-white">
            <div className="container mx-auto px-6">

                                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-6">

            {beritaDipublikasikan.map((item) => (
                          <NewsCard
                            key={item.id}
                            id={item.id}
                            image={item.gambar}
                            title={item.judul}
                            date={item.tanggal}
                            description={item.isi || item.kategori}
                            kategori={item.kategori}
                          />
                        ))}

          </div>

        </div>
      </section>

    </main>
  );
}

export default Berita;