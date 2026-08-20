function Transparansi() {
  return (
    <div className="page">

      <section className="page-header">

        <div className="container">

          <span>
            KETERBUKAAN INFORMASI
          </span>

          <h1>
            Transparansi Desa
          </h1>

          <p>
            Informasi pengelolaan keuangan
            dan pembangunan Desa Sembon.
          </p>

        </div>

      </section>

      <section className="section">

        <div className="container">

          <div className="finance-summary">

            <div className="finance-card">
              <span>
                TOTAL ANGGARAN
              </span>

              <strong>
                Rp 2.450.000.000
              </strong>

              <small>
                Tahun Anggaran 2026
              </small>
            </div>

            <div className="finance-card">
              <span>
                REALISASI
              </span>

              <strong>
                Rp 1.625.000.000
              </strong>

              <small>
                66,3% dari anggaran
              </small>
            </div>

            <div className="finance-card blue">
              <span>
                SISA ANGGARAN
              </span>

              <strong>
                Rp 825.000.000
              </strong>

              <small>
                33,7% dari anggaran
              </small>
            </div>

          </div>

          <div className="table-card">

            <div className="table-header">

              <div>
                <span className="small-label">
                  DOKUMEN
                </span>

                <h2>
                  Dokumen Transparansi
                </h2>
              </div>

              <button className="btn-primary">
                Unduh Semua
              </button>

            </div>

            <div className="document-list">

              <div className="document-row">

                <div>
                  <strong>
                    APBDes Tahun 2026
                  </strong>

                  <span>
                    Dokumen Anggaran Pendapatan dan Belanja Desa
                  </span>
                </div>

                <button>
                  PDF ↓
                </button>

              </div>

              <div className="document-row">

                <div>
                  <strong>
                    Laporan Realisasi Anggaran
                  </strong>

                  <span>
                    Laporan realisasi penggunaan anggaran
                  </span>
                </div>

                <button>
                  PDF ↓
                </button>

              </div>

              <div className="document-row">

                <div>
                  <strong>
                    Rencana Kerja Pemerintah Desa
                  </strong>

                  <span>
                    Dokumen perencanaan pembangunan desa
                  </span>
                </div>

                <button>
                  PDF ↓
                </button>

              </div>

            </div>

          </div>

        </div>

      </section>

    </div>
  );
}

export default Transparansi;