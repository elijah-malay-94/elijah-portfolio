import { useState } from "react";
import logo from "../assets/elia2.png";

export default function Navbar({ dark, setDark }) {
    const [open, setOpen] = useState(false)

    return (
    <nav className="navbar">
      <div className="nav-left">
        <img src={logo} className="nav-logo" />
        <h3>Elijah Malay</h3>
      </div>

      <div className={open ? "nav-links show" : "nav-links"}>
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#projects">Project</a>
        <a href="#skills">Skills</a>
        <a href="#testimonials">Testimonials</a>
        <a href="#contact">Contact</a>
      </div>

      <div className="nav-icons">
        <button className="toggle-btn" onClick={() => setDark(!dark)}>
          {dark ? "☀️" : "🌙"}
        </button>

        <button className="menu-btn" onClick={() => setOpen(!open)}>
          ☰
        </button>
      </div>
    </nav>
  );
}