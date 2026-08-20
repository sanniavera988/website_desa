import { useNavigate } from "react-router-dom";

function Hero() {

  const navigate = useNavigate();

  return (
    <section className="hero">

      <div className="hero-overlay"></div>

      <div className="hero-content">

        <span className="hero-badge">
          SELAMAT DATANG DI DESA SEMBON
        </span>

        <h1>
          Desa Sembon
          <br />
          <span>
            Maju, Mandiri & Sejahtera
          </span>
        </h1>

        <p>
          Website resmi Pemerintah Desa Sembon.
          Dapatkan informasi desa, layanan administrasi,
          berita terbaru, dan transparansi pembangunan
          dalam satu tempat.
        </p>

        <div className="hero-buttons">

          <button
            className="btn-primary"
            onClick={() => navigate("/profil")}
          >
            Kenali Desa Kami →
          </button>

          <button
            className="btn-secondary"
            onClick={() => navigate("/layanan")}
          >
            Layanan Online
          </button>

        </div>

      </div>

    </section>
  );
}

export default Hero;