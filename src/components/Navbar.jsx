import { useState } from "react";
import { NavLink } from "react-router-dom";

function Navbar() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const menus = [
    {
      path: "/",
      label: "Beranda",
      icon: "⌂",
    },
    {
      path: "/profil",
      label: "Profil Desa",
      icon: "▣",
    },
    {
      path: "/berita",
      label: "Berita & Pengumuman",
      icon: "▤",
    },
    {
      path: "/layanan",
      label: "Layanan Online",
      icon: "▦",
    },
    {
      path: "/transparansi",
      label: "Transparansi",
      icon: "▥",
    },
    {
      path: "/kontak",
      label: "Kontak & Aspirasi",
      icon: "✉",
    },
  ];

  const closeMobileMenu = () => {
    setIsMobileOpen(false);
  };

  return (
    <>
      <header className="navbar">
        <div className="navbar-container">

          {/* =========================
              LOGO / BRAND
          ========================== */}
          <NavLink
            to="/"
            className="brand"
            onClick={closeMobileMenu}
          >
            <div className="brand-logo">
              DS
            </div>

            <div className="brand-text">
              <strong>Desa Sembon</strong>

              <span>
                Kecamatan Karangrejo
              </span>
            </div>
          </NavLink>


          {/* =========================
              DESKTOP NAVIGATION
          ========================== */}
          <nav className="nav-menu">
            {menus.map((menu) => (
              <NavLink
                key={menu.path}
                to={menu.path}
                end={menu.path === "/"}
                className={({ isActive }) =>
                  `nav-item ${isActive ? "active" : ""}`
                }
              >
                <span className="nav-icon">
                  {menu.icon}
                </span>

                <span className="nav-label">
                  {menu.label}
                </span>
              </NavLink>
            ))}
          </nav>


          {/* =========================
              MOBILE BUTTON
          ========================== */}
          <button
            className={`mobile-menu ${
              isMobileOpen ? "open" : ""
            }`}
            onClick={() =>
              setIsMobileOpen(!isMobileOpen)
            }
            aria-label="Buka menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

        </div>


        {/* =========================
            MOBILE NAVIGATION
        ========================== */}
        <div
          className={`mobile-nav ${
            isMobileOpen ? "show" : ""
          }`}
        >
          <div className="mobile-nav-inner">

            {menus.map((menu) => (
              <NavLink
                key={menu.path}
                to={menu.path}
                end={menu.path === "/"}
                onClick={closeMobileMenu}
                className={({ isActive }) =>
                  `mobile-nav-item ${
                    isActive ? "active" : ""
                  }`
                }
              >
                <span className="mobile-nav-icon">
                  {menu.icon}
                </span>

                <span>
                  {menu.label}
                </span>
              </NavLink>
            ))}

          </div>
        </div>
      </header>


      {/* =========================
          NAVBAR CSS
      ========================== */}
      <style>{`

        /* =====================================
           RESET
        ====================================== */

        .navbar,
        .navbar * {
          box-sizing: border-box;
        }


        /* =====================================
           NAVBAR UTAMA
        ====================================== */

        .navbar {
          position: sticky;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 9999;

          background: rgba(255, 255, 255, 0.96);

          border-bottom: 1px solid #e5e7eb;

          box-shadow:
            0 4px 20px rgba(0, 0, 0, 0.06);

          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
        }


        /* =====================================
           CONTAINER
        ====================================== */

        .navbar-container {
          width: 100%;
          max-width: 1400px;

          min-height: 82px;

          margin: 0 auto;
          padding: 0 32px;

          display: flex;
          align-items: center;
          justify-content: space-between;

          gap: 30px;
        }


        /* =====================================
           BRAND
        ====================================== */

        .brand {
          display: flex;
          align-items: center;

          gap: 12px;

          text-decoration: none;

          flex-shrink: 0;
        }


        /* =====================================
           LOGO
        ====================================== */

        .brand-logo {
          width: 50px;
          height: 50px;

          display: flex;
          align-items: center;
          justify-content: center;

          border-radius: 14px;

          background:
            linear-gradient(
              135deg,
              #003a8c,
              #1565c0
            );

          color: white;

          font-size: 18px;
          font-weight: 800;

          letter-spacing: 1px;

          box-shadow:
            0 6px 15px rgba(0, 58, 140, 0.25);
        }


        /* =====================================
           BRAND TEXT
        ====================================== */

        .brand-text {
          display: flex;
          flex-direction: column;

          line-height: 1.2;
        }


        .brand-text strong {
          color: #111827;

          font-size: 17px;
          font-weight: 800;

          white-space: nowrap;
        }


        .brand-text span {
          margin-top: 4px;

          color: #6b7280;

          font-size: 11px;
          font-weight: 500;

          white-space: nowrap;
        }


        /* =====================================
           DESKTOP MENU
        ====================================== */

        .nav-menu {
          display: flex;
          align-items: center;
          justify-content: flex-end;

          gap: 5px;

          flex: 1;
        }


        /* =====================================
           NAV ITEM
        ====================================== */

        .nav-item {
          position: relative;

          display: flex;
          align-items: center;

          gap: 7px;

          padding: 11px 13px;

          border-radius: 10px;

          text-decoration: none;

          color: #4b5563;

          font-size: 13px;
          font-weight: 600;

          transition:
            color 0.25s ease,
            background 0.25s ease,
            transform 0.25s ease;
        }


        /* =====================================
           ICON
        ====================================== */

        .nav-icon {
          width: 20px;
          height: 20px;

          display: flex;
          align-items: center;
          justify-content: center;

          font-size: 17px;

          color: #6b7280;

          transition: 0.25s ease;
        }


        /* =====================================
           HOVER
        ====================================== */

        .nav-item:hover {
          color: #003a8c;

          background: #eff6ff;

          transform: translateY(-1px);
        }


        .nav-item:hover .nav-icon {
          color: #003a8c;
        }


        /* =====================================
           ACTIVE
        ====================================== */

        .nav-item.active {
          color: #ffffff;

          background:
            linear-gradient(
              135deg,
              #003a8c,
              #1565c0
            );

          box-shadow:
            0 5px 14px rgba(0, 58, 140, 0.22);
        }


        .nav-item.active .nav-icon {
          color: #ffffff;
        }


        /* =====================================
           MOBILE BUTTON
        ====================================== */

        .mobile-menu {
          display: none;

          width: 44px;
          height: 44px;

          border: none;

          border-radius: 10px;

          background: #eff6ff;

          cursor: pointer;

          align-items: center;
          justify-content: center;

          flex-direction: column;

          gap: 5px;

          padding: 0;
        }


        .mobile-menu span {
          display: block;

          width: 21px;
          height: 2px;

          background: #003a8c;

          border-radius: 10px;

          transition: 0.3s ease;
        }


        /* =====================================
           MOBILE BUTTON OPEN
        ====================================== */

        .mobile-menu.open span:nth-child(1) {
          transform:
            translateY(7px)
            rotate(45deg);
        }


        .mobile-menu.open span:nth-child(2) {
          opacity: 0;
        }


        .mobile-menu.open span:nth-child(3) {
          transform:
            translateY(-7px)
            rotate(-45deg);
        }


        /* =====================================
           MOBILE NAV
        ====================================== */

        .mobile-nav {
          display: none;

          border-top: 1px solid #e5e7eb;

          background: white;
        }


        .mobile-nav-inner {
          padding: 12px 20px 20px;

          display: flex;
          flex-direction: column;

          gap: 5px;
        }


        .mobile-nav-item {
          display: flex;
          align-items: center;

          gap: 12px;

          padding: 13px 15px;

          border-radius: 10px;

          text-decoration: none;

          color: #4b5563;

          font-size: 14px;
          font-weight: 600;

          transition: 0.25s ease;
        }


        .mobile-nav-icon {
          width: 24px;

          text-align: center;

          font-size: 18px;
        }


        .mobile-nav-item:hover {
          background: #eff6ff;

          color: #003a8c;
        }


        .mobile-nav-item.active {
          background:
            linear-gradient(
              135deg,
              #003a8c,
              #1565c0
            );

          color: white;
        }


        /* =====================================
           TABLET
        ====================================== */

        @media (max-width: 1150px) {

          .navbar-container {
            padding: 0 20px;
          }

          .nav-item {
            padding: 10px 9px;

            font-size: 12px;
          }

          .nav-icon {
            font-size: 15px;
          }

          .brand-text strong {
            font-size: 15px;
          }

        }


        /* =====================================
           MOBILE
        ====================================== */

        @media (max-width: 900px) {

          .navbar-container {
            min-height: 72px;

            padding:
              0 18px;
          }


          .brand-logo {
            width: 44px;
            height: 44px;

            border-radius: 12px;

            font-size: 16px;
          }


          .brand-text strong {
            font-size: 15px;
          }


          .brand-text span {
            font-size: 10px;
          }


          /* Hide desktop menu */

          .nav-menu {
            display: none;
          }


          /* Show mobile button */

          .mobile-menu {
            display: flex;
          }


          /* Show mobile menu */

          .mobile-nav.show {
            display: block;
          }

        }


        /* =====================================
           SMALL MOBILE
        ====================================== */

        @media (max-width: 480px) {

          .navbar-container {
            padding: 0 14px;
          }


          .brand {
            gap: 9px;
          }


          .brand-logo {
            width: 42px;
            height: 42px;

            border-radius: 11px;
          }


          .brand-text strong {
            font-size: 14px;
          }


          .brand-text span {
            font-size: 9px;
          }


          .mobile-menu {
            width: 42px;
            height: 42px;
          }

        }

      `}</style>
    </>
  );
}

export default Navbar;