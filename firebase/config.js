// firebase/config.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyD_PhltrOAvkOWBBUULLe-0EPqxvsEgzJc",
  authDomain: "matholimpiad-b4e44.firebaseapp.com",
  projectId: "matholimpiad-b4e44",
  storageBucket: "matholimpiad-b4e44.firebasestorage.app",
  messagingSenderId: "699175807219",
  appId: "1:699175807219:web:8d55c2fd31acb23b122f86",
  measurementId: "G-74TP1EKFN2"
};
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
