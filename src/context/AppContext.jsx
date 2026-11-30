import { useState, useEffect } from 'react';
import { db, storage } from '../firebase';
import {
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  collection,
  onSnapshot,
  query,
  orderBy
} from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';
import { AppContext } from './AppContextDefinition';

// Default Data
const DEFAULT_DATA = {
  profil: {
    namaDesa: 'Desa Sembon',
    kecamatan: 'Kecamatan Sembon',
    kabupaten: 'Kabupaten Tulungagung',
    provinsi: 'Jawa Timur',
    kodePos: '66284',
    alamat: 'Jl. Raya Desa Sembon, Tulungagung',
    telepon: '0355-XXXXXX',
    email: 'desasembon@gmail.com',
    website: 'www.desasembon.go.id',
    kepalaDesa: 'H. Ahmad Suprianto',
    jabatan: 'Kepala Desa',
    luasWilayah: '4,25 km²',
    jumlahDusun: '4',
    jumlahRW: '8',
    jumlahRT: '24',
    jumlahPenduduk: '5.240',
    jumlahKK: '1.680',
    sejarah: 'Desa Sembon merupakan desa yang terus berkembang dengan semangat kebersamaan masyarakat dan pelayanan pemerintahan yang transparan.',
    visi: 'Mewujudkan Desa Sembon yang maju, sejahtera, dan berkeadilan',
    misi: 'Meningkatkan pelayanan publik dan pemberdayaan masyarakat',
  },
  websiteContent: {
    hero_subtitle: 'Desa Sembon - Desa yang Maju dan Sejahtera',
    hero_description: 'Kami adalah desa yang terus berkembang dengan semangat kebersamaan masyarakat dan pelayanan pemerintahan yang transparan.',
    stats_title: 'Desa Sembon dalam Angka',
    stats_subtitle: 'Informasi singkat mengenai kondisi dan jumlah penduduk Desa Sembon.',
    tentang_desa_title: 'Mengenal Lebih Dekat Desa Sembon',
    tentang_desa_description: 'Desa Sembon merupakan desa yang terus berkembang dengan semangat kebersamaan masyarakat dan pelayanan pemerintahan yang transparan.',
    tentang_desa_image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=800&q=80',
    layanan_title: 'Layanan Desa',
    layanan_subtitle: 'Akses berbagai layanan administrasi Desa Sembon',
    // Footer fields
    footer_brand_tagline: 'Media informasi, komunikasi, & pelayanan masyarakat Desa Sembon.',
    footer_address: 'Kantor Desa Sembon, Kec. Sembon, Kab. Tulungagung',
    footer_phone: '(0355) 123456',
    footer_email: 'desasembon@gmail.com',
    footer_copyright: 'Pemerintah Desa Sembon. Semua Hak Dilindungi.',
    footer_credit: 'Website Desa Sembon',
  },
  berita: [
    {
      id: 1,
      judul: 'Rapat Koordinasi Pemerintah Desa Sembon',
      kategori: 'Pemerintahan',
      isi: 'Pemerintah Desa Sembon mengadakan rapat koordinasi untuk membahas program kerja dan pembangunan desa tahun ini.',
      gambar: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80',
      tanggal: '25 Agustus 2026',
      status: 'Dipublikasikan',
    },
    {
      id: 2,
      judul: 'Program Pemberdayaan Masyarakat Desa Sembon',
      kategori: 'Program',
      isi: 'Desa Sembon meluncurkan program pemberdayaan masyarakat untuk meningkatkan keterampilan dan ekonomi warga.',
      gambar: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80',
      tanggal: '20 Agustus 2026',
      status: 'Dipublikasikan',
    },
    {
      id: 3,
      judul: 'Kegiatan Gotong Royong Kebersihan Lingkungan',
      kategori: 'Kegiatan',
      isi: 'Masyarakat Desa Sembon secara aktif melakukan gotong royong untuk menjaga kebersihan lingkungan desa.',
      gambar: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80',
      tanggal: '15 Agustus 2026',
      status: 'Dipublikasikan',
    },
    {
      id: 4,
      judul: 'Pelatihan Keterampilan UMKM Untuk Wanita Desa',
      kategori: 'Program',
      isi: 'Desa Sembon mengadakan pelatihan keterampilan UMKM khusus untuk wanita pengusaha lokal dalam meningkatkan produk berkualitas.',
      gambar: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80',
      tanggal: '10 Agustus 2026',
      status: 'Dipublikasikan',
    },
    {
      id: 5,
      judul: 'Renovasi Jalan Utama Menuju Selesai',
      kategori: 'Pembangunan',
      isi: 'Proyek renovasi jalan utama Desa Sembon telah mencapai 90 persen penyelesaian dan diharapkan dapat sepenuhnya selesai bulan depan.',
      gambar: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80',
      tanggal: '5 Agustus 2026',
      status: 'Dipublikasikan',
    },
    {
      id: 6,
      judul: 'Sosialisasi Program Kesehatan Desa Tahun 2026',
      kategori: 'Kesehatan',
      isi: 'Tim kesehatan desa mengadakan sosialisasi program kesehatan gratis untuk semua lapisan masyarakat Desa Sembon.',
      gambar: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80',
      tanggal: '1 Agustus 2026',
      status: 'Dipublikasikan',
    },
  ],
  layanan: [
    {
      id: 1,
      nama: 'Surat Keterangan Domisili',
      kategori: 'Surat Keterangan',
      deskripsi: 'Surat keterangan tempat tinggal untuk keperluan administrasi',
      syarat: 'KTP, KK, Surat dari RT/RW',
      biaya: 'Gratis',
      waktu: '1 hari kerja',
      status: 'Aktif',
    },
    {
      id: 2,
      nama: 'Surat Keterangan Usaha',
      kategori: 'Surat Keterangan',
      deskripsi: 'Surat keterangan usaha untuk izin dan perizinan usaha',
      syarat: 'KTP, Surat dari RT/RW',
      biaya: 'Gratis',
      waktu: '1 hari kerja',
      status: 'Aktif',
    },
    {
      id: 3,
      nama: 'Surat Keterangan Tidak Mampu',
      kategori: 'Surat Keterangan',
      deskripsi: 'Surat keterangan tidak mampu ekonomi untuk bantuan sosial',
      syarat: 'KTP, KK, Surat dari RT/RW',
      biaya: 'Gratis',
      waktu: '1-2 hari kerja',
      status: 'Aktif',
    },
    {
      id: 4,
      nama: 'Surat Pengantar KK / KTP',
      kategori: 'Surat Pengantar',
      deskripsi: 'Surat pengantar pembuatan Kartu Keluarga dan KTP',
      syarat: 'KTP, KK, Akte Kelahiran/Nikah',
      biaya: 'Gratis',
      waktu: '1 hari kerja',
      status: 'Aktif',
    },
    {
      id: 5,
      nama: 'Keterangan Lahir / Kematian',
      kategori: 'Surat Keterangan',
      deskripsi: 'Surat keterangan kelahiran dan kematian warga desa',
      syarat: 'KTP, KK, Bukti Lahir/Kematian (RS/Dukcapil)',
      biaya: 'Gratis',
      waktu: '1 hari kerja',
      status: 'Aktif',
    },
    {
      id: 6,
      nama: 'Surat Pengantar SKCK',
      kategori: 'Surat Pengantar',
      deskripsi: 'Surat pengantar pembuatan Surat Keterangan Catatan Kepolisian',
      syarat: 'KTP, KK, Foto 3x4, Surat Keterangan Kelurahan',
      biaya: 'Gratis',
      waktu: '2-3 hari kerja',
      status: 'Aktif',
    }
  ],
  transparansi: [
    {
      id: 1,
      judul: 'Pendapatan Desa Tahun 2026',
      kategori: 'Pendapatan',
      jumlah: 'Rp 1.250.000.000',
      tahun: 2026,
      keterangan: 'Total pendapatan desa dari berbagai sumber',
      status: 'Dipublikasikan',
    },
    {
      id: 2,
      judul: 'Belanja Desa Tahun 2026',
      kategori: 'Belanja',
      jumlah: 'Rp 1.100.000.000',
      tahun: 2026,
      keterangan: 'Total belanja desa untuk operasional dan pembangunan',
      status: 'Dipublikasikan',
    },
    {
      id: 3,
      judul: 'Program Pembangunan Desa 2026',
      kategori: 'Pembangunan',
      jumlah: 'Rp 600.000.000',
      tahun: 2026,
      keterangan: 'Alokasi dana untuk program pembangunan infrastruktur desa',
      status: 'Dipublikasikan',
    },
  ],
};

