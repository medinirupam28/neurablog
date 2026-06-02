import { useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const { login, error, setError, loading } = useAuth();
  const [form, setForm] = useState({ email: '', password: '' });
  const [formError, setFormError] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from?.pathname || '/dashboard';

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFormError(null);
    setError(null);

    const email = form.email.trim();
    const password = form.password;

    if (!email || !password) {
      setFormError('Email and password are required.');
      return;
    }

    const response = await login({ email, password });
    if (response.success) {
      navigate(redirectTo, { replace: true });
    } else {
      setFormError(response.message);
    }
  };

  return (
    <section className="page page-auth">
      <div className="auth-card">
        <div>
          <span className="eyebrow">Log in</span>
          <h1>Access your NeuraBlog workspace</h1>
        </div>
        <form onSubmit={handleSubmit} className="form-card">
          <label>
            Email
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              autoComplete="email"
            />
          </label>
          <label>
            Password
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              required
              autoComplete="current-password"
            />
          </label>
          {(formError || error) && <div className="form-error">{formError || error}</div>}
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign in'}
          </button>
          <p className="form-note">
            New to NeuraBlog? <Link to="/register">Create an account</Link>
          </p>
        </form>
      </div>
    </section>
  );
};

export default Login;
