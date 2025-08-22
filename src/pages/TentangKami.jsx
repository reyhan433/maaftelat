import React from "react";
import "../App.css"; // pastikan import CSS

function TentangKami() {
  return (
    <>
      <div className="header">
        <h1>Data Diri</h1>
      </div>

      <div className="container">
        <div className="profile-img">
          <img src="kiel cli.jpg" alt="profile" />
        </div>
        <div className="info">
          <h2>YEHEEZKIEL RAGIL ABDI HAMASIAH</h2>
          <p>Student Athlete</p>
          <p><b>Age:</b> 16</p>
          <p><b>Hobby:</b> Basketball, Playing Guitar</p>
          <p><b>Skill:</b> Belajar Web Development</p>
          <p>
            <b>Instagram:</b>{" "}
            <a
              href="https://www.instagram.com/kkiellrh"
              className="text-blue-500"
              target="_blank"
              rel="noreferrer"
            >
              @kkiellrh
            </a>
          </p>
        </div>
      </div>

      <div className="timeline">
        <h2>Riwayat Pendidikan</h2>
        <div className="timeline-container">
          <div className="timeline-item">
            <h3>TK</h3>
            <p>BOC Kids School</p>
            <span className="date">2013 - 2015</span>
          </div>
          <div className="timeline-item">
            <h3>SD</h3>
            <p>SD Kristen Pelita Kasih</p>
            <span className="date">2015 - 2021</span>
          </div>
          <div className="timeline-item">
            <h3>SMP</h3>
            <p>SMP Kristen Pelita Kasih</p>
            <span className="date">2021 - 2024</span>
          </div>
          <div className="timeline-item">
            <h3>SMK</h3>
            <p>SMK Negeri 8 Malang</p>
            <span className="date">Current</span>
          </div>
        </div>
      </div>
    </>
  );
}

export default TentangKami;
