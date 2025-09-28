import React, { useState } from "react";
import { auth } from "../firebaseConfig";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useAsyncError, useNavigate } from "react-router-dom";
const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  // para redirigir al profile
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      setSuccessMsg("User created successfully!");
      setError(""); // limpia error anterior
      navigate("/profile"); //  lo redirijo a su perfil
    } catch (error) {
      setError(error.message);
    }
    setSuccessMsg(""); // limpio el success anterior
    setTimeout(() => setError(""), 3000); // mensaje se borra solo
  };

  return (
    <form onSubmit={handleLogin} className="form-container form-login">
      <h2>Login</h2>
      <input
        name="txtEmail"
        type="email"
        value={email}
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <input
        name="txtPassword"
        type="password"
        value={password}
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
        required
      />
      <button className="btn-form" type="submit">Login</button>

      <div className="final-msg">
        <label>Not registered?</label>
        <a href="/signup">Create an account</a>
      </div>
      {error && <p className="error-msg">{error}</p>}
      {successMsg && <p className="success-msg">{successMsg}</p>}
    </form>
  );
};

export default Login;
