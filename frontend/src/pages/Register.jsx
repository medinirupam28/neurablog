import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const { register, error, setError, loading } = useAuth();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [formError, setFormError] = useState(null);
  const navigate = useNavigate();

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFormError(null);
    setError(null);

    if (!form.name || !form.email || !form.password) {
      setFormError('All fields are required.');
      return;
    }

    const response = await register({ name: form.name, email: form.email, password: form.password });
    if (response.success) {
      navigate('/dashboard', { replace: true });
    } else {
      setFormError(response.message);
    }
  };

  return (
    <section className="page page-auth">
      <div className="auth-card">
        <div>
          <span className="eyebrow">Create account</span>
          <h1>Join NeuraBlog and share your ideas.</h1>
        </div>
        <form onSubmit={handleSubmit} className="form-card">
          <label>
            Name
            <input type="text" name="name" value={form.name} onChange={handleChange} />
          </label>
          <label>
            Email
            <input type="email" name="email" value={form.email} onChange={handleChange} />
          </label>
          <label>
            Password
            <input type="password" name="password" value={form.password} onChange={handleChange} />
          </label>
          {(formError || error) && <div className="form-error">{formError || error}</div>}
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Creating account...' : 'Create account'}
          </button>
          <p className="form-note">
            Already have an account? <Link to="/login">Sign in</Link>
          </p>
        </form>
      </div>
    </section>
  );
};

export default Register;
