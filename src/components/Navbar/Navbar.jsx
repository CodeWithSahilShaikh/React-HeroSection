import React from "react";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <img src="./src/assets/logo.png" alt="Lyft logo" className="navbar-logo" />
        <ul className="navbar-menu">
          <li className="navbar-menu-item active">Drivers</li>
          <li className="navbar-menu-item">Why Lyft?</li>
          <li className="navbar-menu-item">Cities</li>
          <li className="navbar-menu-item">Help</li>
        </ul>
      </div>
      <div className="navbar-right">
        <button className="navbar-button navbar-button-outline">Apply to drive</button>
        <a href="#" className="navbar-link">Riders</a>
        <a href="#" className="navbar-link">Log in</a>
      </div>
    </nav>
  );
};

export default Navbar;
