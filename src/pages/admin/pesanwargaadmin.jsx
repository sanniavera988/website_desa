import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { deleteDoc, doc, serverTimestamp, updateDoc, arrayUnion } from "firebase/firestore";
import { db } from "../../firebase";
import { useFirestoreCollection } from "../../hooks/useFirestoreCollection";
import Icon from "../../components/icon";

function PesanWargaAdmin() {
  const navigate = useNavigate();
  const { data: pesan, loading, error } = useFirestoreCollection("pesan");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const [replyText, setReplyText] = useState("");
  const [isSubmittingReply, setIsSubmittingReply] = useState(false);

  const filteredPesan = pesan.filter((item) => {
    const keyword = search.toLowerCase();
    return [item.nama, item.email, item.subjek, item.pesan]
      .some((value) => String(value || "").toLowerCase().includes(keyword));
  });

  const updateStatus = async (item, status) => {
    try {
      await updateDoc(doc(db, "pesan", item.id), { status, updatedAt: serverTimestamp() });
      setSelected((current) => current ? { ...current, status } : null);
    } catch (updateError) {
      console.error("Gagal memperbarui pesan:", updateError);
      alert("Status pesan gagal diperbarui.");
    }
  };

  const removeMessage = async (id) => {
    if (!window.confirm("Hapus pesan warga ini?")) return;
    try {
      await deleteDoc(doc(db, "pesan", id));
      setSelected(null);
    } catch (deleteError) {
      console.error("Gagal menghapus pesan:", deleteError);
      alert("Pesan gagal dihapus.");
    }
  };

  const sendReply = async () => {
    if (!replyText.trim()) {
      alert("Balasan tidak boleh kosong.");
      return;
    }

    setIsSubmittingReply(true);
    try {
      const newReply = {
        dari: "Admin Desa Sembon",
        teks: replyText.trim(),
        createdAt: new Date().toISOString(),
        timestamp: serverTimestamp()
      };

      await updateDoc(doc(db, "pesan", selected.id), {
        replies: arrayUnion(newReply),
        status: "Dibalas",
        updatedAt: serverTimestamp()
      });

      setSelected((current) => ({
        ...current,
        status: "Dibalas",
        replies: [...(current.replies || []), newReply]
      }));

      setReplyText("");
      alert("Balasan berhasil dikirim kepada warga.");
    } catch (replyError) {
      console.error("Gagal mengirim balasan:", replyError);
      alert("Balasan gagal dikirim. Silakan coba lagi.");
    } finally {
      setIsSubmittingReply(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 md:pl-64">
      <aside className="hidden fixed inset-y-0 left-0 w-64 flex-col border-r border-gray-200 bg-white md:flex">
        <button onClick={() => navigate("/admin")} className="flex h-20 items-center gap-3 border-b border-gray-100 px-5 text-left">
          <img src="/logokab.jpg" alt="Logo Desa Sembon" className="h-11 w-11 rounded-full object-contain" />
          <span><strong className="block text-gray-900">Desa Sembon</strong><small className="text-gray-500">Admin Dashboard</small></span>
        </button>
        <nav className="flex-1 space-y-2 p-4">
          <button onClick={() => navigate("/admin")} className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-gray-600 hover:bg-blue-50"><Icon name="chart" className="h-5 w-5" />Dashboard</button>
          <button onClick={() => navigate("/admin/pengajuanwargaadmin")} className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-gray-600 hover:bg-blue-50"><Icon name="clipboard" className="h-5 w-5" />Pengajuan Warga</button>
          <button className="flex w-full items-center gap-3 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white"><Icon name="envelope" className="h-5 w-5" />Pesan Warga</button>
        </nav>
      </aside>

      <main className="mx-auto max-w-6xl p-6 md:p-10">
        <div className="mb-8 flex items-start justify-between gap-4">
          <div><p className="text-sm font-semibold text-blue-600">ADMIN DESA</p><h1 className="text-3xl font-bold text-gray-900">Pesan Warga</h1><p className="mt-2 text-gray-600">Pesan dari formulir kontak masuk secara langsung dari Firebase.</p></div>
          <button onClick={() => navigate("/admin")} className="rounded-xl border border-gray-300 bg-white px-4 py-2 font-semibold text-gray-700">Kembali</button>
        </div>

        <section className="rounded-2xl bg-white p-6 shadow-sm">
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-semibold text-gray-800">{pesan.length} pesan diterima</p>
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Cari nama, email, atau subjek..." className="w-full rounded-xl border border-gray-300 px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500 sm:max-w-sm" />
          </div>
          {loading && <p className="py-10 text-center text-gray-500">Memuat pesan...</p>}
          {error && <p className="rounded-xl bg-red-50 p-4 text-red-700">{error}</p>}
          {!loading && !error && filteredPesan.length === 0 && <p className="py-10 text-center text-gray-500">Belum ada pesan.</p>}
          <div className="space-y-3">
            {filteredPesan.map((item) => (
              <article key={item.id} className="flex flex-col gap-3 rounded-xl border border-gray-200 p-4 sm:flex-row sm:items-center sm:justify-between">
                <button onClick={() => setSelected(item)} className="min-w-0 text-left"><p className="font-bold text-gray-900">{item.subjek}</p><p className="mt-1 truncate text-sm text-gray-600">{item.nama} · {item.email}</p></button>
                <span className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${item.status === "Dibaca" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>{item.status || "Baru"}</span>
              </article>
            ))}
          </div>
        </section>

        {selected && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
            <section className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-2xl">
              {/* Header Section - Enhanced */}
              <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-blue-700 px-8 py-6 text-white shadow-md">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4 flex-1">
                    {/* Avatar */}
                    <div className="flex-shrink-0 w-14 h-14 rounded-full bg-white/20 flex items-center justify-center text-xl font-bold">
                      {selected.nama.charAt(0).toUpperCase()}
                    </div>
                    
                    {/* Info */}
                    <div>
                      <h2 className="text-2xl font-bold">{selected.subjek}</h2>
                      <p className="mt-1 text-blue-100">{selected.nama}</p>
                      <p className="text-sm text-blue-100 mt-0.5">{selected.email}</p>
                    </div>
                  </div>

                  {/* Close Button & Status */}
                  <div className="flex items-start gap-3">
                    <span className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap ${
                      selected.status === "Dibalas" ? "bg-green-400 text-green-900" :
                      selected.status === "Dibaca" ? "bg-blue-400 text-blue-900" :
                      "bg-yellow-400 text-yellow-900"
                    }`}>
                      {selected.status || "Baru"}
                    </span>
                    <button 
                      onClick={() => setSelected(null)} 
                      aria-label="Tutup"
                      className="text-white hover:bg-white/20 p-2 rounded-lg transition"
                    >
                      <Icon name="close" className="h-6 w-6" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-8 space-y-8">
                {/* Pesan dari Warga */}
                <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6 border border-gray-200">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-1 h-6 bg-blue-600 rounded"></div>
                    <h3 className="font-bold text-gray-900">Pesan dari Warga</h3>
                  </div>
                  <p className="whitespace-pre-wrap leading-8 text-gray-700 text-sm md:text-base">
                    {selected.pesan}
                  </p>
                  <div className="mt-4 flex items-center gap-2 text-xs text-gray-500 pt-4 border-t border-gray-200">
                    <Icon name="clock" className="h-4 w-4" />
                    {new Date(selected.createdAt).toLocaleString("id-ID")}
                  </div>
                </div>

                {/* Balasan */}
                {selected.replies && selected.replies.length > 0 && (
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-1 h-6 bg-green-600 rounded"></div>
                      <h3 className="font-bold text-gray-900">Balasan Admin ({selected.replies.length})</h3>
                    </div>
                    <div className="space-y-4">
                      {selected.replies.map((reply, index) => (
                        <div key={index} className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200 shadow-sm hover:shadow-md transition">
                          <div className="flex items-start gap-3">
                            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-green-600 text-white flex items-center justify-center font-bold text-sm">
                              A
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between gap-2">
                                <p className="font-semibold text-gray-900">{reply.dari}</p>
                                <p className="text-xs text-green-600 font-medium">
                                  {new Date(reply.createdAt).toLocaleString("id-ID")}
                                </p>
                              </div>
                              <p className="mt-3 whitespace-pre-wrap leading-7 text-gray-700">
                                {reply.teks}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Reply Form */}
                <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-1 h-6 bg-blue-600 rounded"></div>
                    <h3 className="font-bold text-gray-900">Tulis Balasan</h3>
                  </div>
                  
                  <textarea
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    placeholder="Tulis balasan untuk warga di sini..."
                    rows="5"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 resize-none text-sm bg-white transition"
                    disabled={isSubmittingReply}
                  />
                  <div className="mt-3 flex items-center justify-between">
                    <p className="text-xs text-gray-500">
                      {replyText.length} karakter
                    </p>
                    <p className="text-xs text-gray-500">
                      {5000 - replyText.length} tersisa
                    </p>
                  </div>
                </div>
              </div>

              {/* Footer Actions */}
              <div className="sticky bottom-0 bg-gray-50 border-t border-gray-200 px-8 py-5 flex flex-wrap gap-3 justify-end">
                <button
                  onClick={() => setSelected(null)}
                  className="px-4 py-2.5 rounded-lg border border-gray-300 bg-white text-gray-700 font-semibold hover:bg-gray-100 transition text-sm"
                >
                  Tutup
                </button>
                
                <button
                  onClick={() => removeMessage(selected.id)}
                  className="px-4 py-2.5 rounded-lg bg-red-50 text-red-700 font-semibold hover:bg-red-100 transition text-sm flex items-center gap-2"
                >
                  <Icon name="trash" className="h-4 w-4" />
                  Hapus
                </button>

                <button
                  onClick={() => updateStatus(selected, "Dibaca")}
                  disabled={selected.status === "Dibaca" || selected.status === "Dibalas"}
                  className="px-4 py-2.5 rounded-lg bg-gray-300 text-gray-700 font-semibold hover:bg-gray-400 transition disabled:opacity-50 disabled:cursor-not-allowed text-sm"
                >
                  Tandai Dibaca
                </button>

                <button
                  onClick={sendReply}
                  disabled={isSubmittingReply || !replyText.trim()}
                  className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold hover:from-blue-700 hover:to-blue-800 transition disabled:opacity-50 disabled:cursor-not-allowed text-sm flex items-center gap-2 shadow-md hover:shadow-lg"
                >
                  {isSubmittingReply ? (
                    <>
                      <span className="animate-spin">⏳</span>
                      Mengirim...
                    </>
                  ) : (
                    <>
                      <Icon name="envelope" className="h-4 w-4" />
                      Kirim Balasan
                    </>
                  )}
                </button>
              </div>
            </section>
          </div>
        )}
      </main>
    </div>
  );
}

export default PesanWargaAdmin;
