import { Link } from "react-router-dom";
import Icon from "./icon";
import { useAppContext } from "../hooks/useAppContext";

function Footer() {
  const { websiteContent } = useAppContext();
  const tahun = new Date().getFullYear();

  return (
    <footer className="bg-gray-950 text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-6">

        {/* Main content - 3 columns on desktop, 2 on tablet, 1 on mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">

          {/* Brand + Contact */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center">
                <span className="text-white font-bold text-base">DS</span>
              </div>
              <div>
                <h3 className="font-bold text-base">Desa Sembon</h3>
                <p className="text-gray-400 text-xs">Website Resmi Desa</p>
              </div>
            </div>
            <p className="text-gray-400 text-xs leading-snug mb-4">
              {websiteContent.footer_brand_tagline || "Media informasi, komunikasi, & pelayanan masyarakat Desa Sembon."}
            </p>
            <div className="space-y-2 text-xs text-gray-400">
              <div className="flex items-center gap-2">
                <Icon name="pin" className="h-3.5 w-3.5 text-blue-500 shrink-0" />
                <span>{websiteContent.footer_address || "Kantor Desa Sembon, Kec. Sembon, Kab. Tulungagung"}</span>
              </div>
              <div className="flex items-center gap-2">
                <Icon name="phone" className="h-3.5 w-3.5 text-blue-500 shrink-0" />
                <span>{websiteContent.footer_phone || "(0355) 123456"}</span>
              </div>
              <div className="flex items-center gap-2">
                <Icon name="envelope" className="h-3.5 w-3.5 text-blue-500 shrink-0" />
                <span>{websiteContent.footer_email || "desasembon@gmail.com"}</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-xs tracking-wide mb-3 text-white uppercase">Menu Cepat</h4>
            <ul className="space-y-1.5 text-xs">
              <li><Link to="/" className="text-gray-400 hover:text-white transition">Beranda</Link></li>
              <li><Link to="/profil" className="text-gray-400 hover:text-white transition">Profil Desa</Link></li>
              <li><Link to="/berita" className="text-gray-400 hover:text-white transition">Berita</Link></li>
              <li><Link to="/layanan" className="text-gray-400 hover:text-white transition">Layanan</Link></li>
              <li><Link to="/transparansi" className="text-gray-400 hover:text-white transition">Transparansi</Link></li>
              <li><Link to="/kontak" className="text-gray-400 hover:text-white transition">Kontak</Link></li>
            </ul>
          </div>

          {/* Layanan */}
          <div>
            <h4 className="font-bold text-xs tracking-wide mb-3 text-white uppercase">Layanan Utama</h4>
            <ul className="space-y-1.5 text-xs">
              <li><Link to="/layanan" className="text-gray-400 hover:text-white transition">Surat Keterangan</Link></li>
              <li><Link to="/layanan" className="text-gray-400 hover:text-white transition">Administrasi Kependudukan</Link></li>
              <li><Link to="/layanan" className="text-gray-400 hover:text-white transition">Administrasi Pertanahan</Link></li>
              <li><Link to="/layanan" className="text-gray-400 hover:text-white transition">Pelayanan Usaha & Sosial</Link></li>
            </ul>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-4 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-gray-500">
          <p>© {tahun} {websiteContent.footer_copyright || "Pemerintah Desa Sembon. Semua Hak Dilindungi."}</p>
          <p>{websiteContent.footer_credit || "Website Desa Sembon"}</p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;