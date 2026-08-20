import SectionTitle from "../components/SectionTitle";

function Profil() {
  return (
    <div className="page">

      <section className="page-header">

        <div className="container">

          <span>
            PROFIL DESA
          </span>

          <h1>
            Profil Desa Sembon
          </h1>

          <p>
            Mengenal lebih dekat sejarah,
            pemerintahan dan potensi Desa Sembon.
          </p>

        </div>

      </section>

      <section className="section">

        <div className="container">

          <div className="profile-grid">

            <div className="content-card">

              <span className="small-label">
                TENTANG KAMI
              </span>

              <h2>
                Desa Sembon
              </h2>

              <p>
                Desa Sembon merupakan salah satu desa
                yang terus berkembang dengan mengedepankan
                pelayanan publik dan pemberdayaan
                masyarakat.
              </p>

              <p>
                Pemerintah Desa Sembon berkomitmen
                mewujudkan tata kelola pemerintahan yang
                transparan, akuntabel dan dekat dengan
                masyarakat.
              </p>

            </div>

            <div className="content-card">

              <h3>
                Visi Desa
              </h3>

              <p>
                Terwujudnya Desa Sembon yang maju,
                mandiri, sejahtera dan berdaya saing
                dengan pelayanan publik yang berkualitas.
              </p>

              <h3>
                Misi Desa
              </h3>

              <ul className="check-list">

                <li>
                  Meningkatkan kualitas pelayanan publik.
                </li>

                <li>
                  Mengembangkan potensi ekonomi masyarakat.
                </li>

                <li>
                  Meningkatkan pembangunan infrastruktur.
                </li>

                <li>
                  Mendorong partisipasi masyarakat.
                </li>

              </ul>

            </div>

          </div>

        </div>

      </section>

      <section className="gray-section">

        <div className="container">

          <SectionTitle
            eyebrow="DATA WILAYAH"
            title="Gambaran Desa"
            description="Data umum mengenai wilayah Desa Sembon."
          />

          <div className="data-grid">

            <div className="data-card">
              <strong>1.245</strong>
              <span>Hektare Luas Wilayah</span>
            </div>

            <div className="data-card">
              <strong>8</strong>
              <span>Dusun</span>
            </div>

            <div className="data-card">
              <strong>18</strong>
              <span>RT</span>
            </div>

            <div className="data-card">
              <strong>7</strong>
              <span>RW</span>
            </div>

          </div>

        </div>

      </section>

    </div>
  );
}

export default Profil;