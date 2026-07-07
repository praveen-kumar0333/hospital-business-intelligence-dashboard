import { initializeApp } from "firebase/app";
import { 
  getAuth, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  signInWithPopup,
  GoogleAuthProvider,
  User
} from "firebase/auth";
import { 
  getFirestore, 
  collection, 
  doc, 
  getDocs, 
  setDoc, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  where, 
  orderBy, 
  limit, 
  onSnapshot 
} from "firebase/firestore";

// Firebase Configuration from firebase-applet-config.json
const firebaseConfig = {
  apiKey: "AIzaSyBroyG1xxn6s5JKOqQ3CQm-f-YAxLPAo74",
  authDomain: "firm-mile-g8phd.firebaseapp.com",
  projectId: "firm-mile-g8phd",
  storageBucket: "firm-mile-g8phd.firebasestorage.app",
  messagingSenderId: "836809924171",
  appId: "1:836809924171:web:d041610b388fe27d5377ce"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication
export const auth = getAuth(app);

// Initialize Cloud Firestore with custom databaseId if needed
// Note: firebase-applet-config.json specified databaseId as 'ai-studio-59340fa6-cbb7-421c-9727-220d4c5ec87d'
export const db = getFirestore(app, "ai-studio-59340fa6-cbb7-421c-9727-220d4c5ec87d");

export {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  signInWithPopup,
  GoogleAuthProvider,
  collection,
  doc,
  getDocs,
  setDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  onSnapshot
};
export type { User };
