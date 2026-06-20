import { Link } from 'react-router-dom';
import './Landing.css';

function Landing() {
  return (
    <div className="landing">
      <nav className="landing-nav">
        <span className="brand-font logo">IronBank</span>
        <div className="nav-links">
          <Link to="/login" className="nav-link-outline">Login</Link>
          <Link to="/register" className="nav-link-filled">Open Account</Link>
        </div>
      </nav>

      <header className="hero">
        <p className="eyebrow">SECURE · MODERN · RELIABLE</p>
        <h1 className="brand-font">Banking built on trust,<br />engineered for security.</h1>
        <p className="hero-sub">
          IronBank protects every transaction with JWT authentication, encrypted
          credentials, and real-time fraud safeguards — so your money moves
          safely, every time.
        </p>
        <div className="hero-cta">
          <Link to="/register" className="btn-gold">Open a free account</Link>
          <Link to="/login" className="btn-outline">Existing customer login</Link>
        </div>
      </header>

      <section className="trust-bar">
        <div><strong>256-bit</strong><span>Encryption Standard</span></div>
        <div><strong>5</strong><span>Layer Fraud Protection</span></div>
        <div><strong>24/7</strong><span>Account Monitoring</span></div>
        <div><strong>100%</strong><span>Audit Logged Activity</span></div>
      </section>

      <section className="features">
        <h2 className="brand-font">Everything a modern bank should be</h2>
        <div className="feature-grid">
          <div className="feature-card">
            <div className="feature-icon">🔐</div>
            <h3>Secure by Design</h3>
            <p>JWT-based authentication, BCrypt password hashing, and brute-force lockout protection on every account.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Instant Transfers</h3>
            <p>Move money between accounts in real time, with atomic transaction guarantees — your balance is always correct.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📋</div>
            <h3>Full Transparency</h3>
            <p>Every login, transfer, and account action is logged and auditable — nothing happens without a trace.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">✉️</div>
            <h3>Verified Identity</h3>
            <p>Email OTP verification ensures every account belongs to a real, verified person before it's active.</p>
          </div>
        </div>
      </section>

      <footer className="landing-footer">
        <span className="brand-font">IronBank</span>
        <p>A secure banking platform — built as a demonstration of production-grade backend security engineering.</p>
      </footer>
    </div>
  );
}

export default Landing;