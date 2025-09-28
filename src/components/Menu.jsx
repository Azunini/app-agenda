import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import "../styles.css";
import { isActive } from "../helpers/navClass";
import { useAuth } from "../context/AuthContext"; // contexto
import { useNavigate } from "react-router-dom";
import accountIcon from "../../public/assets/account.png";
import logoutIcon from "../../public/assets/logout.png";
const Menu = () => {
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 1024);
  // menu mobile
  const [open, setOpen] = useState(false);
  // obtenemos el usuario, la funcion logout y el estado loading
  const { user, logout, loading } = useAuth();
  const Navigate = useNavigate();
  // toggle menu
  const toggleMenu = () => setOpen(!open);
  // logout
  const handleLogout = async () => {
    await logout(); //ejecuto la funcion de authContext.jsx
    Navigate("/"); //redirige al home
  };

  // detectar pantalla
  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 1024);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  if (loading) {
    // Mientras verifica sesión, no renderizamos nada
    return null;
  }
  return (
    <nav className="menu-nav">
      {/* MENU */}
      <button className="btn-menu" onClick={toggleMenu}>
        ☰
      </button>
      <div className={`menu-container ${open ? "active" : ""}`}>
        {/* Menu logueado */}
        {user ? (
          <>
            {isDesktop ? (
              <>           
                <button onClick={handleLogout} className="link btn-logout">
                  <img src={logoutIcon} alt="logout" />
                </button>
              </>
            ) : (
              <>
                <button onClick={handleLogout} className="nav-link btn-logout">
                 Logout
                </button>
              </>
            )}
          </>
        ) : (
          // menu no logueado
          <>
            <NavLink to="/" className={isActive}>
              Home
            </NavLink>

            {isDesktop ? (
              <div className="dropdown">
                <span>Unite▾</span>
                <div className="dropdown-menu">
                  <NavLink to="/login" className={isActive}>
                    Login
                  </NavLink>
                  <NavLink to="/signup" className={isActive}>
                    Signup
                  </NavLink>
                </div>
              </div>
            ) : (
              <>
                <NavLink to="/login" className={isActive}>
                  Login
                </NavLink>
                <NavLink to="/signup" className={isActive}>
                  Signup
                </NavLink>
              </>
            )}
          </>
        )}
      </div>
    </nav>
  );
};

export default Menu;
