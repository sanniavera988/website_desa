import { useEffect, useState } from "react";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import { db } from "../firebase";

const EMPTY_FILTERS = [];

// Real-time collection reader. Every screen using this hook receives changes
// made by other users/admins immediately; no local mock data is used.
export function useFirestoreCollection(collectionName, orderField = "createdAt", filters = EMPTY_FILTERS) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const base = collection(db, collectionName);
    const source = query(base, ...filters, ...(orderField ? [orderBy(orderField, "desc")] : []));
    const unsubscribe = onSnapshot(
      source,
      (snapshot) => {
        setData(snapshot.docs.map((item) => ({ id: item.id, ...item.data() })));
        setLoading(false);
        setError("");
      },
      (snapshotError) => {
        console.error(`Gagal memuat ${collectionName}:`, snapshotError);
        setError("Data tidak dapat dimuat dari Firebase.");
        setLoading(false);
      }
    );
    return unsubscribe;
  }, [collectionName, orderField, filters]);

  return { data, loading, error };
}
