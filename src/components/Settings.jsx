import React, { useState, useEffect } from "react";
import { db, storage } from "../firebaseConfig";
import { ref, uploadBytes, getDownloadURL} from "firebase/storage";
import { doc, setDoc, getDoc } from "firebase/firestore";
import { useAuth } from "../context/AuthContext";
import "../setting.css";

const Settings = ({ onProfileUpdate }) => {
  const { user } = useAuth();
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [profileUrl, setProfileUrl] = useState("#");
  const [name, setName] = useState("");
  const [lastname, setLastname] = useState("");
  const [birthdate, setBirthdate] = useState("");

  // Traer datos actuales del usuario al montar
  useEffect(() => {
    const fetchProfile = async () => {
      if (!user) return;
      try {
        const docRef = doc(db, "users", user.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          const data = docSnap.data();
          setProfileUrl(data.profilePhoto || "#");
          setName(data.name || "");
          setLastname(data.lastname || "");
          setBirthdate(data.birthdate || "");
        }
      } catch (err) {
        console.error("Error fetching user data:", err);
      }
    };
    fetchProfile();
  }, [user]);

  // FUNCION PARA GUARDAR IMAGEN
  const handleFileChange = async (e) => {
    //selector de archivos
    const file = e.target.files[0];
    if (!file) return;
    setSelectedFile(file);
    setUploading(true);

    try {
      // Subir archivo a Firebase Storage
      const storageRef = ref(storage, `profileImages/${user.uid}`);
      //subimos el archivo (esto remplaza el anterior si existe)
      await uploadBytes(storageRef, file);

      // Obtener URL pública
      const url = await getDownloadURL(storageRef);

      // Guardar URL en Firestore en USERS -> PhotoUrl
      await setDoc(
        doc(db, "USERS", user.uid),
        { PhotoUrl: url },// agrega el nuevo dato
        { merge: true } //mantiene los datos anteriores de la coleccion
      );
    // actualizar imagen actual
      setProfileUrl(url); 
      if (onProfileUpdate) onProfileUpdate(url);
    } catch (error) {
      console.error("Error uploading profile image:", error);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="settings">
      <h2>Profile Information</h2>
      <p>Name: {name}</p>
      <p>Lastname: {lastname}</p>
      <p>Birthday: {birthdate}</p>

      <input
        type="file"
        accept="image/*"
        id="profileInput"
        style={{ display: "none" }}
        onChange={handleFileChange}
      />

      <img
        className="img-profile"
        src={selectedFile ? URL.createObjectURL(selectedFile) : profileUrl}
        alt="profile image"
        onClick={() => document.getElementById("profileInput").click()}
        style={{ cursor: "pointer" }}
      />

      {uploading && <p>Uploading...</p>}
    </div>
  );
};

export default Settings;
