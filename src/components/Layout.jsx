import { NavLink } from "react-router-dom";

function Layout({ children }) {
  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand-section">
          <p className="brand-kicker">Data-Driven Hiring Platform</p>
          <h1>Job Board Pro</h1>
        </div>
        <nav className="main-nav" aria-label="Main navigation">
          <NavLink to="/" end>
            Jobs
          </NavLink>
          <NavLink to="/tracker">Bookmarks</NavLink>
        </nav>
      </header>
      <main>{children}</main>
    </div>
  );
}

export default Layout;
