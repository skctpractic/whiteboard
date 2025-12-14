import React, { useState } from "react";
import { Link } from "react-router-dom";

const HomePage = () => {
  const [active, setActive] = useState("home");

  return (
    <>
      <style>{`
        .homepage-container {
          width: 100%;
          height: 100vh;
          overflow: hidden;
          font-family: 'Segoe UI', sans-serif;
          position: relative;
        }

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

        .nav-links {
          display: flex;
          gap: 30px;
          list-style: none;
          font-size: 18px;
          margin-left: auto;
          margin-right: 50px;
        }

        .nav-links li {
          cursor: pointer;
          transition: 0.3s;
        }

        .nav-links li:hover {
          color: #00eaff;
        }

        .contact-btn {
          font-size: 18px;
          cursor: pointer;
          font-weight: 500;
        }

        .homepage-hero {
          height: 100vh;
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
          transform: translateY(-50%);
          color: white;
          max-width: 650px;
        }

        .hero-content h1 {
          font-size: 60px;
          font-weight: bold;
        }

        .hero-content p {
          font-size: 20px;
          margin-top: 10px;
          line-height: 1.5;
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

          <ul className="nav-links">
            <li onMouseEnter={() => setActive("home")}>Home</li>
            <li onMouseEnter={() => setActive("features")}>Features</li>
            <li onMouseEnter={() => setActive("about")}>About</li>
            <li onMouseEnter={() => setActive("contact")}>Contact</li>
          </ul>

          <div className="contact-btn" onMouseEnter={() => setActive("contact")}>
            Contact
          </div>
        </nav>

        {/* HERO SECTION */}
        <header className="homepage-hero">
          <div className="overlay"></div>

          <div className="hero-content">
            
            {/* HOME SECTION */}
            {active === "home" && (
              <>
                <h1>Collaborate. Create. Succeed.</h1>
                <p>
                  A modern online whiteboard collaboration tool for teams,
                  students, and professionals. Work together anytime, anywhere.
                </p>
                <Link to="/login">
                  <button className="hero-btn">Get Started</button>
                </Link>
              </>
            )}

            {/* FEATURES SECTION */}
            {active === "features" && (
              <>
                <h1>Features</h1>
                <p>
                  • Real-time drawing with teammates <br />
                  • Pen, Pencil, Eraser tools <br />
                  • Shapes just like Miro <br />
                  • Export Whiteboard (PNG / PDF / SVG) <br />
                  • Add & manage collaborators <br />
                  • Create, save & share sessions
                </p>
              </>
            )}

            {/* ABOUT SECTION */}
            {active === "about" && (
              <>
                <h1>About CollabX</h1>
                <p>
                  CollabX is a next-generation online whiteboard that helps
                  teams think visually, brainstorm ideas, and collaborate
                  instantly. Designed for students, developers, designers, and
                  remote teams.
                </p>
              </>
            )}

            {/* CONTACT SECTION */}
            {active === "contact" && (
              <>
                <h1>Contact Us</h1>
                <p>
                  📞 Phone: +91 7810082375 <br />
                  📧 Email: support@collabx.com <br />
                  🌐 Website: www.collabx.com
                </p>
              </>
            )}

          </div>
        </header>

      </div>
    </>
  );
};

export default HomePage;
