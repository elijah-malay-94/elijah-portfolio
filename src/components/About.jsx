import React from "react";
import aboutImg from "../assets/elia3.jpg";

export default function About() {
  return (
    <section id="about" className="about-section">
      <h2>About Me</h2>

      <div className="about-content">
        <img src={aboutImg} alt="Elijah Malay" className="about-img" />

        <div className="about-text">
          <p>
            <strong>I'm</strong> a passionate developer with experience across
            front-end and back-end stacks. I enjoy turning ideas into products
            and shipping delightful user experiences.
          </p>
          <p>
            I specialize in <strong>React, Node.js, and modern JavaScript</strong>, 
            building clean, performant, and accessible web solutions.
          </p>
        </div>
      </div>
    </section>
  );
}
