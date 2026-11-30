import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import Icon from "./icon";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const navItems = [

    {
      name: "Beranda",
      path: "/home",
    },
    {
      name: "Profil",
      path: "/profil",
    },
    {
      name: "Berita",
      path: "/berita",
    },
    {
      name: "Layanan",
      path: "/layanan",
    },
    {
      name: "Transparansi",
      path: "/transparansi",
    },
    {
      name: "Kontak",
      path: "/kontak",
    },
  ];

  const linkClass = ({ isActive }) =>
    `relative px-3 py-2 text-sm font-medium transition duration-300 ${
      isActive
        ? "text-blue-600"
        : "text-gray-700 hover:text-blue-600"
    }`;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm">

      <div className="container mx-auto px-6">

        <div className="h-20 flex items-center justify-between">

         {/* ================= LOGO ================= */}
            <div className="flex items-center gap-3">

              {/* Logo - Klik untuk Login Dashboard */}
              <button
                type="button"
                onClick={() => navigate("/login")}
                className="w-9 h-9 rounded-full bg-white flex items-center justify-center shadow-md overflow-hidden p-1 hover:scale-105 transition duration-200 cursor-pointer"
                title="Login Dashboard"
              >
                <img
                  src="/logokab.jpg"
                  alt="Logo Desa Sembon"
                  className="w-full h-full object-contain"
                />
              </button>

              {/* Nama Desa - Klik untuk Beranda */}
              <NavLink
                to="/login"
                onClick={() => setIsOpen(false)}
              >
                <div>
                  <h1 className="text-lg font-bold text-gray-900 leading-tight">
                    Desa Sembon
                  </h1>

                  <p className="text-[11px] text-gray-500 font-medium">
                    Website Resmi Desa Sembon
                  </p>
                </div>
              </NavLink>

            </div>

          {/* ================= DESKTOP MENU ================= */}
          <nav className="hidden lg:flex items-center gap-1">

            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={linkClass}
              >
                {({ isActive }) => (
                  <>
                    {item.name}

                    {/* Active indicator */}
                    <span
                      className={`absolute left-3 right-3 -bottom-1 h-0.5 rounded-full bg-blue-600 transition-all duration-300 ${
                        isActive
                          ? "opacity-100 scale-100"
                          : "opacity-0 scale-0"
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}

          </nav>

          {/* ================= DESKTOP BUTTON ================= */}
          <div className="hidden lg:block">

            <NavLink
              to="/kontak"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-semibold hover:bg-blue-700 transition duration-300 shadow-sm"
            >
              Hubungi Kami
              <Icon name="arrowRight" className="h-4 w-4" />
            </NavLink>

          </div>

          {/* ================= MOBILE BUTTON ================= */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center text-gray-700 hover:bg-gray-200 transition"
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >

            {isOpen ? (
              /* Close Icon */
              <Icon name="close" />
            ) : (
              /* Menu Icon */
              <Icon name="menu" />
            )}

          </button>

        </div>

        {/* ================= MOBILE MENU ================= */}
        {isOpen && (
          <div className="lg:hidden border-t border-gray-100 py-4">

            <nav className="flex flex-col gap-1">

              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `px-4 py-3 rounded-lg text-sm font-medium transition ${
                      isActive
                        ? "bg-blue-50 text-blue-600"
                        : "text-gray-700 hover:bg-gray-50 hover:text-blue-600"
                    }`
                  }
                >
                  {item.name}
                </NavLink>
              ))}

              {/* Mobile CTA */}
              <NavLink
                to="/kontak"
                onClick={() => setIsOpen(false)}
                className="mt-3 flex items-center justify-center gap-2 px-5 py-3 bg-black text-white rounded-lg text-sm font-semibold hover:bg-gray-800 transition">
                Hubungi Kami
                <Icon name="arrowRight" className="h-4 w-4" />
              </NavLink>

            </nav>

          </div>
        )}

      </div>

    </header>
  );
}

export default Navbar;
