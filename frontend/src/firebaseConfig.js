import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";
const firebaseConfig = {
  apiKey: "AIzaSyA-E39gngQQEmeZpho4jmw5gREDyJWMnTY",
  authDomain: "paf28-9ff34.firebaseapp.com",
  projectId: "paf28-9ff34",
  storageBucket: "paf28-9ff34.appspot.com",
  messagingSenderId: "991340399768",
  appId: "1:991340399768:web:593df6212b5fca5ec5d4ed"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);
