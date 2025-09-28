import React from "react";
import Menu from "../components/Menu";
import { Outlet } from "react-router-dom";
import '../styles.css'
import logoIcon from '../../public/assets/logo.png'
const Layout = () => {
  return (
    <div>
      <header>
        <img src={logoIcon} alt="" className="logo-img" />
        <Menu />
      </header>

      <main>
        {/* Acá se cargan las páginas dinámicas */}
        <Outlet />
      </main>

      <footer>
        <p>© {new Date().getFullYear()} — Created by <strong>Alexander Zunini</strong></p>
      </footer>
    </div>
  );
};

export default Layout;
