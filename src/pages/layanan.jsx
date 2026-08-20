function Layanan() {
  const layanan = [
    {
      icon: "▤",
      title: "Surat Keterangan",
      description:
        "Ajukan berbagai surat keterangan secara online.",
    },
    {
      icon: "▣",
      title: "Surat Pengantar",
      description:
        "Pengajuan surat pengantar administrasi desa.",
    },
    {
      icon: "⌂",
      title: "Data Kependudukan",
      description:
        "Informasi dan layanan administrasi kependudukan.",
    },
    {
      icon: "✓",
      title: "Pengaduan",
      description:
        "Sampaikan aspirasi dan pengaduan masyarakat.",
    },
  ];

  return (
    <div className="page">

      <section className="page-header">

        <div className="container">

          <span>
            PELAYANAN PUBLIK
          </span>

          <h1>
            Layanan Administrasi Online
          </h1>

          <p>
            Nikmati layanan administrasi desa
            dengan mudah dan cepat.
          </p>

        </div>

      </section>

      <section className="section">

        <div className="container">

          <div className="service-layout">

            <div className="service-main">

              <div className="service-intro">

                <span className="service-icon">
                  ✦
                </span>

                <div>
                  <h2>
                    Pilih Layanan
                  </h2>

                  <p>
                    Silakan pilih layanan yang
                    ingin Anda gunakan.
                  </p>
                </div>

              </div>

              <div className="service-grid">

                {layanan.map((item, index) => (
                  <div
                    className="service-card"
                    key={index}
                  >

                    <div className="service-card-icon">
                      {item.icon}
                    </div>

                    <h3>
                      {item.title}
                    </h3>

                    <p>
                      {item.description}
                    </p>

                    <button>
                      Ajukan →
                    </button>

                  </div>
                ))}

              </div>

            </div>

            <aside className="service-sidebar">

              <h3>
                Informasi
              </h3>

              <p>
                Pastikan data yang Anda masukkan
                sudah sesuai dengan dokumen resmi.
              </p>

              <div className="notice">

                <strong>
                  Jam Pelayanan
                </strong>

                <span>
                  Senin - Jumat
                </span>

                <span>
                  08.00 - 15.00 WIB
                </span>

              </div>

            </aside>

          </div>

        </div>

      </section>

    </div>
  );
}

export default Layanan;