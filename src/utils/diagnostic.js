import { collection, getDocs } from "firebase/firestore";
import { db } from "../../firebase";

/**
 * Quick Diagnostic - Copy paste output to terminal/console
 * Run di browser console saat login admin
 */
async function diagnosticBerita() {
  console.log("🔍 Starting diagnostic...");
  
  try {
    const snapshot = await getDocs(collection(db, "berita"));
    const allBerita = snapshot.docs.map((doc) => ({
      id: doc.id,
      judul: doc.data().judul,
      status: doc.data().status,
      kategori: doc.data().kategori,
      tanggal: doc.data().tanggal,
      createdAt: doc.data().createdAt,
    }));

    console.log("═══════════════════════════════════════");
    console.log("📊 DIAGNOSTIC RESULT");
    console.log("═══════════════════════════════════════");
    console.log("Total berita:", allBerita.length);
    console.log("");
    console.log("Berita list:");
    console.table(allBerita);
    console.log("");
    console.log("Published count:", allBerita.filter(b => b.status === "Dipublikasikan").length);
    console.log("Draft count:", allBerita.filter(b => b.status === "Draft").length);
    console.log("");
    console.log("Raw JSON:");
    console.log(JSON.stringify(allBerita, null, 2));
    console.log("═══════════════════════════════════════");
    
    return allBerita;
  } catch (error) {
    console.error("❌ Error:", error.message);
  }
}

// Run it
diagnosticBerita();
