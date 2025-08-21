import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyBjtWBu-tAEA0FjPXk5hJkzCY1tknGHVyg",
  authDomain: "react-database-27f00.firebaseapp.com",
  projectId: "react-database-27f00",
  storageBucket: "react-database-27f00.appspot.com", // <-- fix here (remove .firebasestorage.app)
  messagingSenderId: "718579096699",
  appId: "1:718579096699:web:9469bfb8a427b814c4d6de"
};

// ✅ Initialize only ONCE
const app = initializeApp(firebaseConfig);

// ✅ Export services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const googleProvider = new GoogleAuthProvider();
