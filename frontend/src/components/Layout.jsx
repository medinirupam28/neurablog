import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Layout = ({ children }) => {
  const { user, logout } = useAuth();

  return (
    <div className="app-shell">
      <header className="app-shell__header">
        <div className="brand">
          <Link to="/" className="brand__logo">
            NeuraBlog
          </Link>
          <p className="brand__tag">AI-powered journal for modern writers.</p>
        </div>

        <nav className="main-nav">
          <NavLink to="/feed" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Blog Feed
          </NavLink>
          <NavLink to="/dashboard" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Dashboard
          </NavLink>
          {user ? (
            <>
              <NavLink to={`/profile/${user._id}`} className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
                Profile
              </NavLink>
              <button type="button" className="btn btn-ghost" onClick={logout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
                Login
              </NavLink>
              <NavLink to="/register" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
                Register
              </NavLink>
            </>
          )}
        </nav>
      </header>

      <main className="page-content">{children}</main>

      <footer className="app-shell__footer">
        <p>Built with React, JWT, and the NeuraBlog API.</p>
      </footer>
    </div>
  );
};

export default Layout;
