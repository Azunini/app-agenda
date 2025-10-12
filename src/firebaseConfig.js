// src/firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth"; // Para login/signup
import { getFirestore } from "firebase/firestore"; // Para base de datos
import { getStorage } from "firebase/storage"; // Para subir archivos

const firebaseConfig = {
  apiKey: "AIzaSyBMqfItLTjAUqot16P52hJA8ihcV-PYB8I",
  authDomain: "app-agenda-fe362.firebaseapp.com",
  projectId: "app-agenda-fe362",
  storageBucket: "app-agenda-fe362.firebasestorage.app",
  messagingSenderId: "519507020455",
  appId: "1:519507020455:web:868fd9f12a153fc7736982",
  measurementId: "G-9WKW2N9DY8",
};

// Inicializa Firebase
const app = initializeApp(firebaseConfig);

// Exporta servicios que quieras usar
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
