import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Home from "../pages/Home.jsx";
import Login from "../pages/Login";
import Signup from "../pages/Signup.jsx";
import Profile from "../pages/Profile";
import Error from "../pages/Error404.jsx";
import Layout from "../Layout/Layout.jsx";
import PrivateRoute from "./PrivateRoute"; // para proteger rutas
import PublicRoute from "./PublicRoute.jsx";

const Rutas = () => {
  return (
    <div>
      <Router>
        <Routes>
          {/* Aqui se cargara el layout principal asi que es ruta padre */}
          <Route path="/" element={<Layout />}>
            <Route
              index
              element={
                <PublicRoute>
                  <Home />
                </PublicRoute>
              }
            />
            <Route path="login" element={<Login />} />
            <Route path="signup" element={<Signup />} />
            <Route
              path="profile"
              element={
                <PrivateRoute>
                  <Profile />
                </PrivateRoute>
              }
            />
            <Route path="*" element={<Error />} />
          </Route>
        </Routes>
      </Router>
    </div>
  );
};

export default Rutas;
