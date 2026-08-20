function Kontak() {
  return (
    <div className="page">

      <section className="page-header">

        <div className="container">

          <span>
            HUBUNGI KAMI
          </span>

          <h1>
            Kontak & Aspirasi
          </h1>

          <p>
            Sampaikan pertanyaan, kritik,
            saran maupun aspirasi Anda.
          </p>

        </div>

      </section>

      <section className="section">

        <div className="container">

          <div className="contact-grid">

            <div className="contact-info">

              <div className="contact-card">

                <span className="contact-icon">
                  ⌂
                </span>

                <div>
                  <h3>
                    Alamat
                  </h3>

                  <p>
                    Jl. Raya Sembon,
                    Kecamatan Karangrejo,
                    Kabupaten Tulungagung,
                    Jawa Timur.
                  </p>
                </div>

              </div>

              <div className="contact-card">

                <span className="contact-icon">
                  ☎
                </span>

                <div>
                  <h3>
                    Telepon
                  </h3>

                  <p>
                    (0355) 123456
                  </p>
                </div>

              </div>

              <div className="contact-card">

                <span className="contact-icon">
                  ✉
                </span>

                <div>
                  <h3>
                    Email
                  </h3>

                  <p>
                    info@desasembon.id
                  </p>
                </div>

              </div>

            </div>

            <div className="form-card">

              <span className="small-label">
                ASPIRASI MASYARAKAT
              </span>

              <h2>
                Sampaikan Aspirasi
              </h2>

              <form>

                <div className="form-row">

                  <div className="form-group">

                    <label>
                      Nama Lengkap
                    </label>

                    <input
                      type="text"
                      placeholder="Masukkan nama Anda"
                    />

                  </div>

                  <div className="form-group">

                    <label>
                      Email
                    </label>

                    <input
                      type="email"
                      placeholder="nama@email.com"
                    />

                  </div>

                </div>

                <div className="form-group">

                  <label>
                    Subjek
                  </label>

                  <input
                    type="text"
                    placeholder="Masukkan subjek"
                  />

                </div>

                <div className="form-group">

                  <label>
                    Pesan
                  </label>

                  <textarea
                    rows="5"
                    placeholder="Tuliskan aspirasi Anda..."
                  ></textarea>

                </div>

                <button
                  type="submit"
                  className="btn-primary"
                >
                  Kirim Aspirasi →
                </button>

              </form>

            </div>

          </div>

        </div>

      </section>

    </div>
  );
}

export default Kontak;