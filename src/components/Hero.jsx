import React from "react";
import heroImg from "../assets/elia.png";
import { FaFacebookF, FaLinkedinIn, FaInstagram } from "react-icons/fa";

export default function Hero() {
  return (
    <section id="home" className="hero">
      {/* LEFT TEXT */}
      <div className="hero-content">
        <h1>
          Hi, I'm <span>Elijah Malay</span>
        </h1>
        <p>
          Frontend Developer • Web Developer — building scalable, accessible,
          and maintainable web applications.
        </p>
        <a href="#projects" className="hero-btn">
          View My Work
        </a>
      </div>

      {/* RIGHT IMAGE + SOCIALS */}
      <div className="hero-image-container">
        <img src={heroImg} alt="Elijah Malay" className="hero-img" />

        <div className="hero-socials">
          <a href="https://facebook.com" target="_blank" rel="noreferrer">
            <FaFacebookF />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer">
            <FaLinkedinIn />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer">
            <FaInstagram />
          </a>
        </div>
      </div>
    </section>
  );
}
