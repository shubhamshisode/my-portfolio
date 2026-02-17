import React, { useEffect } from "react";
import ScrollReveal from "scrollreveal";
import {
  FaLinkedin,
  FaGithub,
  FaEnvelope,
  FaCode,
  FaServer,
  FaDatabase,
  FaReact,
  FaCertificate,
  FaPython,
  FaChartBar,
  FaExternalLinkAlt,
} from "react-icons/fa";
import "./App.css";

import profileImage from "./assets/img/about.jpg";
import resume from "./assets/img/resume.pdf";


function App() {
  useEffect(() => {
    const sr = ScrollReveal({
      origin: "top",
      distance: "80px",
      duration: 2000,
      reset: true,
    });

    sr.reveal(".home__content", {});
    sr.reveal(".home__img", { delay: 400 });
    sr.reveal(".section-title", {});
    sr.reveal(".card", { interval: 200 });
  }, []);

  return (
    <div className="main-wrapper">
      {/* HEADER */}
      <header className="header">
        <nav className="nav container">
          <h2 className="logo">Shu<span>bham.</span></h2>
          <ul className="nav__menu">
            <li><a href="#home" className="nav__link">Home</a></li>
            <li><a href="#about" className="nav__link">About</a></li>
            <li><a href="#skills" className="nav__link">Skills</a></li>
            <li><a href="#projects" className="nav__link">Projects</a></li>
            <li><a href="#certificates" className="nav__link">Certificates & Internship</a></li>
            <li><a href="#contact" className="nav__link">Contact</a></li>
          </ul>
        </nav>
      </header>

      {/* HOME SECTION */}
      <section id="home" className="home">
        <div className="container home__container">
          <div className="home__content">
            <h3>Hello, It's Me</h3>
            <h1>Shubham Shisode</h1>
            <h3>And I'm a <span>Full Stack Java Developer</span></h3>
            
            <p className="home-description">
              I am a results-driven <strong>Software Developer</strong> specializing in the Java ecosystem. 
              My expertise lies in building secure, scalable backend systems with <strong>Spring Boot</strong> 
              and creating dynamic, responsive user interfaces with <strong>React.js</strong>.
            </p>


            <div className="social-icons">
          <a href="https://linkedin.com/in/shubham-dilip-shisode-b3527a343" target="_blank" rel="noreferrer"><FaLinkedin /></a>
          <a href="https://github.com/shubhamshisode" target="_blank" rel="noreferrer"><FaGithub /></a>
          <a href="mailto:shubhamshisode4@gmail.com"><FaEnvelope /></a>
        </div>
        
        {/* Corrected: Using the imported 'resume' variable and fixed closing tags */}
        <a href={resume} download="Shubham_Shisode_Resume.pdf" className="btn">Download CV</a>
      </div> {/* This closes home__content */}

          <div className="home__img">
            <div className="liquid-shape">
              <img src={profileImage} alt="Shubham Profile" />
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="section bg-alt">
        <h2 className="section-title">About <span>Me</span></h2>
        <div className="container about__container">
          <div className="about__img">
             <img src={profileImage} alt="About Me" />
          </div>
          <div className="about__content">
            <h3>Full Stack Java Developer</h3>
            <p className="about__tech-stack">
              <strong>Full stack Java developer || JDBC || Hibernate || Spring Boot || SQL || MYSQL || MongoDB || C Programming | Basic C# || HTML || Git & GitHub</strong>
            </p>
            <p>
              I am an enthusiastic developer dedicated to creating efficient backend systems and interactive user experiences. 
              I specialize in Java-based technologies and modern frontend frameworks to deliver high-quality software solutions.
            </p>
            <p>
              With a background in <strong>Computer Science and Engineering</strong> from Sant Gadge Baba Amravati University, 
              I have developed a strong analytical mindset. My experience through multiple internships at 
              AICTE, Google, and OctaNet has equipped me with the skills to handle real-world backend workflows and RESTful API design.
            </p>
            <a href="#skills" className="btn">View Skills</a>
          </div>
        </div>
      </section>
      
      {/* CERTIFICATES SECTION */}
      <section id="certificates" className="section bg-alt">
        <h2 className="section-title">My <span>Internship & Certificates</span></h2>
        <div className="container grid">
          <div className="card">
            <FaServer className="card__icon" />
            <h3>Java & Spring Boot</h3>
            <p>Developing secure REST APIs and microservices with Spring Data JPA.</p>
            <div className="percentage">90%</div>
            <a href="#!" className="btn-small">Read More</a>
          </div>

          <div className="card">
            <FaReact className="card__icon" />
            <h3>React.js & UI</h3>
            <p>Building responsive frontends with React hooks and animated components.</p>
            <div className="percentage">85%</div>
            <a href="#!" className="btn-small">Read More</a>
          </div>

          <div className="card">
            <FaDatabase className="card__icon" />
            <h3>Databases</h3>
            <p>Proficient in designing MySQL schemas and MongoDB collections.</p>
            <div className="percentage">80%</div>
            <a href="#!" className="btn-small">Read More</a>
          </div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="section bg-alt">
        <h2 className="section-title">My <span>Projects</span></h2>
        <div className="container grid">
          <div className="project-card card">
            <div className="project-layer">
              <h4>🏦 Bank REST API</h4>
              <p>Full-stack Java app for secure banking operations and transaction management.</p>
              <FaExternalLinkAlt className="proj-icon" />
            </div>
          </div>
          <div className="project-card card">
            <div className="project-layer">
              <h4>🎬 Film Management</h4>
              <p>MongoDB REST API handling CRUD operations for film data in JSON format.</p>
              <FaExternalLinkAlt className="proj-icon" />
            </div>
          </div>
          <div className="project-card card">
            <div className="project-layer">
              <h4>🚗 Used Cars System</h4>
              <p>Full-stack system for car listings and buyer/seller management using MySQL.</p>
              <FaExternalLinkAlt className="proj-icon" />
            </div>
          </div>
          <div className="project-card card">
            <div className="project-layer">
              <h4>🔥 AppFoods</h4>
              <p>Food ordering platform with React frontend and Spring Boot backend integration.</p>
              <FaExternalLinkAlt className="proj-icon" />
            </div>
          </div>
        </div>
      </section>

      {/* CERTIFICATES SECTION */}
      <section id="certificates" className="section">
        <h2 className="section-title">My <span>Internship & Certificates</span></h2>
        <div className="container grid">
          <div className="card">
            <FaCertificate className="card__icon" />
            <h3>Google & AICTE</h3>
            <p>Android Developer Virtual Internship via EduSkills Foundation.</p>
          </div>
          <div className="card">
            <FaPython className="card__icon" />
            <h3>OctaNet Services</h3>
            <p>Python Development internship focusing on core language logic.</p>
          </div>
          <div className="card">
            <FaCode className="card__icon" />
            <h3>CodSoft</h3>
            <p>4-week virtual internship focusing on Java Programming tasks.</p>
          </div>
          <div className="card">
            <FaChartBar className="card__icon" />
            <h3>CodeElevate</h3>
            <p>6-week internship in Python and Data Analytics using Pandas/NumPy.</p>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="section">
        <h2 className="section-title">Contact <span>Me!</span></h2>
        <div className="container contact__container">
          <form className="contact__form">
            <div className="input-group">
              <input type="text" placeholder="First Name" />
              <input type="text" placeholder="Last Name" />
            </div>
            <div className="input-group">
              <input type="number" placeholder="Mob. Number" />
              <input type="email" placeholder="Email Address" />
            </div>
            <textarea placeholder="Your Message" rows="8"></textarea>
            <button type="submit" className="btn">Send Message</button>
          </form>
        </div>
      </section>

      <footer className="footer">
        <p>© 2026 Shubham Shisode | Full Stack Java Developer</p>
      </footer>
    </div>
  );
}

export default App;