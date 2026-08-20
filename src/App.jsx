import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/home";
import Profil from "./pages/profil";
import Berita from "./pages/berita";
import Layanan from "./pages/layanan";
import Transparansi from "./pages/transparansi";
import Kontak from "./pages/kontak";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/profil" element={<Profil />} />
        <Route path="/berita" element={<Berita />} />
        <Route path="/layanan" element={<Layanan />} />
        <Route
          path="/transparansi"
          element={<Transparansi />}
        />
        <Route
          path="/kontak"
          element={<Kontak />}
        />
      </Routes>
    </>
  );
}

export default App;