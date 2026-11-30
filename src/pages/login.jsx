import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { signInWithEmailAndPassword } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";

import { auth, db } from "../firebase";
import { EyeIcon, EyeSlashIcon } from "@heroicons/react/24/outline";

function Login() {
  const navigate = useNavigate();

  const [role, setRole] = useState("admin");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // =====================================================
  // LOGIN FIREBASE
  // =====================================================
  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");

    if (!username.trim()) {
      setError("Username atau email wajib diisi.");
      return;
    }

    if (!password) {
      setError("Password wajib diisi.");
      return;
    }

    try {
      setLoading(true);

      // =================================================
      // LOGIN FIREBASE AUTHENTICATION
      // =================================================
      const userCredential = await signInWithEmailAndPassword(
        auth,
        username.trim(),
        password
      );

      const user = userCredential.user;

      // =================================================
      // AMBIL DATA USER DARI FIRESTORE
      // =================================================
      const userRef = doc(db, "users", user.uid);
      const userSnap = await getDoc(userRef);

      if (!userSnap.exists()) {
        setError(
          "Akun berhasil login, tetapi data pengguna belum terdaftar di Firestore."
        );

        return;
      }

      const userData = userSnap.data();

      // =================================================
      // CEK ROLE
      // =================================================
      if (userData.role !== role) {
        setError(
          `Akun ini bukan akun ${
            role === "admin"
              ? "Admin Desa"
              : "Kepala Desa"
          }.`
        );

        return;
      }

      // =================================================
      // REDIRECT
      // =================================================
      if (userData.role === "admin") {
        navigate("/admin");
      } else if (userData.role === "kades") {
        navigate("/kades");
      } else {
        setError("Role pengguna tidak dikenali.");
      }

    } catch (error) {
      console.error("Login error:", error);

      switch (error.code) {
        case "auth/invalid-credential":
          setError("Email atau password salah.");
          break;

        case "auth/user-not-found":
          setError("Akun tidak ditemukan.");
          break;

        case "auth/wrong-password":
          setError("Password salah.");
          break;

        case "auth/invalid-email":
          setError("Format email tidak valid.");
          break;

        case "auth/user-disabled":
          setError("Akun ini telah dinonaktifkan.");
          break;

        case "auth/too-many-requests":
          setError(
            "Terlalu banyak percobaan login. Silakan coba lagi nanti."
          );
          break;

        default:
          setError(
            "Login gagal. Periksa koneksi internet dan konfigurasi Firebase."
          );
      }

    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center px-6 py-16">

      <div className="w-full max-w-lg">

        {/* =================================================
            LOGO
        ================================================== */}
        <div className="flex justify-center mb-8">

          <div
            className="
              w-20
              h-20
              rounded-full
              bg-white
              shadow-md
              flex
              items-center
              justify-center
              overflow-hidden
              p-2
            "
          >

            <img
              src="/logokab.jpg"
              alt="Logo Desa Sembon"
              className="w-full h-full object-contain"
            />

          </div>

        </div>


        {/* =================================================
            JUDUL
        ================================================== */}
        <div className="text-center mb-10">

          <h1 className="text-3xl font-bold text-gray-900">
            Login Desa Sembon
          </h1>

          <p className="text-gray-500 mt-3">
            Masuk ke halaman dashboard
          </p>

        </div>


        {/* =================================================
            CARD LOGIN
        ================================================== */}
        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-10">

          {/* =================================================
              ROLE
          ================================================== */}
          <div className="mb-8">

            <label className="block text-lg font-semibold text-gray-700 text-center mb-5">
              Login Sebagai
            </label>

            <div className="grid grid-cols-2 gap-4">

              {/* ADMIN */}
              <button
                type="button"
                onClick={() => {
                  setRole("admin");
                  setError("");
                }}
                className={`
                  py-3.5
                  rounded-xl
                  border
                  font-semibold
                  transition
                  ${
                    role === "admin"
                      ? "bg-blue-600 text-white border-blue-600"
                      : "bg-white text-gray-600 border-gray-200 hover:border-blue-400"
                  }
                `}
              >
                Admin
              </button>


              {/* KEPALA DESA */}
              <button
                type="button"
                onClick={() => {
                  setRole("kades");
                  setError("");
                }}
                className={`
                  py-3.5
                  rounded-xl
                  border
                  font-semibold
                  transition
                  ${
                    role === "kades"
                      ? "bg-blue-600 text-white border-blue-600"
                      : "bg-white text-gray-600 border-gray-200 hover:border-blue-400"
                  }
                `}
              >
                Kepala Desa
              </button>

            </div>

          </div>


          {/* =================================================
              ERROR
          ================================================== */}
          {error && (
            <div
              className="
                mb-6
                p-4
                rounded-xl
                bg-red-50
                border
                border-red-100
                text-red-600
                text-sm
              "
            >
              {error}
            </div>
          )}


          {/* =================================================
              FORM
          ================================================== */}
          <form
            onSubmit={handleLogin}
            className="space-y-8"
          >

            {/* USERNAME / EMAIL */}
            <div>

              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email
              </label>

              <input
                type="email"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder={
                  role === "admin"
                    ? "Masukkan email admin"
                    : "Masukkan email kepala desa"
                }
                autoComplete="email"
                className="
                  w-full
                  px-4
                  py-3.5
                  border
                  border-gray-200
                  rounded-xl
                  focus:outline-none
                  focus:ring-2
                  focus:ring-blue-500
                "
              />

            </div>


            {/* PASSWORD */}
            <div>

              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Password
              </label>

              <div className="relative">

                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan password"
                  autoComplete="current-password"
                  className="
                    w-full
                    px-4
                    py-3.5
                    pr-12
                    border
                    border-gray-200
                    rounded-xl
                    focus:outline-none
                    focus:ring-2
                    focus:ring-blue-500
                  "
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="
                    absolute
                    right-4
                    top-1/2
                    -translate-y-1/2
                    text-gray-400
                    hover:text-gray-600
                    transition
                    p-1
                  "
                  tabIndex={-1}
                >
                  {showPassword ? (
                    <EyeSlashIcon className="w-5 h-5" />
                  ) : (
                    <EyeIcon className="w-5 h-5" />
                  )}

                </button>

              </div>

            </div>


            {/* =================================================
                LOGIN BUTTON
            ================================================== */}
            <div className="pt-2">

              <button
                type="submit"
                disabled={loading}
                className="
                  w-full
                  py-3.5
                  bg-blue-600
                  text-white
                  rounded-xl
                  font-semibold
                  hover:bg-blue-700
                  transition
                  disabled:bg-blue-300
                  disabled:cursor-not-allowed
                "
              >

                {loading
                  ? "Sedang masuk..."
                  : "Masuk ke Dashboard"}

              </button>

            </div>

          </form>


          {/* =================================================
              INFORMASI
          ================================================== */}
          <div className="mt-8 p-5 bg-blue-50 rounded-xl">

            <p className="text-sm text-blue-700 leading-relaxed">
              Halaman ini diperuntukkan bagi Admin Desa dan Kepala Desa.
            </p>

          </div>


          {/* =================================================
              KEMBALI
          ================================================== */}
          <button
            type="button"
            onClick={() => navigate("/home")}
            className="
              w-full
              mt-7
              text-sm
              text-gray-500
              hover:text-blue-600
              transition
            "
          >
            ← Kembali ke Website Desa
          </button>

        </div>

      </div>

    </main>
  );
}

export default Login;
