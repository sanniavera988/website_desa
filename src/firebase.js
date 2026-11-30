import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

export const firebaseConfig = {
  apiKey: "AIzaSyDxC-Cq9HA7J9ja3IrmLT1VVr6sI4pVcPQ",
  authDomain: "website-desa-sembon.firebaseapp.com",
  projectId: "website-desa-sembon",
  storageBucket: "website-desa-sembon.firebasestorage.app",
  messagingSenderId: "438384268912",
  appId: "1:438384268912:web:a4dc2f4c96cbee76f7c6b5",
  measurementId: "G-DHF5WYL4YX",
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

export { app, auth, db, storage };