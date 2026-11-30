import { useLocation, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import Icon from "./icon";

// =====================================================
// IKON NAVIGASI ADMIN
// =====================================================
const menu = [
  { label: "Dashboard", path: "/admin", icon: "chart", matches: ["/admin", "/admin/dashboard"] },
  { label: "Berita", path: "/admin/beritaadmin", icon: "news" },
  { label: "Layanan", path: "/admin/layananadmin", icon: "document" },
  { label: "Kelola Layanan", path: "/admin/layanan-manage", icon: "wrench" },
  { label: "Pengajuan Warga", path: "/admin/pengajuanwargaadmin", icon: "clipboard" },
  { label: "Pesan Warga", path: "/admin/pesanwargaadmin", icon: "envelope" },
  { label: "Transparansi", path: "/admin/transparansiadmin", icon: "money" },
  { label: "Profil Desa", path: "/admin/profildesaadmin", icon: "home" },
  { label: "Pemerintahan Desa", path: "/admin/pemerintahan-desa", icon: "users" },
];

function AdminSidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const logout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  return (
    <aside data-admin-sidebar className="fixed inset-y-0 left-0 z-[70] hidden w-64 flex-col border-r border-gray-200 bg-white md:flex">
      <button onClick={() => navigate("/admin")} className="flex h-20 items-center gap-3 border-b border-gray-100 px-5 text-left hover:bg-gray-50">
        <img src="/logokab.jpg" alt="Logo Desa Sembon" className="h-11 w-11 rounded-full object-contain" />
        <div>
          <h1 className="font-bold text-gray-900">Desa Sembon</h1>
          <p className="text-xs text-gray-500">Admin Dashboard</p>
        </div>
      </button>

      <nav className="flex-1 overflow-y-auto p-4">
        {menu.map((item) => {
          const isActive = item.matches?.includes(location.pathname) || location.pathname === item.path;

          return (
            <button
              key={item.label}
              onClick={() => navigate(item.path)}
              className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${isActive ? "bg-blue-600 text-white shadow-sm" : "text-gray-600 hover:bg-blue-50 hover:text-blue-600"}`}
            >
              <Icon name={item.icon} className="h-5 w-5" />
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="border-t border-gray-100 p-4">
        <button
          onClick={logout}
          className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-red-600 transition-colors hover:bg-red-50"
        >
          <Icon name="logout" className="h-5 w-5" />
          Keluar
        </button>
      </div>
    </aside>
  );
}

export default AdminSidebar;
