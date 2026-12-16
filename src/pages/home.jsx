import { useNavigate } from "react-router-dom";
import { useAppContext } from "../hooks/useAppContext";

import Hero from "../components/hero";
import NewsCard from "../components/NewsCard";
import SectionTitle from "../components/sectiontitle";
import Icon from "../components/icon";

function Home() {
  const navigate = useNavigate();
  const { websiteContent, profil, berita } = useAppContext();
  
  // Filter berita yang dipublikasikan
  const beritaDipublikasikan = berita.filter(b => b.status === "Dipublikasikan");
  const beritaTerbaru = beritaDipublikasikan.slice(0, 3);

  return (
    <main className="page">

      {/* ================= HERO ================= */}
      <Hero />

      {/* ================= STATISTIK ================= */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">

          {/* JUDUL */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">
              {websiteContent.stats_title || "Desa Sembon dalam Angka"}
            </h2>
            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
              {websiteContent.stats_subtitle || "Informasi singkat mengenai kondisi dan jumlah penduduk Desa Sembon."}
            </p>
          </div>

          {/* KARTU STATISTIK */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {/* Penduduk */}
                        <div className="bg-white border border-gray-200 rounded-2xl p-7 text-center shadow-sm hover:shadow-lg transition-shadow duration-300">
              <div className="w-14 h-14 mx-auto mb-5 rounded-full bg-blue-100 flex items-center justify-center">
                <Icon name="users" className="h-7 w-7 text-blue-600" />
              </div>
              <h3 className="text-4xl font-bold text-blue-600">
                {profil.jumlahPenduduk || "5.240"}
              </h3>
              <p className="text-gray-600 font-medium mt-3">Jumlah Penduduk</p>
            </div>

            {/* Kepala Keluarga */}
                        <div className="bg-white border border-gray-200 rounded-2xl p-7 text-center shadow-sm hover:shadow-lg transition-shadow duration-300">
              <div className="w-14 h-14 mx-auto mb-5 rounded-full bg-blue-100 flex items-center justify-center">
                <Icon name="home" className="h-7 w-7 text-blue-600" />
              </div>
              <h3 className="text-4xl font-bold text-blue-600">
                {profil.jumlahKK || "1.680"}
              </h3>
              <p className="text-gray-600 font-medium mt-3">Jumlah Kepala Keluarga</p>
            </div>

            {/* Dusun */}
                        <div className="bg-white border border-gray-200 rounded-2xl p-7 text-center shadow-sm hover:shadow-lg transition-shadow duration-300">
              <div className="w-14 h-14 mx-auto mb-5 rounded-full bg-blue-100 flex items-center justify-center">
                <Icon name="building" className="h-7 w-7 text-blue-600" />
              </div>
              <h3 className="text-4xl font-bold text-blue-600">
                {profil.jumlahDusun || "4"}
              </h3>
              <p className="text-gray-600 font-medium mt-3">Dusun</p>
            </div>

            {/* RT */}
                        <div className="bg-white border border-gray-200 rounded-2xl p-7 text-center shadow-sm hover:shadow-lg transition-shadow duration-300">
              <div className="w-14 h-14 mx-auto mb-5 rounded-full bg-blue-100 flex items-center justify-center">
                <Icon name="pin" className="h-7 w-7 text-blue-600" />
              </div>
              <h3 className="text-4xl font-bold text-blue-600">
                {profil.jumlahRT || "24"}
              </h3>
              <p className="text-gray-600 font-medium mt-3">RT</p>
            </div>

          </div>

        </div>
      </section>

      {/* ================= TENTANG DESA ================= */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-blue-600 font-semibold text-sm tracking-wider">
                TENTANG DESA SEMBON
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3 mb-5">
                {websiteContent.tentang_desa_title || "Mengenal Lebih Dekat Desa Sembon"}
              </h2>
              <p className="text-gray-600 leading-relaxed mb-5">
                {websiteContent.tentang_desa_description || "Desa Sembon merupakan desa yang terus berkembang dengan semangat kebersamaan masyarakat dan pelayanan pemerintahan yang transparan."}
              </p>
              <p className="text-gray-600 leading-relaxed mb-7">
                Melalui website ini, masyarakat dapat memperoleh berbagai
                informasi mengenai profil desa, berita, pelayanan,
                transparansi, serta informasi penting lainnya.
              </p>
              <button
                onClick={() => navigate("/profil")}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition"
              >
                Lihat Profil Desa
              </button>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-lg">
              <img
                src={websiteContent.tentang_desa_image || "/public/kantordesa.jpg"}
                alt="Desa Sembon"
                className="w-full h-[350px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ================= BERITA ================= */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <SectionTitle
            title="Berita Terbaru"
            subtitle="Informasi dan kegiatan terbaru Desa Sembon"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 mt-10">
            {beritaTerbaru.map((item) => (
              <NewsCard
                key={item.id}
                image={item.gambar}
                title={item.judul}
                date={item.tanggal}
                description={item.isi || item.kategori}
              />
            ))}
          </div>

          <div className="flex justify-center mt-12">
            <button
              onClick={() => navigate("/berita")}
              className="px-8 py-4 bg-blue-600 text-white rounded-xl font-semibold text-base hover:bg-blue-700 hover:shadow-lg transition duration-300"
            >
              <span>Lihat Semua Berita</span>
              <Icon name="arrowRight" className="ml-2 inline h-5 w-5" />
            </button>
          </div>
        </div>
      </section>

      {/* ================= LAYANAN ================= */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <SectionTitle
            title={websiteContent.layanan_title || "Layanan Desa"}
            subtitle={websiteContent.layanan_subtitle || "Akses berbagai layanan administrasi Desa Sembon"}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
            <div className="bg-white p-7 rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-300">
              <Icon name="document" className="mb-4 h-8 w-8 text-blue-600" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Surat Keterangan
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-5">
                Informasi dan pengajuan berbagai surat keterangan yang
                diperlukan masyarakat.
              </p>
              <button
                onClick={() => navigate("/layanan")}
                className="text-blue-600 font-semibold"
              >
                <span>Selengkapnya</span>
                <Icon name="arrowRight" className="ml-1 inline h-4 w-4" />
              </button>
            </div>

            <div className="bg-white p-7 rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-300">
              <Icon name="home" className="mb-4 h-8 w-8 text-blue-600" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Administrasi Desa
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-5">
                Informasi mengenai berbagai kebutuhan administrasi masyarakat
                Desa Sembon.
              </p>
              <button
                onClick={() => navigate("/layanan")}
                className="text-blue-600 font-semibold"
              >
                <span>Selengkapnya</span>
                <Icon name="arrowRight" className="ml-1 inline h-4 w-4" />
              </button>
            </div>

            <div className="bg-white p-7 rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-300">
              <Icon name="money" className="mb-4 h-8 w-8 text-blue-600" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Transparansi
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-5">
                Informasi transparansi anggaran dan pembangunan Desa Sembon.
              </p>
              <button
                onClick={() => navigate("/transparansi")}
                className="text-blue-600 font-semibold"
              >
                <span>Lihat Informasi</span>
                <Icon name="arrowRight" className="ml-1 inline h-4 w-4" />
              </button>
            </div>

            <div className="bg-white p-7 rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-300">
              <Icon name="phone" className="mb-4 h-8 w-8 text-blue-600" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Hubungi Desa
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-5">
                Hubungi Pemerintah Desa Sembon untuk mendapatkan informasi
                lebih lanjut.
              </p>
              <button
                onClick={() => navigate("/kontak")}
                className="text-blue-600 font-semibold"
              >
                <span>Hubungi Kami</span>
                <Icon name="arrowRight" className="ml-1 inline h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="py-20">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
            Ada yang Ingin Ditanyakan?
          </h2>
          <p className="text-black-100 max-w-2xl mx-auto mb-8">
            Jangan ragu untuk menghubungi Pemerintah Desa Sembon jika
            membutuhkan informasi mengenai pelayanan dan kegiatan desa.
          </p>
          <button
                      onClick={() => navigate("/kontak")}
                      className="px-7 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition"
                    >
                      Hubungi Pemerintah Desa
          </button>
        </div>
      </section>

    </main>
  );
}

export default Home;
