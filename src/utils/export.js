import { saveAs } from "file-saver";
import * as XLSX from "xlsx";
import { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, AlignmentType } from "docx";

// =====================================================
// EXPORT UTILITIES - Reusable untuk semua halaman admin
// =====================================================

// Helper: sanitize filename
const sanitizeFilename = (name) => {
  return name.replace(/[^a-zA-Z0-9-_]/g, "_");
};

// Helper: format date untuk filename
const getDateString = () => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}_${String(now.getHours()).padStart(2, "0")}${String(now.getMinutes()).padStart(2, "0")}`;
};

// =====================================================
// EXPORT TO EXCEL (XLSX)
// =====================================================
export const exportToExcel = (data, filename, sheetName = "Data") => {
  if (!data || data.length === 0) {
    alert("Tidak ada data untuk diekspor.");
    return;
  }

  const ws = XLSX.utils.json_to_sheet(data);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, sheetName);

  // Auto-width columns
  const cols = Object.keys(data[0]).map((key) => ({
    wch: Math.max(key.length, ...data.map((row) => String(row[key] || "").length)) + 2,
  }));
  ws["!cols"] = cols;

  const wbout = XLSX.write(wb, { bookType: "xlsx", type: "array" });
  saveAs(new Blob([wbout], { type: "application/octet-stream" }), `${sanitizeFilename(filename)}_${getDateString()}.xlsx`);
};

// =====================================================
// EXPORT TO WORD (DOCX)
// =====================================================
export const exportToWord = (data, filename, title, columns) => {
  if (!data || data.length === 0) {
    alert("Tidak ada data untuk diekspor.");
    return;
  }

  // Header row
  const headerRow = new TableRow({
    children: columns.map((col) =>
      new TableCell({
        children: [new Paragraph({ children: [new TextRun({ text: col.header, bold: true, size: 20 })] })],
        shading: { fill: "0066CC" },
        width: { size: col.width || 2000, type: WidthType.DXA },
      })
    ),
  });

  // Data rows
  const dataRows = data.map((item) =>
    new TableRow({
      children: columns.map((col) =>
        new TableCell({
          children: [
            new Paragraph({
              children: [new TextRun({ text: String(item[col.key] || ""), size: 20 })],
            }),
          ],
          width: { size: col.width || 2000, type: WidthType.DXA },
        })
      ),
    })
  );

  const table = new Table({
    rows: [headerRow, ...dataRows],
    width: { size: 100, type: WidthType.PERCENTAGE },
  });

  const doc = new Document({
    sections: [
      {
        properties: {},
        children: [
          new Paragraph({
            children: [new TextRun({ text: title, bold: true, size: 32, color: "0066CC" })],
            alignment: AlignmentType.CENTER,
            spacing: { after: 200 },
          }),
          new Paragraph({
            children: [new TextRun({ text: `Diekspor pada: ${new Date().toLocaleString("id-ID")}`, size: 20, color: "666666" })],
            alignment: AlignmentType.CENTER,
            spacing: { after: 400 },
          }),
          table,
        ],
      },
    ],
  });

  Packer.toBlob(doc).then((blob) => {
    saveAs(blob, `${sanitizeFilename(filename)}_${getDateString()}.docx`);
  });
};

// =====================================================
// EXPORT TO CSV (Simple, no dependencies beyond file-saver)
// =====================================================
export const exportToCSV = (data, filename) => {
  if (!data || data.length === 0) {
    alert("Tidak ada data untuk diekspor.");
    return;
  }

  const headers = Object.keys(data[0]);
  const rows = data.map((row) =>
    headers.map((h) => {
      const val = row[h];
      if (val === null || val === undefined) return "";
      const str = String(val);
      // Escape quotes and wrap if contains comma, quote, or newline
      if (str.includes(",") || str.includes('"') || str.includes("\n")) {
        return `"${str.replace(/"/g, '""')}"`;
      }
      return str;
    }).join(",")
  );

  const csv = [headers.join(","), ...rows].join("\n");
  // Add BOM for Excel UTF-8 compatibility
  const bom = "\uFEFF";
  saveAs(new Blob([bom + csv], { type: "text/csv;charset=utf-8" }), `${sanitizeFilename(filename)}_${getDateString()}.csv`);
};

// =====================================================
// COLUMN DEFINITIONS PER HALAMAN (untuk Word export)
// =====================================================
export const EXPORT_COLUMNS = {
  berita: [
    { key: "judul", header: "Judul", width: 4000 },
    { key: "kategori", header: "Kategori", width: 2000 },
    { key: "tanggal", header: "Tanggal", width: 2500 },
    { key: "status", header: "Status", width: 2000 },
    { key: "penulis", header: "Penulis", width: 2500 },
    { key: "isi", header: "Isi", width: 6000 },
  ],
  transparansi: [
    { key: "judul", header: "Judul", width: 4000 },
    { key: "kategori", header: "Kategori", width: 2000 },
    { key: "jumlah", header: "Jumlah", width: 3000 },
    { key: "tahun", header: "Tahun", width: 1500 },
    { key: "tanggal", header: "Tanggal", width: 2000 },
    { key: "status", header: "Status", width: 2000 },
    { key: "keterangan", header: "Keterangan", width: 5000 },
  ],
  pengajuan: [
    { key: "nama", header: "Nama", width: 3000 },
    { key: "nik", header: "NIK", width: 2500 },
    { key: "layanan", header: "Layanan", width: 3000 },
    { key: "whatsapp", header: "WhatsApp", width: 2500 },
    { key: "tanggal", header: "Tanggal", width: 2000 },
    { key: "status", header: "Status", width: 2000 },
    { key: "keperluan", header: "Keperluan", width: 4000 },
    { key: "nomorAntrian", header: "No Antrian", width: 2000 },
  ],
  pesan: [
    { key: "nama", header: "Nama", width: 3000 },
    { key: "email", header: "Email", width: 3000 },
    { key: "subjek", header: "Subjek", width: 3500 },
    { key: "pesan", header: "Pesan", width: 5000 },
    { key: "status", header: "Status", width: 2000 },
    { key: "createdAt", header: "Tanggal", width: 2500 },
  ],
  layanan: [
    { key: "nama", header: "Nama Layanan", width: 4000 },
    { key: "kategori", header: "Kategori", width: 2500 },
    { key: "deskripsi", header: "Deskripsi", width: 5000 },
    { key: "syarat", header: "Syarat", width: 4000 },
    { key: "biaya", header: "Biaya", width: 2000 },
    { key: "waktu", header: "Waktu Proses", width: 2500 },
    { key: "status", header: "Status", width: 2000 },
  ],
  perangkatDesa: [
    { key: "nama", header: "Nama", width: 3500 },
    { key: "jabatan", header: "Jabatan", width: 3500 },
    { key: "foto", header: "Foto", width: 2000 },
  ],
  laporan: [
    { key: "judul", header: "Judul Laporan", width: 4000 },
    { key: "kategori", header: "Kategori", width: 2500 },
    { key: "periode", header: "Periode", width: 3000 },
    { key: "tanggal", header: "Tanggal", width: 2000 },
    { key: "status", header: "Status", width: 2000 },
    { key: "deskripsi", header: "Deskripsi", width: 5000 },
  ],
};