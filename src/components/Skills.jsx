import React from "react";

export default function Skills() {
  return (
    <section id="skills" className="skills-section">
      <h2>My Skills</h2>
      <p>
        I have strong experience in modern frontend technologies and tools, 
        building clean, responsive, and user-friendly interfaces.
      </p>

      <div className="skill-item">
        <div className="skill-title-row">
          <span>HTML</span>
          <span>95%</span>
        </div>
        <div className="skill-bar">
          <div className="skill-fill skill-1" style={{ width: "95%" }}></div>
        </div>
      </div>

      <div className="skill-item">
        <div className="skill-title-row">
          <span>CSS</span>
          <span>90%</span>
        </div>
        <div className="skill-bar">
          <div className="skill-fill skill-2" style={{ width: "90%" }}></div>
        </div>
      </div>

      <div className="skill-item">
        <div className="skill-title-row">
          <span>JavaScript</span>
          <span>85%</span>
        </div>
        <div className="skill-bar">
          <div className="skill-fill skill-3" style={{ width: "85%" }}></div>
        </div>
      </div>

      <div className="skill-item">
        <div className="skill-title-row">
          <span>React</span>
          <span>80%</span>
        </div>
        <div className="skill-bar">
          <div className="skill-fill skill-4" style={{ width: "80%" }}></div>
        </div>
      </div>

      <div className="skill-item">
        <div className="skill-title-row">
          <span>Git</span>
          <span>80%</span>
        </div>
        <div className="skill-bar">
          <div className="skill-fill skill-7" style={{ width: "80%" }}></div>
        </div>
      </div>

      <div className="skill-item">
        <div className="skill-title-row">
          <span>Node.js</span>
          <span>75%</span>
        </div>
        <div className="skill-bar">
          <div className="skill-fill skill-5" style={{ width: "75%" }}></div>
        </div>
      </div>

      <div className="skill-item">
        <div className="skill-title-row">
          <span>UI/UX Design</span>
          <span>75%</span>
        </div>
        <div className="skill-bar">
          <div className="skill-fill skill-6" style={{ width: "70%" }}></div>
        </div>
      </div>
    </section>
  );
}
