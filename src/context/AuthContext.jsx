// src/context/AuthContext.js

import React, { createContext, useState, useEffect, useContext } from "react";
import { auth } from "../firebaseConfig"; // Importamos la configuración de Firebase
import { onAuthStateChanged, signOut } from "firebase/auth"; // Funciones de autenticación de Firebase

// 1. Creamos el contexto
// El contexto permite compartir información "global" (usuario logueado, logout, etc.) entre componentes
const AuthContext = createContext();

// 2. Provider
// Este componente envuelve a tu app y provee los datos del usuario a los componentes hijos
export const AuthProvider = ({ children }) => {
  // Estado para guardar el usuario actual (o null si no hay)
  const [user, setUser] = useState(null);
  // para redirigir al Home

  // Estado para saber si ya se cargó la sesión (evita mostrar contenido antes de verificar)
  const [loading, setLoading] = useState(true);

  // useEffect que se ejecuta al montar el provider
  useEffect(() => {
    // onAuthStateChanged escucha cambios en la sesión de Firebase
    // Se ejecuta cuando un usuario inicia o cierra sesión
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser); // Actualiza el estado con el usuario actual (o null)
      setLoading(false); // Ya terminó de verificar la sesión
    });

    // Retornamos la función de limpieza para evitar fugas de memoria
    return () => unsubscribe();
  }, []);

  // Función para cerrar sesión
  const logout = async () => {
    await signOut(auth); // Cierra la sesión en Firebase
    setUser(null); // Limpia el estado local
  };

  // 3. Retornamos el Provider
  // value={...} contiene todo lo que queremos compartir con los componentes hijos
  return (
    <AuthContext.Provider value={{ user, loading, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// 4. Hook personalizado para usar el contexto más fácilmente
export const useAuth = () => useContext(AuthContext);

/*
---------------------------------------------------
Explicación de uso:

- `AuthProvider` envuelve tu App (por ejemplo en App.jsx):
  
  <AuthProvider>
    <App />
  </AuthProvider>

- Luego en cualquier componente podés hacer:

  import { useAuth } from "../context/AuthContext";
  const { user, loading, logout } = useAuth();

- `user` → Objeto del usuario logueado, o null si no hay sesión.
- `loading` → true mientras Firebase verifica la sesión.
- `logout` → Función para cerrar sesión.

- Esto permite mostrar/ocultar elementos del menú según si el usuario está logueado, proteger rutas y acceder a su información.
---------------------------------------------------
*/
