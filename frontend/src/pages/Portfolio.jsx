function Portfolio() {
  return (
    <div className="page-container">
      <div className="portfolio-hero">
        <div className="profile-avatar">
          AN
        </div>

        <h1>Aditya Naik</h1>
        <p>Full Stack MERN Developer | Java Enthusiast | Problem Solver</p>
      </div>

      <div className="portfolio-grid">
        <div className="portfolio-section">
          <h2>About Me</h2>
          <p>
            Passionate full stack developer with experience in building
            scalable web and mobile applications using MERN stack, Java,
            Spring Boot, Firebase, and modern frontend technologies.
          </p>
        </div>

        <div className="portfolio-section">
          <h2>Skills</h2>

          <div className="skills-container">
            <span>Java</span>
            <span>Spring Boot</span>
            <span>React JS</span>
            <span>Node JS</span>
            <span>Express JS</span>
            <span>MongoDB</span>
            <span>Firebase</span>
            <span>JavaScript</span>
            <span>HTML</span>
            <span>CSS</span>
            <span>Git</span>
            <span>REST APIs</span>
          </div>
        </div>

        <div className="portfolio-section">
          <h2>Projects</h2>

          <div className="project-card">
            <h3>⚡ Portfolio Task Manager</h3>
            <p>
              Full stack MERN task management application with JWT authentication,
              CRUD task operations, futuristic UI, and live deployment.
            </p>
          </div>

          <div className="project-card">
            <h3>🛒 Grocoli Grocery App</h3>
            <p>
              Android grocery application with Firebase integration, order
              management, cart system, and admin dashboard.
            </p>
          </div>
        </div>

        <div className="portfolio-section">
  <h2>Contact</h2>

  <p>
    Email:{" "}
    <a href="mailto:adityanaik243@gmail.com" target="_blank" rel="noreferrer">
      adityanaik243@gmail.com
    </a>
  </p>

  <p>
    GitHub:{" "}
    <a
      href="https://github.com/adiinaik16"
      target="_blank"
      rel="noreferrer"
    >
      github.com/adiinaik16
    </a>
  </p>

  <p>
    LinkedIn:{" "}
    <a
      href="https://www.linkedin.com/in/aditya-naik-a7a40b313"
      target="_blank"
      rel="noreferrer"
    >
      linkedin.com/in/aditya-naik-a7a40b313
    </a>
  </p>
</div>
      </div>
    </div>
  );
}

export default Portfolio;