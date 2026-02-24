import React from "react";
import { NavLink } from "react-router-dom";
import Header from "./Header";


function NavBar() {
  return (
    <div>
      <Header />
      <div className="nav-links">
        <NavLink to="/belts" className="nav-item">Belts</NavLink>
        <NavLink to="/shoes" className="nav-item">Shoes</NavLink>
        <NavLink to="/watch" className="nav-item">Watch</NavLink>
      </div>
    </div>
  );
}

export default NavBar;