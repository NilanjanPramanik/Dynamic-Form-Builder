import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "dynamic-form-builder-28214.firebaseapp.com",
  projectId: "dynamic-form-builder-28214",
  storageBucket: "dynamic-form-builder-28214.firebasestorage.app",
  messagingSenderId: "227809690599",
  appId: "1:227809690599:web:6429a9e5b94e74059f7342"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);