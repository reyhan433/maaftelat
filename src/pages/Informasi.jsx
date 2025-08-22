import React from "react";
import "./Informasi.css";

function Informasi() {
  return (
    <div className="informasi-container">
      <h1>My Skills</h1>
      <div className="skills-grid">
        <div className="skill-card">HTML</div>
        <div className="skill-card">CSS</div>
        <div className="skill-card">JavaScript</div>
        <div className="skill-card">React</div>
        <div className="skill-card">Tailwind</div>
      </div>
    </div>
  );
}

export default Informasi;
