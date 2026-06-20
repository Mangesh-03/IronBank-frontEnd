import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Layout.css';

function Layout({ children }) {
  const { email, role, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { path: '/dashboard', label: 'Accounts', icon: '🏦' },
    { path: '/transfer', label: 'Transfer', icon: '↔️' },
    { path: '/deposit-withdraw', label: 'Deposit / Withdraw', icon: '💳' },
  ];

  if (role === 'ADMIN') {
    navItems.push({ path: '/admin', label: 'Admin Panel', icon: '🛡️' });
  }

  const initial = email ? email.charAt(0).toUpperCase() : '?';

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="sidebar-logo">IronBank</div>
        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={location.pathname === item.path ? 'active' : ''}
            >
              <span className="nav-icon">{item.icon}</span>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="sidebar-footer">
          <p>Secured with JWT &amp; audit logging</p>
        </div>
      </aside>

      <div className="main-area">
        <header className="topbar">
          <div className="profile-chip" onClick={() => setMenuOpen(!menuOpen)}>
            <div className="avatar">{initial}</div>
            <div className="profile-text">
              <span className="profile-email">{email}</span>
              <span className="profile-role">{role}</span>
            </div>
            <span className="chevron">▾</span>

            {menuOpen && (
              <div className="profile-dropdown">
                <button onClick={logout}>Logout</button>
              </div>
            )}
          </div>
        </header>

        <main className="page-content">{children}</main>
      </div>
    </div>
  );
}

export default Layout;