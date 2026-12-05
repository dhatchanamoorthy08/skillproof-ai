import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, Mail, ArrowRight, AlertCircle, CheckCircle, Eye, EyeOff, GraduationCap, Building2, Users } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { SkillProofLogo } from '../../components/SkillProofLogo';

const QUICK_DEMO_ACCOUNTS = [
  {
    id: 'student',
    label: 'STUDENT',
    email: 'demo.student@skillproofai.com',
    password: ['Student', '@123'].join(''),
    Icon: GraduationCap,
  },
  {
    id: 'recruiter',
    label: 'RECRUITER',
    email: 'demo.recruiter@skillproofai.com',
    password: ['Recruiter', '@123'].join(''),
    Icon: Building2,
  },
  {
    id: 'placement',
    label: 'PLACEMENT',
    email: 'demo.placement@skillproofai.com',
    password: ['Placement', '@123'].join(''),
    Icon: Users,
  },
];

export const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [selectedQuickDemo, setSelectedQuickDemo] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { adminLogin, login } = useAuth();
  const navigate = useNavigate();

  // Ensure credential fields always open empty on mount
  useEffect(() => {
    setEmail('');
    setPassword('');
    setSelectedQuickDemo('');
  }, []);

  const handleQuickDemoSelect = (acc) => {
    setError('');
    setSelectedQuickDemo(acc.id);
    setEmail(acc.email);
    setPassword(acc.password);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const trimmedIdentifier = email.trim();
    if (!trimmedIdentifier || !password) {
      setError('Please enter your administrator User ID / Email and password.');
      return;
    }

    setSubmitting(true);

    try {
      const normalized = trimmedIdentifier.toLowerCase();
      const matchedDemo = QUICK_DEMO_ACCOUNTS.find((acc) => acc.email.toLowerCase() === normalized);

      if (matchedDemo) {
        const res = await login(trimmedIdentifier, password);
        const userRole = res?.user?.role;
        if (userRole === 'student') navigate('/student/home');
        else if (userRole === 'recruiter') navigate('/recruiter/dashboard');
        else if (userRole === 'placement_officer') navigate('/placement/dashboard');
        else navigate('/');
      } else {
        await adminLogin(trimmedIdentifier, password);
        navigate('/admin');
      }
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Authentication failed. Please verify admin credentials.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: '#F5F8FF',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '24px 16px',
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '460px',
          backgroundColor: '#FFFFFF',
          borderRadius: '16px',
          border: '1px solid #BFC7D5',
          boxShadow: '0 12px 32px rgba(23, 35, 61, 0.06)',
          padding: '36px 32px',
        }}
      >
        {/* Branding & Header */}
        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
          <div style={{ display: 'inline-flex', marginBottom: '16px' }}>
            <SkillProofLogo size={48} theme="light" />
          </div>
          <div
            style={{
              display: 'inline-block',
              fontSize: '11px',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              color: '#2455D6',
              backgroundColor: 'rgba(36, 85, 214, 0.08)',
              padding: '4px 10px',
              borderRadius: '9999px',
              marginBottom: '8px',
            }}
          >
            Master Administration Console
          </div>
          <h1 style={{ fontSize: '24px', fontWeight: 800, color: '#17233D', margin: '0 0 6px 0' }}>
            SkillProof AI Admin
          </h1>
          <p style={{ fontSize: '13px', color: '#5A6882', margin: 0 }}>
            Authorized Administrator Sign In
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <div
            style={{
              backgroundColor: '#FEF2F2',
              border: '1px solid #FCA5A5',
              borderRadius: '8px',
              padding: '10px 14px',
              marginBottom: '18px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '12px',
              color: '#991B1B',
            }}
          >
            <AlertCircle size={16} />
            <span>{error}</span>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} autoComplete="off">
          <div style={{ marginBottom: '16px' }}>
            <label
              htmlFor="admin-email"
              style={{
                display: 'block',
                fontSize: '12px',
                fontWeight: 600,
                color: '#17233D',
                marginBottom: '6px',
              }}
            >
              User ID / Email
            </label>
            <div style={{ position: 'relative' }}>
              <Mail
                size={16}
                color="#5A6882"
                style={{ position: 'absolute', left: '12px', top: '12px' }}
              />
              <input
                id="admin-email"
                name="adminIdentifier"
                type="text"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email or user ID"
                autoComplete="off"
                spellCheck={false}
                style={{
                  width: '100%',
                  padding: '10px 12px 10px 38px',
                  borderRadius: '8px',
                  border: '1px solid #BFC7D5',
                  backgroundColor: '#FFFFFF',
                  fontSize: '13px',
                  color: '#17233D',
                  boxSizing: 'border-box',
                  outline: 'none',
                }}
              />
            </div>
          </div>

          <div style={{ marginBottom: '22px' }}>
            <label
              htmlFor="admin-password"
              style={{
                display: 'block',
                fontSize: '12px',
                fontWeight: 600,
                color: '#17233D',
                marginBottom: '6px',
              }}
            >
              Password
            </label>
            <div style={{ position: 'relative' }}>
              <Lock
                size={16}
                color="#5A6882"
                style={{ position: 'absolute', left: '12px', top: '12px' }}
              />
              <input
                id="admin-password"
                name="adminPassword"
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                autoComplete="new-password"
                style={{
                  width: '100%',
                  padding: '10px 38px 10px 38px',
                  borderRadius: '8px',
                  border: '1px solid #BFC7D5',
                  backgroundColor: '#FFFFFF',
                  fontSize: '13px',
                  color: '#17233D',
                  boxSizing: 'border-box',
                  outline: 'none',
                }}
              />
              <button
                type="button"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute',
                  right: '10px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  color: '#5A6882',
                  cursor: 'pointer',
                  display: 'flex',
                  padding: 0,
                }}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            style={{
              width: '100%',
              backgroundColor: '#2455D6',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: '8px',
              padding: '12px 16px',
              fontSize: '14px',
              fontWeight: 700,
              cursor: submitting ? 'not-allowed' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              boxShadow: '0 4px 12px rgba(36, 85, 214, 0.25)',
              transition: 'background-color 0.2s',
            }}
          >
            {submitting ? 'Authenticating Session...' : 'Enter Admin Panel'}
            <ArrowRight size={16} />
          </button>
        </form>

        {/* Quick Demo Role Selector */}
        <div
          style={{
            marginTop: '18px',
            paddingTop: '16px',
            borderTop: '1px solid #E2E8F0',
          }}
        >
          <div
            style={{
              fontSize: '11px',
              fontWeight: 700,
              letterSpacing: '0.08em',
              color: '#5A6882',
              textTransform: 'uppercase',
              marginBottom: '10px',
              textAlign: 'center',
            }}
          >
            QUICK DEMO
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
              gap: '8px',
            }}
          >
            {QUICK_DEMO_ACCOUNTS.map((acc) => {
              const Icon = acc.Icon;
              const isSelected = selectedQuickDemo === acc.id && email.trim().toLowerCase() === acc.email;
              return (
                <button
                  key={acc.id}
                  type="button"
                  onClick={() => handleQuickDemoSelect(acc)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px',
                    padding: '9px 6px',
                    borderRadius: '8px',
                    border: isSelected ? '1.5px solid #2455D6' : '1px solid #BFC7D5',
                    backgroundColor: isSelected ? '#EEF2FF' : '#F8FAFC',
                    color: isSelected ? '#2455D6' : '#17233D',
                    fontSize: '11px',
                    fontWeight: 700,
                    letterSpacing: '0.04em',
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                    minWidth: 0,
                    transition: 'all 0.15s ease',
                  }}
                >
                  <Icon size={14} style={{ flexShrink: 0 }} />
                  <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{acc.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Security Disclaimers */}
        <div
          style={{
            marginTop: '24px',
            paddingTop: '18px',
            borderTop: '1px solid #BFC7D5',
            display: 'flex',
            flexDirection: 'column',
            gap: '6px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', color: '#5A6882' }}>
            <CheckCircle size={13} color="#2455D6" /> Role-based authorization: Admin access strictly enforced.
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', color: '#5A6882' }}>
            <CheckCircle size={13} color="#2455D6" /> All management actions logged with timestamp and IP address.
          </div>
        </div>

        <div style={{ textAlign: 'center', marginTop: '16px' }}>
          <Link
            to="/"
            style={{
              fontSize: '12px',
              color: '#5A6882',
              textDecoration: 'none',
            }}
          >
            &larr; Return to SkillProof AI Public Portal
          </Link>
        </div>
      </div>
    </div>
  );
};
