import { useEffect } from "react";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../../firebase";
import { CheckCircleIcon } from "@heroicons/react/24/outline";

function SeedWebsiteContent() {
  useEffect(() => {
    const autoSeed = async () => {
      try {
        await setDoc(doc(db, "pengaturan", "websiteContent"), {
          hero_subtitle: "Desa Sembon - Desa yang Maju dan Sejahtera",
          hero_description: "Kami adalah desa yang terus berkembang dengan semangat kebersamaan masyarakat dan pelayanan pemerintahan yang transparan.",
          tentang_desa_title: "Mengenal Lebih Dekat Desa Sembon",
          tentang_desa_description: "Desa Sembon merupakan desa yang terus berkembang dengan semangat kebersamaan masyarakat dan pelayanan pemerintahan yang transparan. Melalui website ini, masyarakat dapat memperoleh berbagai informasi mengenai profil desa, berita, pelayanan, transparansi, serta informasi penting lainnya.",
          tentang_desa_image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=800&q=80",
          layanan_title: "Layanan Desa",
          layanan_subtitle: "Akses berbagai layanan administrasi Desa Sembon",
          stats_title: "Desa Sembon dalam Angka",
          stats_subtitle: "Informasi singkat mengenai kondisi dan jumlah penduduk Desa Sembon.",
          updatedAt: serverTimestamp(),
        }, { merge: true });
        console.log("✅ Website content seed berhasil");
      } catch (error) {
        console.error("❌ Error seeding website content:", error);
      }
    };

    autoSeed();
  }, []);

  return (
    <div className="h-screen bg-gray-100 overflow-hidden md:ml-64">
      <div className="h-screen overflow-y-auto pt-20 p-6 md:p-8">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-2xl p-8 text-center">
            <CheckCircleIcon className="w-16 h-16 text-green-600 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Konten Website Berhasil Dibuat</h1>
            <p className="text-gray-600">Data konten website sudah tersimpan dan siap digunakan</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SeedWebsiteContent;
