import { useEffect, useState } from "react";
import { doc, onSnapshot } from "firebase/firestore";
import { db } from "../firebase";

export function useFirestoreDocument(collectionName, documentId) {
  const [data, setData] = useState(null);
  
  useEffect(() => {
    console.log(`📖 [useFirestoreDocument] Subscribe ke: ${collectionName}/${documentId}`);
    
    const unsubscribe = onSnapshot(
      doc(db, collectionName, documentId),
      (snapshot) => {
        if (snapshot.exists()) {
          console.log(`✅ [useFirestoreDocument] Data diterima dari ${collectionName}/${documentId}:`, snapshot.data());
          setData(snapshot.data());
        } else {
          console.log(`⚠️ [useFirestoreDocument] Dokumen ${collectionName}/${documentId} tidak ditemukan`);
          setData(null);
        }
      },
      (error) => {
        console.error(`❌ [useFirestoreDocument] Error mengakses ${collectionName}/${documentId}:`, error);
      }
    );
    
    return () => {
      console.log(`🔌 [useFirestoreDocument] Unsubscribe dari: ${collectionName}/${documentId}`);
      unsubscribe();
    };
  }, [collectionName, documentId]);
  
  return data;
}
