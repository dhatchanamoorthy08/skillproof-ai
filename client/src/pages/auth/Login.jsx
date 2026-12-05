import React, { useState, useEffect, useMemo } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { SkillProofLogo } from '../../components/SkillProofLogo';
import {
  Eye,
  EyeOff,
  ArrowRight,
  Mail,
  Lock,
  ShieldAlert,
  CheckCircle2,
} from 'lucide-react';
import { useAuth, RESTRICTION_MESSAGE } from '../../context/AuthContext';

export const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const [inputsUnlocked, setInputsUnlocked] = useState(false);
  const fieldKey = useMemo(() => Math.random().toString(36).slice(2, 8), []);

  const { login, isRestricted } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Ensure credential fields always start empty and unlock only on user interaction to block browser autofill
  useEffect(() => {
    setEmail('');
    setPassword('');
  }, []);

  // Display redirect restriction or post-registration success message if provided
  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    if (location.state?.successMessage) {
      setSuccessMsg(location.state.successMessage);
    }
    if (location.state?.message) {
      setError(location.state.message);
    } else if (searchParams.get('restricted') === 'true') {
      setError(RESTRICTION_MESSAGE);
    }
  }, [location]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    if (isRestricted) {
      setError(RESTRICTION_MESSAGE);
      return;
    }

    const trimmedIdentifier = email.trim();
    if (!trimmedIdentifier || !password) {
      setError('Please enter your User ID / Email and password.');
      return;
    }

    setLoading(true);

    try {
      const data = await login(trimmedIdentifier, password);
      const role = data.user.role;
      if (role === 'admin') {
        navigate('/admin');
      } else if (role === 'student') {
        navigate('/student/home');
      } else if (role === 'recruiter') {
        navigate('/recruiter/dashboard');
      } else if (role === 'placement_officer') {
        navigate('/placement/dashboard');
      } else {
        navigate('/');
      }
    } catch (err) {
      const serverMsg = err.response?.data?.message;
      if (!err.response || err.response.status >= 500) {
        setError(serverMsg || 'Unable to connect to the server. Please try again.');
      } else if (serverMsg) {
        setError(serverMsg);
      } else {
        setError(err.message || RESTRICTION_MESSAGE);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="bg-tech-grid"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#F5F8FF',
        padding: '2rem 1rem',
      }}
    >
      <div
        style={{
          maxWidth: '460px',
          width: '100%',
          padding: '2.75rem 2.5rem',
          boxShadow: '0 20px 40px -15px rgba(23, 35, 61, 0.08)',
          borderRadius: '16px',
          backgroundColor: '#FFFFFF',
          border: '1px solid #BFC7D5',
        }}
      >
        {/* Brand Header */}
        <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
          <div style={{ display: 'inline-flex', marginBottom: '1rem' }}>
            <SkillProofLogo size={46} theme="light" />
          </div>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 800, margin: '0 0 0.35rem', letterSpacing: '-0.025em', color: '#17233D' }}>
            Welcome Back
          </h2>
          <p style={{ color: '#5A6882', fontSize: '0.9rem', margin: 0 }}>
            Sign in to access your SkillProof AI platform
          </p>
        </div>

        {/* Success Notification */}
        {successMsg && (
          <div
            style={{
              padding: '0.9rem 1rem',
              borderRadius: 'var(--radius-md)',
              backgroundColor: '#ECFDF5',
              border: '1px solid #A7F3D0',
              color: '#065F46',
              fontSize: '0.85rem',
              display: 'flex',
              alignItems: 'flex-start',
              gap: '0.6rem',
              marginBottom: '1.5rem',
              fontWeight: 500,
              lineHeight: 1.45,
            }}
          >
            <CheckCircle2 size={18} color="#059669" style={{ flexShrink: 0, marginTop: '2px' }} />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Alert Banner */}
        {error && (
          <div
            style={{
              padding: '0.9rem 1rem',
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'var(--error-light)',
              border: '1px solid var(--error-border)',
              color: 'var(--error)',
              fontSize: '0.85rem',
              display: 'flex',
              alignItems: 'flex-start',
              gap: '0.6rem',
              marginBottom: '1.5rem',
              fontWeight: 500,
              lineHeight: 1.45,
            }}
          >
            <ShieldAlert size={18} color="var(--error)" style={{ flexShrink: 0, marginTop: '2px' }} />
            <span>{error}</span>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleLogin} autoComplete="off">
          <div className="form-group">
            <label htmlFor="login-identifier" className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <Mail size={14} color="var(--text-muted)" /> User ID / Email
            </label>
            <input
              id="login-identifier"
              name={`sp-identifier-${fieldKey}`}
              type="text"
              className="form-control"
              placeholder="Enter your email or user ID"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onFocus={() => setInputsUnlocked(true)}
              onPointerDown={() => setInputsUnlocked(true)}
              onTouchStart={() => setInputsUnlocked(true)}
              readOnly={!inputsUnlocked}
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
              data-lpignore="true"
              data-form-type="other"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="login-password" className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <Lock size={14} color="var(--text-muted)" /> Password
            </label>
            <div style={{ position: 'relative' }}>
              <input
                id="login-password"
                name={`sp-password-${fieldKey}`}
                type={showPassword ? 'text' : 'password'}
                className="form-control"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onFocus={() => setInputsUnlocked(true)}
                onPointerDown={() => setInputsUnlocked(true)}
                onTouchStart={() => setInputsUnlocked(true)}
                readOnly={!inputsUnlocked}
                autoComplete="new-password"
                data-lpignore="true"
                data-form-type="other"
                required
                style={{ paddingRight: '2.5rem' }}
              />
              <button
                type="button"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute',
                  right: '0.75rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  color: 'var(--text-muted)',
                  cursor: 'pointer',
                  display: 'flex',
                }}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: '100%', marginTop: '0.75rem', padding: '0.8rem', fontSize: '0.95rem' }}
            disabled={loading}
          >
            <span>{loading ? 'Authenticating...' : 'Sign In'}</span>
            <ArrowRight size={17} />
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '1.75rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
          Don't have an account yet?{' '}
          <Link to="/register" style={{ fontWeight: 700, color: 'var(--primary)' }}>
            Create an Account
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
