import React, { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "../styles.css";
import { isActive } from "../helpers/navClass";
import { useAuth } from "../context/AuthContext";
import logoutIcon from "../../public/assets/logout.png";

const Menu = () => {
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 1024);
  const [open, setOpen] = useState(false); // menu mobile
  const { user, logout, loading } = useAuth();
  const navigate = useNavigate();

  // toggle menu
  const toggleMenu = () => setOpen(!open);

  // logout
  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  // detectar pantalla
  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 1024);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  if (loading) return null; // Mientras verifica sesión

  return (
    <nav className="menu-nav">
      {/* --- LOGUEADO --- */}
      {user ? (
        <button onClick={handleLogout} className="link btn-logout">
          <img src={logoutIcon} alt="logout" />
        </button>
      ) : (
        <>
          {/* --- BOTÓN HAMBURGUESA MOBILE --- */}
          {!isDesktop && (
            <button className="btn-menu" onClick={toggleMenu}>
              ☰
            </button>
          )}

          {/* --- CONTENEDOR DEL MENU --- */}
          <div className={`menu-container ${open ? "active" : ""}`}>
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
          </div>
        </>
      )}
    </nav>
  );
};

export default Menu;
