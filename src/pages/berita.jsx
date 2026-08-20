import NewsCard from "../components/NewsCard";

function Berita() {
  const berita = [
    {
      image:
        "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=800&q=80",
      category: "PEMERINTAHAN",
      title:
        "Musyawarah Desa Sembon Tahun 2026",
      date: "12 Agustus 2026",
      description:
        "Musyawarah desa membahas program pembangunan dan pemberdayaan masyarakat.",
    },
    {
      image:
        "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&w=800&q=80",
      category: "KEGIATAN",
      title:
        "Gotong Royong Bersama Warga",
      date: "08 Agustus 2026",
      description:
        "Kegiatan gotong royong dilaksanakan bersama masyarakat Desa Sembon.",
    },
    {
      image:
        "https://images.unsplash.com/photo-1509099836639-18ba02c7fc1a?auto=format&fit=crop&w=800&q=80",
      category: "MASYARAKAT",
      title:
        "Program Pemberdayaan Masyarakat",
      date: "02 Agustus 2026",
      description:
        "Pemerintah desa mengembangkan berbagai program pemberdayaan masyarakat.",
    },
    {
      image:
        "https://images.unsplash.com/photo-1504159506876-f8338247a14a?auto=format&fit=crop&w=800&q=80",
      category: "PEMBANGUNAN",
      title:
        "Pembangunan Infrastruktur Desa",
      date: "29 Juli 2026",
      description:
        "Pembangunan infrastruktur terus dilakukan untuk mendukung aktivitas masyarakat.",
    },
    {
      image:
        "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=800&q=80",
      category: "LINGKUNGAN",
      title:
        "Gerakan Desa Bersih",
      date: "25 Juli 2026",
      description:
        "Warga bersama pemerintah desa menjaga kebersihan lingkungan.",
    },
    {
      image:
        "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=800&q=80",
      category: "SOSIAL",
      title:
        "Kegiatan Sosial Desa",
      date: "20 Juli 2026",
      description:
        "Kegiatan sosial dilaksanakan sebagai bentuk kepedulian antarwarga.",
    },
  ];

  return (
    <div className="page">

      <section className="page-header">

        <div className="container">

          <span>
            INFORMASI DESA
          </span>

          <h1>
            Berita & Pengumuman
          </h1>

          <p>
            Informasi terbaru seputar kegiatan Desa Sembon.
          </p>

        </div>

      </section>

      <section className="section">

        <div className="container">

          <div className="filter-bar">

            <button className="filter-active">
              Semua
            </button>

            <button>
              Pemerintahan
            </button>

            <button>
              Kegiatan
            </button>

            <button>
              Pembangunan
            </button>

          </div>

          <div className="news-grid">

            {berita.map((item, index) => (
              <NewsCard
                key={index}
                {...item}
              />
            ))}

          </div>

        </div>

      </section>

    </div>
  );
}

export default Berita;