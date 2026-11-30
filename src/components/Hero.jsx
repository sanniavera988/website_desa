import { useNavigate } from "react-router-dom";
import Icon from "./icon";

function Hero() {
  const navigate = useNavigate();

  return (
    <section className="relative min-h-[250px] md:min-h-[350px] flex items-center overflow-hidden pt-4">

      {/* ================= BACKGROUND ================= */}
      <div className="absolute inset-0">

        <img
          src="/public/kantordesa.jpg"
          alt="Desa Sembon"
          className="w-full h-full object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/55"></div>

        {/* Gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-950/80 via-blue-900/50 to-transparent"></div>

      </div>

      {/* ================= CONTENT ================= */}
      <div className="relative z-10 container mx-auto px-6 py-24">

        <div className="max-w-3xl">

          {/* Label */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm mb-6">

            <span className="w-2 h-2 rounded-full bg-blue-400"></span>

            <span className="text-white text-sm font-medium">
              WEBSITE RESMI DESA SEMBON
            </span>

          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">

            Selamat Datang di
            <span className="block text-blue-300 mt-2">
              Desa Sembon
            </span>

          </h1>

          {/* Description */}
          <p className="text-base md:text-lg text-white/85 max-w-2xl leading-relaxed mb-9">
            Portal informasi dan pelayanan Desa Sembon yang hadir untuk
            memberikan informasi mengenai pemerintahan desa, pelayanan,
            kegiatan, pembangunan, dan berbagai potensi desa kepada
            masyarakat.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">

            <button
              onClick={() => navigate("/layanan")}
              className="px-7 py-3.5 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition duration-300 shadow-lg shadow-blue-900/30"
            >
              Lihat Layanan
              <Icon name="arrowRight" className="ml-2 inline h-4 w-4" />
            </button>

            <button
              onClick={() => navigate("/profil")}
              className="px-7 py-3.5 bg-white/10 border border-white/30 text-white rounded-xl font-semibold backdrop-blur-sm hover:bg-white/20 transition duration-300"
            >
              Tentang Desa
            </button>

          </div>

        </div>

      </div>

      {/* ================= BOTTOM INFO ================= */}
      <div className="absolute bottom-0 left-0 right-0 z-10">

        <div className="container mx-auto px-6 pb-8">

          <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-white/80 text-sm">

            <div className="flex items-center gap-2">
              <Icon name="pin" className="h-5 w-5 text-blue-300" />

              <span>
                Desa Sembon 
              </span>
            </div>

            <div className="flex items-center gap-2">
              <Icon name="building" className="h-5 w-5 text-blue-300" />

              <span>
                Pemerintah Desa
              </span>
            </div>

            <div className="flex items-center gap-2">
              <Icon name="users" className="h-5 w-5 text-blue-300" />

              <span>
                Melayani Masyarakat
              </span>
            </div>

          </div>

        </div>

      </div>

      {/* ================= SCROLL INDICATOR ================= */}
      <div className="absolute bottom-8 right-6 md:right-10 z-10 hidden md:flex flex-col items-center gap-2 text-white/70">

        <span className="text-xs tracking-widest [writing-mode:vertical-rl]">
          SCROLL
        </span>

        <Icon name="arrowDown" className="h-5 w-5 animate-bounce" />

      </div>

    </section>
  );
}

export default Hero;
