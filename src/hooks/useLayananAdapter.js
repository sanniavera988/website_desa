import { useMemo } from 'react';

// =====================================================
// SHARED ADAPTER: Convert Firestore layanan to UI format
// Dipakai oleh: layanan.jsx (public), layanan-manage.jsx (admin), kades dashboard
// =====================================================

// Default icon mapping untuk layanan standar
const DEFAULT_ICON_MAP = {
  "Surat Keterangan Domisili": "home",
  "Surat Keterangan Usaha": "banknotes",
  "Surat Keterangan Tidak Mampu": "document",
  "Surat Pengantar KK / KTP": "users",
  "Keterangan Lahir / Kematian": "clipboard",
  "Surat Pengantar SKCK": "scale",
  "Surat Keterangan Beda Nama": "document",
  "Surat Keterangan Kelahiran": "clipboard",
  "Surat Keterangan Kematian": "clipboard",
};

export function useLayananAdapter(rawData) {
  return useMemo(() => {
    if (!rawData || rawData.length === 0) return [];

    return rawData
      .filter(item => item.status !== "Tidak Aktif") // tampilkan jika status bukan "Tidak Aktif"
      .map(item => ({
        id: item.id,
        icon: item.icon || DEFAULT_ICON_MAP[item.title] || "document",
        title: item.title,
        description: item.description,
        jam: item.jam || "08.00 - 15.00",
        items: item.items || [],
        status: item.status || "Aktif",
      }));
  }, [rawData]);
}

// Export icon map untuk keperluan lain (misal admin form)
export { DEFAULT_ICON_MAP };