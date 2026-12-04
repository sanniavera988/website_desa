import { Link } from "react-router-dom";
import Icon from "./icon";
import { useAppContext } from "../hooks/useAppContext";

function Footer() {
  const { websiteContent } = useAppContext();
  const tahun = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-b from-gray-900 to-gray-950 text-white border-t border-blue-500/20">
      <div className="max-w-7xl mx-auto px-6 py-16">

        {/* Main Grid - 4 columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Column 1: Brand & About */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/logokab.jpg"
                alt="Logo Desa Sembon"
                className="w-12 h-12 rounded-lg object-contain"
              />
              <div>
                <h3 className="font-bold text-lg text-white">Desa Sembon</h3>
                <p className="text-gray-400 text-sm">Pemerintah Desa</p>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed mb-5">
              {websiteContent.footer_brand_tagline || "Media informasi, komunikasi, & pelayanan masyarakat Desa Sembon."}
            </p>
            {/* Social Media */}
            <div className="flex items-center gap-3">
              <a href="#" className="w-9 h-9 rounded-full bg-blue-600/20 hover:bg-blue-600 flex items-center justify-center transition text-blue-400 hover:text-white">
                <Icon name="phone" className="h-4 w-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-blue-600/20 hover:bg-blue-600 flex items-center justify-center transition text-blue-400 hover:text-white">
                <Icon name="envelope" className="h-4 w-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-blue-600/20 hover:bg-blue-600 flex items-center justify-center transition text-blue-400 hover:text-white">
                <Icon name="globe" className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Navigasi */}
          <div>
            <h4 className="font-bold text-sm text-white mb-5 uppercase tracking-wider">Navigasi</h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="/" className="text-gray-300 hover:text-blue-400 transition duration-300">Beranda</Link></li>
              <li><Link to="/profil" className="text-gray-300 hover:text-blue-400 transition duration-300">Profil Desa</Link></li>
              <li><Link to="/berita" className="text-gray-300 hover:text-blue-400 transition duration-300">Berita & Informasi</Link></li>
              <li><Link to="/layanan" className="text-gray-300 hover:text-blue-400 transition duration-300">Layanan Publik</Link></li>
              <li><Link to="/transparansi" className="text-gray-300 hover:text-blue-400 transition duration-300">Transparansi</Link></li>
            </ul>
          </div>

          {/* Column 3: Layanan */}
          <div>
            <h4 className="font-bold text-sm text-white mb-5 uppercase tracking-wider">Layanan Utama</h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="/layanan" className="text-gray-300 hover:text-blue-400 transition duration-300">Surat Keterangan</Link></li>
              <li><Link to="/layanan" className="text-gray-300 hover:text-blue-400 transition duration-300">Administrasi Penduduk</Link></li>
              <li><Link to="/layanan" className="text-gray-300 hover:text-blue-400 transition duration-300">Administrasi Tanah</Link></li>
              <li><Link to="/layanan" className="text-gray-300 hover:text-blue-400 transition duration-300">Layanan Usaha</Link></li>
              <li><Link to="/kontak" className="text-gray-300 hover:text-blue-400 transition duration-300">Hubungi Kami</Link></li>
            </ul>
          </div>

          {/* Column 4: Kontak */}
          <div>
            <h4 className="font-bold text-sm text-white mb-5 uppercase tracking-wider">Hubungi Kami</h4>
            <div className="space-y-4 text-sm">
              <div className="flex gap-3">
                <Icon name="pin" className="h-5 w-5 text-blue-400 shrink-0 mt-0.5" />
                <p className="text-gray-300">{websiteContent.footer_address || "Kantor Desa Sembon, Kec. Sembon, Kab. Tulungagung"}</p>
              </div>
              <div className="flex gap-3">
                <Icon name="phone" className="h-5 w-5 text-blue-400 shrink-0 mt-0.5" />
                <p className="text-gray-300">{websiteContent.footer_phone || "(0355) 123456"}</p>
              </div>
              <div className="flex gap-3">
                <Icon name="envelope" className="h-5 w-5 text-blue-400 shrink-0 mt-0.5" />
                <p className="text-gray-300">{websiteContent.footer_email || "desasembon@gmail.com"}</p>
              </div>
            </div>
          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-gray-700/50 pt-8"></div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
          <div className="text-gray-400">
            <p>© {tahun} {websiteContent.footer_copyright || "Pemerintah Desa Sembon. Semua Hak Dilindungi."}</p>
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="text-gray-400 hover:text-blue-400 transition">Kebijakan Privasi</a>
            <a href="#" className="text-gray-400 hover:text-blue-400 transition">Syarat Penggunaan</a>
            <a href="#" className="text-gray-400 hover:text-blue-400 transition">Sitemap</a>
          </div>
          <p className="text-gray-400">{websiteContent.footer_credit || "Website Desa Sembon"}</p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;