// Provider Component
export function AppProvider({ children }) {
  // Initialize state from localStorage to avoid setState in effect
  const [data, setData] = useState(() => {
    const savedData = localStorage.getItem('desaSembonData');
    if (savedData) {
      try {
        return JSON.parse(savedData);
      } catch (error) {
        console.error('Error loading data:', error);
      }
    }
    return DEFAULT_DATA;
  });

  // Save ke LocalStorage setiap kali data berubah
  useEffect(() => {
    localStorage.setItem('desaSembonData', JSON.stringify(data));
  }, [data]);

  // =====================================================
  // REAL-TIME SYNC: Listen to Firestore changes for berita
  // =====================================================
  useEffect(() => {
    console.log('🔄 Starting real-time listener for berita collection...');
    const beritaRef = collection(db, 'berita');
    const q = query(beritaRef, orderBy('createdAt', 'desc'));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      console.log('📥 [onSnapshot] Received snapshot:', snapshot.docs.length, 'documents');
      const firestoreBerita = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data()
      }));
      console.log('📥 [onSnapshot] Parsed berita:', firestoreBerita.map(b => ({ id: b.id, judul: b.judul, gambar: b.gambar ? 'ADA' : 'TIDAK ADA' })));
      
      // Only update if data is different (prevent infinite loops)
      setData(prev => {
        // Compare by checking if lengths differ or items have different data
        const prevBerita = prev.berita || [];
        if (prevBerita.length !== firestoreBerita.length) {
          console.log('📥 [onSnapshot] Count changed:', prevBerita.length, '->', firestoreBerita.length);
          return { ...prev, berita: firestoreBerita };
        }
        
        // Check for content differences
        const hasChanges = firestoreBerita.some((fb, idx) => {
          const pb = prevBerita[idx];
          return !pb || fb.judul !== pb.judul || fb.status !== pb.status || fb.tanggal !== pb.tanggal || fb.gambar !== pb.gambar;
        });
        
        if (hasChanges) {
          console.log('📥 [onSnapshot] Content changed, updating context');
          return { ...prev, berita: firestoreBerita };
        }
        
        console.log('📥 [onSnapshot] No changes detected');
        return prev;
      });
    }, (error) => {
      console.error('❌ [onSnapshot] Error listening to berita:', error);
    });

    return () => {
      console.log('🔄 Cleaning up real-time listener for berita');
      unsubscribe();
    };
  }, []);

  // =====================================================
  // REAL-TIME SYNC: Listen to Firestore changes for profil
  // =====================================================
  useEffect(() => {
    console.log('🔄 Starting real-time listener for profil...');
    const profilRef = doc(db, 'pengaturan', 'profilDesa');
    
    const unsubscribe = onSnapshot(profilRef, (snapshot) => {
      if (snapshot.exists()) {
        const firestoreProfil = snapshot.data();
        console.log('📥 Firestore profil changed:', firestoreProfil);
        setData(prev => {
          // Only update if different
          const prevProfil = prev.profil || {};
          const hasChanges = Object.keys(firestoreProfil).some(key => {
            if (key === 'updatedAt') return false; // Ignore timestamp changes
            return prevProfil[key] !== firestoreProfil[key];
          });
          
          if (hasChanges) {
            console.log('📥 Firestore profil content changed, updating context');
            return { ...prev, profil: { ...prevProfil, ...firestoreProfil } };
          }
          return prev;
        });
      }
    }, (error) => {
      console.error('❌ Error listening to profil:', error);
    });

    return () => {
      console.log('🔄 Cleaning up real-time listener for profil');
      unsubscribe();
    };
  }, []);

  // =====================================================
  // REAL-TIME SYNC: Listen to Firestore changes for websiteContent
  // =====================================================
  useEffect(() => {
    console.log('🔄 Starting real-time listener for websiteContent...');
    const contentRef = doc(db, 'pengaturan', 'websiteContent');
    
    const unsubscribe = onSnapshot(contentRef, (snapshot) => {
      if (snapshot.exists()) {
        const firestoreContent = snapshot.data();
        console.log('📥 Firestore websiteContent changed:', firestoreContent);
        setData(prev => {
          // Only update if different
          const prevContent = prev.websiteContent || {};
          const hasChanges = Object.keys(firestoreContent).some(key => {
            if (key === 'updatedAt') return false; // Ignore timestamp changes
            return prevContent[key] !== firestoreContent[key];
          });
          
          if (hasChanges) {
            console.log('📥 Firestore websiteContent changed, updating context');
            return { ...prev, websiteContent: { ...prevContent, ...firestoreContent } };
          }
          return prev;
        });
      }
    }, (error) => {
      console.error('❌ Error listening to websiteContent:', error);
    });

    return () => {
      console.log('🔄 Cleaning up real-time listener for websiteContent');
      unsubscribe();
    };
  }, []);

  // PROFIL
  const updateProfil = (newProfil) => {
    setData(prev => ({ ...prev, profil: newProfil }));
  };

  // WEBSITE CONTENT
  const updateWebsiteContent = (newContent) => {
    setData(prev => ({ ...prev, websiteContent: newContent }));
  };

  // BERITA
  const addBerita = async (berita, imageFile = null) => {
    console.log('📥 [addBerita] Called with:', { hasImage: !!imageFile, imageSize: imageFile?.size, imageType: imageFile?.type });
    let gambarUrl = '';
    
    // 1. Upload gambar ke Firebase Storage DULU (jika ada)
    if (imageFile) {
      try {
        const filename = `berita/${Date.now()}_${imageFile.name}`;
        const storageRef = ref(storage, filename);
        console.log('📤 [addBerita] Uploading to Storage:', filename);
        const uploadResult = await uploadBytes(storageRef, imageFile);
        console.log('✅ [addBerita] Upload bytes success:', uploadResult.metadata.fullPath);
        gambarUrl = await getDownloadURL(storageRef);
        console.log('✅ [addBerita] Gambar diupload ke Storage:', gambarUrl);
      } catch (error) {
        console.error('❌ [addBerita] Error upload gambar:', error);
        // More specific error messages
        if (error.code === 'storage/unauthorized' || error.code === 'storage/permission-denied') {
          throw new Error('PERMISSION_DENIED: Firebase Storage rules menolak upload. Cek rules di Firebase Console > Storage > Rules. Pastikan allow write pada folder berita/.', { cause: error });
        }
        if (error.code === 'storage/canceled') {
          throw new Error('UPLOAD_CANCELED: Upload dibatalkan.', { cause: error });
        }
        if (error.code === 'storage/quota-exceeded') {
          throw new Error('QUOTA_EXCEEDED: Storage penuh.', { cause: error });
        }
        throw new Error('Gagal mengupload gambar: ' + error.message, { cause: error });
      }
    }

    // 2. Simpan ke Firestore SEKALI dengan URL gambar (atomic)
    try {
      console.log('📤 [addBerita] Saving to Firestore:', { hasGambar: !!gambarUrl, gambarUrl });
      const docRef = await addDoc(collection(db, 'berita'), {
        ...berita,
        gambar: gambarUrl,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });
      console.log('✅ [addBerita] Berita disimpan ke Firestore dengan ID:', docRef.id, 'gambar:', gambarUrl);
    } catch (error) {
      console.error('❌ [addBerita] Error menyimpan berita ke Firestore:', error);
      // DEBUG: Log full error object
      console.error('🔍 [addBerita] Full error:', {
        code: error?.code,
        message: error?.message,
        name: error?.name,
        stack: error?.stack,
        cause: error?.cause
      });
      // Rollback: hapus gambar dari Storage jika gagal simpan Firestore
      if (gambarUrl) {
        try {
          const imageRef = ref(storage, gambarUrl);
          await deleteObject(imageRef);
        } catch (rollbackError) {
          console.error('❌ [addBerita] Rollback gagal:', rollbackError);
        }
      }
      // More specific error messages
      if (error.code === 'permission-denied' || error.code === 'PERMISSION_DENIED') {
        throw new Error('PERMISSION_DENIED: Firestore rules menolak write. Cek rules di Firebase Console.', { cause: error });
      }
      if (error.code === 'unauthenticated' || error.code === 'UNAUTHENTICATED') {
        throw new Error('UNAUTHENTICATED: Sesi login habis. Login ulang.', { cause: error });
      }
      throw error;
    }
    // 3. TIDAK update Context manual - biarkan onSnapshot handle sinkronisasi
  };

  const updateBerita = async (id, berita, imageFile = null) => {
    console.log('📥 [updateBerita] Called with:', { id, hasImage: !!imageFile, imageSize: imageFile?.size, imageType: imageFile?.type });
    const updatedBerita = { ...berita, id, updatedAt: new Date().toISOString() };

    // 1. Upload gambar baru ke Firebase Storage DULU (jika ada)
    if (imageFile) {
      try {
        const filename = `berita/${id}/${Date.now()}_${imageFile.name}`;
        const storageRef = ref(storage, filename);
        console.log('📤 [updateBerita] Uploading to Storage:', filename);
        const uploadResult = await uploadBytes(storageRef, imageFile);
        console.log('✅ [updateBerita] Upload bytes success:', uploadResult.metadata.fullPath);
        const gambarUrl = await getDownloadURL(storageRef);
        console.log('✅ [updateBerita] Gambar diupdate ke Storage:', gambarUrl);
        updatedBerita.gambar = gambarUrl;
      } catch (error) {
        console.error('❌ [updateBerita] Error upload gambar:', error);
        // More specific error messages
        if (error.code === 'storage/unauthorized' || error.code === 'storage/permission-denied') {
          throw new Error('PERMISSION_DENIED: Firebase Storage rules menolak upload. Cek rules di Firebase Console > Storage > Rules. Pastikan allow write pada folder berita/.', { cause: error });
        }
        if (error.code === 'storage/canceled') {
          throw new Error('UPLOAD_CANCELED: Upload dibatalkan.', { cause: error });
        }
        if (error.code === 'storage/quota-exceeded') {
          throw new Error('QUOTA_EXCEEDED: Storage penuh.', { cause: error });
        }
        throw new Error('Gagal mengupload gambar: ' + error.message, { cause: error });
      }
    }

    // 2. Update di Firestore SEKALI dengan data lengkap
    try {
      console.log('📤 [updateBerita] Saving to Firestore:', { id, hasGambar: !!updatedBerita.gambar, gambarUrl: updatedBerita.gambar });
      const beritaDoc = doc(db, 'berita', id.toString());
      await updateDoc(beritaDoc, updatedBerita);
      console.log('✅ [updateBerita] Berita diupdate di Firestore:', id, 'gambar:', updatedBerita.gambar);
    } catch (error) {
      console.error('❌ [updateBerita] Error update berita di Firestore:', error);
      // DEBUG: Log full error object
      console.error('🔍 [updateBerita] Full error:', {
        code: error?.code,
        message: error?.message,
        name: error?.name,
        stack: error?.stack,
        cause: error?.cause
      });
      throw error;
    }
    // 3. TIDAK update Context manual - biarkan onSnapshot handle sinkronisasi
  };

  const deleteBerita = async (id) => {
    // 1. Ambil data berita untuk hapus gambar dari Storage (jika ada)
    const beritaToDelete = data.berita?.find(b => b.id === id);
    if (beritaToDelete?.gambar) {
      try {
        // Extract path dari URL Firebase Storage
        const gambarUrl = beritaToDelete.gambar;
        if (gambarUrl.includes('firebasestorage.googleapis.com')) {
          const imageRef = ref(storage, gambarUrl);
          await deleteObject(imageRef);
          console.log('✅ Gambar dihapus dari Storage');
        }
      } catch (error) {
        console.error('❌ Error hapus gambar dari Storage:', error);
        // Lanjutkan hapus berita meski gagal hapus gambar
      }
    }

    // 2. Hapus dari Firestore DULU
    try {
      const beritaDoc = doc(db, 'berita', id.toString());
      await deleteDoc(beritaDoc);
      console.log('✅ Berita dihapus dari Firestore:', id);
    } catch (error) {
      console.error('❌ Error hapus berita dari Firestore:', error);
      throw error;
    }
    // 3. TIDAK hapus dari Context manual - biarkan onSnapshot handle sinkronisasi
  };

  // LAYANAN
  const addLayanan = async (layanan) => {
    const newLayanan = { ...layanan, id: Date.now() };
    
    // 1. Simpan ke Context/LocalStorage
    setData(prev => ({
      ...prev,
      layanan: [...prev.layanan, newLayanan],
    }));
    
    // 2. JUGA simpan ke Firestore
    try {
      await addDoc(collection(db, 'layanan'), newLayanan);
      console.log('✅ Layanan disimpan ke Firestore');
    } catch (error) {
      console.error('❌ Error menyimpan layanan ke Firestore:', error);
    }
  };

  const updateLayanan = async (id, layanan) => {
    const updatedLayanan = { ...layanan, id };
    
    // 1. Update di Context/LocalStorage
    setData(prev => ({
      ...prev,
      layanan: prev.layanan.map(l => l.id === id ? updatedLayanan : l),
    }));
    
    // 2. JUGA update di Firestore
    try {
      const layananDoc = doc(collection(db, 'layanan'), id.toString());
      await updateDoc(layananDoc, updatedLayanan);
      console.log('✅ Layanan diupdate di Firestore');
    } catch (error) {
      console.error('❌ Error update layanan di Firestore:', error);
    }
  };

  const deleteLayanan = async (id) => {
    // 1. Hapus dari Context/LocalStorage
    setData(prev => ({
      ...prev,
      layanan: prev.layanan.filter(l => l.id !== id),
    }));
    
    // 2. JUGA hapus dari Firestore
    try {
      const layananDoc = doc(collection(db, 'layanan'), id.toString());
      await deleteDoc(layananDoc);
      console.log('✅ Layanan dihapus dari Firestore');
    } catch (error) {
      console.error('❌ Error hapus layanan dari Firestore:', error);
    }
  };

  // TRANSPARANSI
  const addTransparansi = async (transparansi) => {
    const newTransparansi = { ...transparansi, id: Date.now() };
    
    // 1. Simpan ke Context/LocalStorage
    setData(prev => ({
      ...prev,
      transparansi: [...prev.transparansi, newTransparansi],
    }));
    
    // 2. JUGA simpan ke Firestore
    try {
      await addDoc(collection(db, 'transparansi'), newTransparansi);
      console.log('✅ Transparansi disimpan ke Firestore');
    } catch (error) {
      console.error('❌ Error menyimpan transparansi ke Firestore:', error);
    }
  };

  const updateTransparansi = async (id, transparansi) => {
    const updatedTransparansi = { ...transparansi, id };
    
    // 1. Update di Context/LocalStorage
    setData(prev => ({
      ...prev,
      transparansi: prev.transparansi.map(t => t.id === id ? updatedTransparansi : t),
    }));
    
    // 2. JUGA update di Firestore
    try {
      const transparansiDoc = doc(collection(db, 'transparansi'), id.toString());
      await updateDoc(transparansiDoc, updatedTransparansi);
      console.log('✅ Transparansi diupdate di Firestore');
    } catch (error) {
      console.error('❌ Error update transparansi di Firestore:', error);
    }
  };

  const deleteTransparansi = async (id) => {
    // 1. Hapus dari Context/LocalStorage
    setData(prev => ({
      ...prev,
      transparansi: prev.transparansi.filter(t => t.id !== id),
    }));
    
    // 2. JUGA hapus dari Firestore
    try {
      const transparansiDoc = doc(collection(db, 'transparansi'), id.toString());
      await deleteDoc(transparansiDoc);
      console.log('✅ Transparansi dihapus dari Firestore');
    } catch (error) {
      console.error('❌ Error hapus transparansi dari Firestore:', error);
    }
  };

  // RESET DATA
  const resetData = () => {
    setData(DEFAULT_DATA);
    localStorage.removeItem('desaSembonData');
  };

  const value = {
    // Data
    data,
    
    // Profil
    profil: data.profil,
    updateProfil,

    // Website Content
    websiteContent: data.websiteContent,
    updateWebsiteContent,

    // Berita
    berita: data.berita,
    addBerita,
    updateBerita,
    deleteBerita,

    // Layanan
    layanan: data.layanan,
    addLayanan,
    updateLayanan,
    deleteLayanan,

    // Transparansi
    transparansi: data.transparansi,
    addTransparansi,
    updateTransparansi,
    deleteTransparansi,

    // Utility
    resetData,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
