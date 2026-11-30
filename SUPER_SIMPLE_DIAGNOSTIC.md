# SUPER SIMPLE DIAGNOSTIC - COPY PASTE INI

## 🎯 Cara Paling Cepat (30 detik)

Saat login admin, buka browser console (F12) dan jalankan ini:

### Copy-Paste ke Console:

```javascript
// Simple diagnostic - no imports needed
window.runDiagnostic = async () => {
  try {
    console.log('🔍 Checking all berita...');
    
    // Import Firebase functions
    const { collection, getDocs } = window.firebase.firestore;
    const { db } = await import('/src/firebase.js').catch(() => null);
    
    // Get from window (should be available after login)
    const collectionRef = collection(db || window.db, 'berita');
    const snapshot = await getDocs(collectionRef);
    
    console.log('═══════════════════════════════════════');
    console.log('TOTAL BERITA:', snapshot.size);
    
    const results = [];
    snapshot.forEach(doc => {
      const data = doc.data();
      results.push({
        ID: doc.id.substring(0, 8),
        Judul: data.judul,
        Status: data.status,
        Kategori: data.kategori,
      });
      console.log(`- ${data.judul}: status="${data.status}"`);
    });
    
    console.table(results);
    console.log('═══════════════════════════════════════');
    
    const published = results.filter(r => r.Status === 'Dipublikasikan');
    console.log('PUBLISHED:', published.length);
    console.log('DRAFT:', results.length - published.length);
    
  } catch(e) {
    console.error('ERROR:', e.message);
  }
};

// RUN IT:
runDiagnostic();
```

---

## ❓ JIKA CONSOLE ERROR

### Try This Instead (Simpler):

```javascript
// Check if berita data is in memory
console.log('Checking React state...');
console.log(window);
console.log(document.body.innerHTML.substring(0, 500));
```

---

## 🔴 ALTERNATIVE: Check Firebase Rules

Buka Firebase Console:
1. https://console.firebase.google.com/
2. Project: website-desa-sembon
3. Firestore Database
4. Click "berita" collection
5. **How many documents?** [Answer]
6. **Click newest one**
7. **What's in "status" field?** [Copy exact value]

---

## 📋 WHAT TO REPORT BACK

After running diagnostic, tell me:

```
Total berita: [number]
Published: [number]
Draft: [number]

Status value in Firestore: "???" 
(copy exactly as shown)

Judul: "???"
```

That's it! Then I can diagnose the exact problem. 🔧
