import React from "react";
import { Link } from "react-router-dom";

const HomePage = () => {
  return (
    <>
      <style>{`
        /* Overall Page */
        .homepage-container {
          width: 100%;
          height: 100vh; /* full screen */
          overflow: hidden; /* disable scrolling */
          font-family: 'Segoe UI', sans-serif;
          position: relative;
        }

        /* NAVBAR */
        .homepage-navbar {
          width: 100%;
          padding: 20px 60px;
          display: flex;
          align-items: center;
          position: absolute;
          top: 0;
          z-index: 10;
          color: white;
        }

        .logo {
          font-size: 28px;
          font-weight: bold;
        }

        /* Middle menu */
        .nav-links {
          display: flex;
          gap: 30px;
          list-style: none;
          font-size: 18px;
          margin-left: auto;
          margin-right: 50px;
        }

        /* Contact on far right */
        .contact-btn {
          font-size: 18px;
          cursor: pointer;
          font-weight: 500;
        }

        /* HERO SECTION */
        .homepage-hero {
          height: 100vh; /* FULL PAGE */
          background-image: url("https://images.unsplash.com/photo-1551434678-e076c223a692");
          background-size: cover;
          background-position: center;
          position: relative;
        }

        .overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(to right, #6a11cb8b, #2575fc8b);
          backdrop-filter: blur(3px);
        }

        .hero-content {
          position: absolute;
          top: 50%;
          left: 10%;
          transform: translateY(-50%); /* perfect vertical center */
          color: white;
          max-width: 600px;
        }

        .hero-content h1 {
          font-size: 60px;
          font-weight: bold;
        }

        .hero-content p {
          font-size: 20px;
          margin-top: 10px;
        }

        .hero-btn {
          margin-top: 20px;
          padding: 14px 32px;
          font-size: 20px;
          background: #00eaff;
          color: black;
          border: none;
          border-radius: 30px;
          cursor: pointer;
        }

      `}</style>

      <div className="homepage-container">

        {/* NAVBAR */}
        <nav className="homepage-navbar">
          <div className="logo">CollabX</div>

          {/* Middle Menu */}
          <ul className="nav-links">
            <li>Home</li>
            <li>Features</li>
            <li>About</li>
            <li>Contact</li>
          </ul>

          {/* Contact on far right */}
          <div className="contact-btn">Contact</div>
        </nav>

        {/* HERO SECTION ONLY — NO SCROLL DOWN */}
        <header className="homepage-hero">
          <div className="overlay"></div>

          <div className="hero-content">
            <h1>Collaborate. Create. Succeed.</h1>
            <p>
              A modern online whiteboard collaboration tool for teams, students,
              and professionals. Work together anytime, anywhere.
            </p>

            <Link to="/login">
              <button className="hero-btn">Get Started</button>
            </Link>
          </div>
        </header>

      </div>
    </>
  );
};

export default HomePage;
