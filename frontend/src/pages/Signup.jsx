import React, { useState, useContext } from 'react';
import { useNavigate, Navigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { register } from '../api/auth';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import { Mail, Lock, User, Phone, AlertCircle, CarFront } from 'lucide-react';

const Signup = () => {
  const { user, login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    role: 'user',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const { name, email, password, confirmPassword, phone, role } = formData;

    if (!name || !email || !password) {
      setError('Please fill in all required fields');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);
    try {
      const res = await register({ name, email, password, phone, role });
      if (res.success) {
        // Auto-login after registration
        await login(email, password);
        navigate('/dashboard');
      } else {
        setError(res.message || 'Registration failed');
      }
    } catch (err) {
      setError(err.message || 'An error occurred during registration');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-visual">
        <div className="auth-visual-content">
          <CarFront size={48} style={{ marginBottom: '1.5rem' }} />
          <h2>Join AutoMarket Today</h2>
          <p>Create an account to browse listings, save favourites, or start selling your vehicles to thousands of potential buyers.</p>
        </div>
      </div>

      <div className="auth-form-side">
        <div className="auth-form-wrapper">
          <h1>Create Account</h1>
          <p className="auth-subtitle">Fill in your details to get started</p>

          {error && (
            <div className="alert alert-error">
              <AlertCircle size={18} />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <Input
              label="Full Name"
              id="signup-name"
              name="name"
              required
              placeholder="John Doe"
              value={formData.name}
              onChange={handleChange}
              icon={User}
            />
            <Input
              label="Email Address"
              id="signup-email"
              name="email"
              type="email"
              required
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              icon={Mail}
            />
            <Input
              label="Phone (optional)"
              id="signup-phone"
              name="phone"
              type="tel"
              placeholder="+1 (555) 000-0000"
              value={formData.phone}
              onChange={handleChange}
              icon={Phone}
            />



            <Input
              label="Password"
              id="signup-password"
              name="password"
              type="password"
              required
              placeholder="Min. 6 characters"
              value={formData.password}
              onChange={handleChange}
              icon={Lock}
            />
            <Input
              label="Confirm Password"
              id="signup-confirm-password"
              name="confirmPassword"
              type="password"
              required
              placeholder="Repeat your password"
              value={formData.confirmPassword}
              onChange={handleChange}
              icon={Lock}
            />

            <Button type="submit" variant="primary" className="w-full" style={{ marginTop: '0.5rem' }} disabled={loading}>
              {loading ? 'Creating Account...' : 'Create Account'}
            </Button>
          </form>

          <div className="auth-footer">
            Already have an account? <Link to="/login">Sign In</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
