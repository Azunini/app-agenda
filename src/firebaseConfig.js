// src/firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";  // Para login/signup
import { getFirestore } from "firebase/firestore"; // Para base de datos
import { getStorage } from "firebase/storage"; // Para subir archivos

const firebaseConfig = {
  apiKey: "AIzaSyDFgahOV-OVM6QBAi7kOjyG-hMyYXcWDFY",
  authDomain: "prueba-1-6cb11.firebaseapp.com",
  projectId: "prueba-1-6cb11",
  storageBucket: "prueba-1-6cb11.firebasestorage.app",
  messagingSenderId: "897847693209",
  appId: "1:897847693209:web:b8812479c2460aade74d08",
  measurementId: "G-6MQFC15CXL"
};

// Inicializa Firebase
const app = initializeApp(firebaseConfig);

// Exporta servicios que quieras usar
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

