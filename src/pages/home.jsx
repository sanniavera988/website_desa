import { useNavigate } from "react-router-dom";

import Hero from "../components/Hero";
import StatCard from "../components/StatCard";
import NewsCard from "../components/NewsCard";
import SectionTitle from "../components/SectionTitle";

function Home() {
  const navigate = useNavigate();

  const berita = [
    {
      image:
        "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=800&q=80",
      category: "PEMERINTAHAN",
      title:
        "Pemerintah Desa Sembon Gelar Musyawarah Desa",
      date: "12 Agustus 2026",
      description:
        "Kegiatan musyawarah desa dilaksanakan untuk membahas berbagai program pembangunan.",
    },

    {
      image:
        "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&w=800&q=80",
      category: "KEGIATAN",
      title:
        "Gotong Royong Warga Desa Sembon",
      date: "08 Agustus 2026",
      description:
        "Masyarakat Desa Sembon bersama pemerintah desa melaksanakan kegiatan gotong royong.",
    },

    {
      image:
        "https://images.unsplash.com/photo-1509099836639-18ba02c7fc1a?auto=format&fit=crop&w=800&q=80",
      category: "MASYARAKAT",
      title:
        "Kegiatan Pemberdayaan Masyarakat Desa",
      date: "02 Agustus 2026",
      description:
        "Program pemberdayaan masyarakat terus dikembangkan untuk meningkatkan kesejahteraan warga.",
    },
  ];

  return (
    <>
      {/* HERO */}

      <Hero navigate={navigate} />


      {/* STATISTIK */}

      <section className="stats-section">

        <div className="container stats-grid">

          <StatCard
            icon="♟"
            number="4.126"
            label="Jumlah Penduduk"
          />

          <StatCard
            icon="⌂"
            number="1.284"
            label="Kepala Keluarga"
          />

          <StatCard
            icon="▣"
            number="1.245 Ha"
            label="Luas Wilayah"
          />

          <StatCard
            icon="◉"
            number="8"
            label="Dusun"
          />

        </div>

      </section>


      {/* BERITA */}

      <section className="section">

        <div className="container">

          <SectionTitle
            eyebrow="INFORMASI TERBARU"
            title="Berita & Kegiatan Desa"
            description="Informasi terbaru seputar kegiatan dan perkembangan Desa Sembon."
          />


          <div className="news-grid">

            {berita.map((item, index) => (
              <NewsCard
                key={index}
                {...item}
              />
            ))}

          </div>


          <div className="center-button">

            <button
              className="outline-button"
              onClick={() => navigate("/berita")}
            >
              Lihat Semua Berita →
            </button>

          </div>

        </div>

      </section>


      {/* TENTANG DESA */}

      <section className="information-section">

        <div className="container information-grid">

          <div>

            <span className="small-label">
              TENTANG DESA
            </span>


            <h2>
              Membangun Desa
              <br />
              Bersama Masyarakat
            </h2>


            <p>
              Desa Sembon berkomitmen memberikan
              pelayanan terbaik kepada masyarakat
              melalui pemerintahan yang transparan,
              inovatif dan berorientasi pada kebutuhan
              warga.
            </p>


            <button
              className="btn-primary"
              onClick={() => navigate("/profil")}
            >
              Selengkapnya →
            </button>

          </div>


          {/* MAP */}

          <div className="map-placeholder">

            <div className="map-grid"></div>

            <div className="map-pin">
              ●
            </div>

            <span>
              Desa Sembon
            </span>

          </div>

        </div>

      </section>

    </>
  );
}

export default Home;