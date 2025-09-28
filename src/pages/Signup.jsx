import React, { useState } from "react";
import { auth, db } from "../firebaseConfig";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { onlyText } from "../helpers/validator";
import {doc, serverTimestamp, setDoc} from "firebase/firestore";//para guardar en Firestore
const Signup = () => {
  const [email, setEmail] = useState("");
  const [birthdate, setBirthdate] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [lastname, setLastname] = useState("");
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  // Calcular fecha máxima permitida (hoy - 15 años)
  const today = new Date();
  today.setFullYear(today.getFullYear() - 15);
  const minAge = today.toISOString().split("T")[0];

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      // 1. creo el usuario
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );
      const user = userCredential.user;

      // 2. actualizo el perfil con su nombre
      await updateProfile(user, {
        displayName: (`${name} ${lastname}`),
      });

      // guardo los datos en firestore.

      await setDoc(doc(db, "USERS", user.uid),{
        UserID: user.uid,
        name,
        lastname,
        birthdate,
        PhotoURL: "", //vacio por que la sube al entrar en la app
        CreatedAt: serverTimestamp() //fecha de creación automática
      });

      //Establezco el mensaje
      setSuccessMsg("User created successfully!");
      setError(""); // limpia error anterior
    } catch (error) {
      if (error.code === "auth/weak-password") {
        setError("Weak password");
      } else if (error.code === "auth/email-already-in-use") {
        setError("Email already in use");
      } else {
        setError(error.message);
      }
      setSuccessMsg(""); // limpio el success anterior
      setTimeout(() => setError(""), 3000); // mensaje se borra solo
    }
  };

  return (
    <form className="form-container form-signup" onSubmit={handleSignup}>
      <h2>Sign Up</h2>
      {/* Name */}
      <input
        name="txt-name"
        type="text"
        placeholder="Name"
        required
        onKeyDown={onlyText}
        onChange={(e) => setName(e.target.value)}
      />
      {/* Lastname */}
      <input
        name="txt-lastname"
        type="text"
        placeholder="Lastname"
        required
        onKeyDown={onlyText}
        onChange={(e) => setLastname(e.target.value)}
      />
      {/* edad */}
      <input
        className="inp-birthdate"
        type="date"
        max={minAge}
        required
        value={birthdate}
        onKeyDown={(e) => e.preventDefault()} // bloquea tecleo manual
        onChange={(e) => {
          setBirthdate(e.target.value);
        }}
      />
      {/* email */}
      <input
        name="txtEmail"
        type="email"
        placeholder="Email"
        required
        onChange={(e) => setEmail(e.target.value)}
      />
      {/* password */}
      <input
        name="txtPassword"
        type="password"
        placeholder="Password"
        required
        onChange={(e) => setPassword(e.target.value)}
      />
      {/* button */}
      <button className="btn-form" type="submit">
        Register
      </button>

      <div className="final-msg">
        <label>Are you already registered?</label>
        <a href="/login">Go to Login</a>
      </div>
      {error && <p className="error-msg">{error}</p>}
      {successMsg && <p className="success-msg">{successMsg}</p>}
    </form>
  );
};

export default Signup;
