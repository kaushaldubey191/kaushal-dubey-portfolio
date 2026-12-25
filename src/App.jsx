import React, { useState } from "react";
import "./App.css";

const skills = [
  "HTML5", "CSS3", "JavaScript", "React",
  "Java", "Python", "PHP", "MySQL", "Git & GitHub"
];

const projects = [
  {
    title: "Tic Tac Toe Game",
    description:
      "A classic two-player Tic Tac Toe game with a modern neon interface",
    tech: "HTML • CSS • JavaScript",
    link: "https://github.com/kaushaldubey191/tic-tac-toe-game.git"
  },
  {
    title: "Hospital Management System",
    description:
      "A project concept for managing patients, appointments, doctors and hospital records.",
    tech: "Java • Servlet • MySQL",
    link: "#"
  },
  {
    title: "Student Grade Calculator",
    description:
      "A simple application to calculate student marks, percentage and grades.",
    tech: "HTML • CSS • JavaScript",
    link: "#"
  }
];

function App() {
  const [darkMode, setDarkMode] = useState(false);
 
  return (
    <div className={`portfolio ${darkMode ? "dark-mode" : ""}`}>
      {/* Navbar */}
      <nav className="navbar">
        <a href="#home" className="logo">
          Kaushal<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
          <a href="#contact" className="nav-btn">Contact Me</a>
          <button
  className="theme-toggle"
  onClick={() => setDarkMode(!darkMode)}
>
  {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
</button>
        </div>
      </nav>

      {/* Home */}
      <section id="home" className="hero section">
        <div className="hero-content">
          <p className="welcome">WELCOME TO MY PORTFOLIO</p>

          <h1>
            Hi, I'm <span>Kaushal Dubey</span>
          </h1>

          <h2>Web Developer & Programmer</h2>

          <p className="hero-description">
            I am a BSc IT student passionate about web development,
            programming and building useful digital projects.
            I enjoy learning new technologies and creating
            responsive websites.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              View My Work
            </a>

            <a href="#contact" className="secondary-btn">
              Contact Me
            </a>
          </div>

          <div className="social-links">
            <a href="https://github.com/" target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
        </div>

        <div className="hero-image">
          <div className="image-circle">
            <img src="/profile.jpg" alt="Kaushal Dubey" />
          </div>
          <div className="image-tag">Web Developer</div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="section about-section">
        <div className="section-heading">
          <p>GET TO KNOW ME</p>
          <h2>About <span>Me</span></h2>
        </div>

        <div className="about-card">
          <h3>Who Am I?</h3>
          <p>
            My name is Kaushal Dubey. I am pursuing a Bachelor
            of Science in Information Technology (BSc IT).
            I am interested in frontend development, software
            development and programming.
          </p>
          <p>
            My goal is to improve my development skills,
            work on real-world projects and grow as a
            professional web developer.
          </p>

          <div className="about-details">
            <p><strong>Name:</strong> Kaushal Dubey</p>
            <p><strong>Degree:</strong> BSc Information Technology</p>
            <p><strong>Role:</strong> Web Developer</p>
            <p><strong>Location:</strong> Surat, Gujarat, India</p>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="section skills-section">
        <div className="section-heading">
          <p>WHAT I WORK WITH</p>
          <h2>My <span>Skills</span></h2>
        </div>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div className="skill-card" key={index}>
              <span className="skill-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3>{skill}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="section projects-section">
        <div className="section-heading">
          <p>MY RECENT WORK</p>
          <h2>My <span>Projects</span></h2>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div className="project-card" key={index}>
              <div className="project-icon">
                0{index + 1}
              </div>

              <h3>{project.title}</h3>
              <p>{project.description}</p>

              <div className="project-tech">
                {project.tech}
              </div>

              <a
  href={project.link}
  className="project-link"
  target="_blank"
  rel="noopener noreferrer"
>
  View on GitHub →
</a>
            </div>
          ))}
        </div>
      </section>

      {/* Education */}
      
{/* Education */}
<section id="education" className="section education-section">

  <div className="section-heading">
    <p>MY ACADEMIC JOURNEY</p>
    <h2>My <span>Education</span></h2>
    <div className="heading-line"></div>
  </div>

  <div className="education-wrapper">

    <div className="education-timeline">
      <div className="timeline-dot"></div>
    </div>

    <div className="education-card">

      <div className="education-top">
        <div className="education-icon">🎓</div>
        <span className="education-badge">Undergraduate</span>
      </div>

      <p className="education-year">2024-2027 – Present</p>

      <h3>Bachelor of Science in Information Technology</h3>

      <h4>Bhagwan Mahavir University</h4>

      <p className="education-location">
        📍 Surat, Gujarat, India
      </p>

      <div className="education-divider"></div>

      <p className="education-description">
        Currently pursuing BSc IT and developing knowledge
        in programming, web development, databases and
        software technologies.
      </p>

      <div className="education-tags">
        <span>Computer Science</span>
        <span>Programming</span>
        <span>Web Development</span>
      </div>

      <div className="education-status">
        <span className="status-dot"></span>
        Currently Studying
      </div>

    </div>
  </div>
</section>


      {/* Contact */}
      <section id="contact" className="section contact-section">
        <div className="section-heading">
          <p>LET'S CONNECT</p>
          <h2>Contact <span>Me</span></h2>
        </div>

        <div className="contact-card">
          <h3>Have a project or opportunity?</h3>
          <p>
            I am open to learning opportunities, internships
            and web development projects.
          </p>

          <a
            href="mailto:your-email@example.com"
            className="primary-btn"
          >
            Send Me an Email
          </a>
        </div>
      </section>

      {/* Footer */}
      {/* Footer */}
<footer className="footer">
  <p>© {new Date().getFullYear()} Kaushal Dubey. All Rights Reserved.</p>

  <div className="footer-socials">
    <a
      href="https://www.linkedin.com/in/kaushal-dubey-232367313/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3BP8B9bZcCQr2ZZCh4wMbVYQ%3D%3D"
      target="_blank"
      rel="noopener noreferrer"
    >
      LinkedIn
    </a>

    <a
      href="https://github.com/YOUR-USERNAME"
      target="_blank"
      rel="noopener noreferrer"
    >
      GitHub
    </a>
  </div>
</footer>

    </div>
  );
}

export default App;
