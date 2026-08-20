import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-brand">

          <div className="footer-logo">
            DS
          </div>

          <div>
            <h3>
              Desa Sembon
            </h3>

            <p>
              Kecamatan Karangrejo,
              Kabupaten Tulungagung
            </p>
          </div>

        </div>


        <div className="footer-column">

          <h4>
            Navigasi
          </h4>

          <Link to="/">
            Beranda
          </Link>

          <Link to="/profil">
            Profil Desa
          </Link>

          <Link to="/berita">
            Berita
          </Link>

          <Link to="/layanan">
            Layanan
          </Link>

        </div>


        <div className="footer-column">

          <h4>
            Layanan
          </h4>

          <Link to="/layanan">
            Surat Online
          </Link>

          <Link to="/kontak">
            Pengaduan
          </Link>

          <Link to="/profil">
            Informasi Desa
          </Link>

          <Link to="/transparansi">
            Transparansi
          </Link>

        </div>


        <div className="footer-column">

          <h4>
            Kontak
          </h4>

          <p>
            Jl. Raya Sembon
          </p>

          <p>
            Tulungagung, Jawa Timur
          </p>

          <p>
            (0355) 123456
          </p>

          <p>
            info@desasembon.id
          </p>

        </div>

      </div>


      <div className="footer-bottom">

        <p>
          © 2026 Pemerintah Desa Sembon.
          Semua Hak Dilindungi.
        </p>

        <div>
          <span>
            Privacy
          </span>

          <span>
            Terms
          </span>
        </div>

      </div>

    </footer>
  );
}

export default Footer;