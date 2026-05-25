import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="page-container">
      <div className="hero">
        <h1>FUTURE OF TASK MANAGEMENT</h1>

        <p>
          Securely manage your tasks, boost productivity, and showcase your
          professional portfolio — all in one futuristic MERN platform.
        </p>

        <div className="hero-buttons">
          <Link to="/register">
            <button className="hero-glow-btn">Get Started</button>
          </Link>

          <Link to="/portfolio">
            <button className="hero-outline-btn">View Portfolio</button>
          </Link>
        </div>
      </div>

      <div className="features-grid">
        <div className="feature-card">
          <h3>⚡ Task Management</h3>
          <p>
            Create, organize, update, and track your daily workflow efficiently.
          </p>
        </div>

        <div className="feature-card">
          <h3>🔐 Secure Authentication</h3>
          <p>
            JWT-based authentication ensures secure user access and protection.
          </p>
        </div>

        <div className="feature-card">
          <h3>🌐 Full Stack Deployment</h3>
          <p>
            Live deployed MERN application with frontend, backend, and database.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Home;