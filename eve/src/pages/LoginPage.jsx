import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Mail, Lock, Zap, ArrowRight, AlertCircle } from 'lucide-react';
import { Button } from '../components/Button';
import { RoleSelector } from '../components/RoleSelector';
import { useAuth } from '../context/AuthContext';
import './AuthPages.css';

const roleCredentials = {
  admin: { email: 'admin@eventsphere.io', password: 'Admin@1234' },
  exhibitor: { email: 'alex@novatech.io', password: 'Exhibitor@1' },
  attendee: { email: 'jordan.mitchell@email.com', password: 'Attendee@1' },
};

export function LoginPage() {
  const navigate = useNavigate();
  const { login, isAuthenticated, role, loading: authLoading } = useAuth();

  const [showPassword, setShowPassword] = useState(false);
  const [selectedRole, setSelectedRole] = useState('attendee');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const [formData, setFormData] = useState({
    email: roleCredentials.attendee.email,
    password: roleCredentials.attendee.password,
    remember: true,
  });

  // Redirect if user is already logged in
  useEffect(() => {
    if (!authLoading && isAuthenticated && role) {
      if (role === 'admin') navigate('/admin', { replace: true });
      else if (role === 'exhibitor') navigate('/exhibitor', { replace: true });
      else navigate('/attendee', { replace: true });
    }
  }, [authLoading, isAuthenticated, role, navigate]);

  const handleRoleChange = (newRole) => {
    setSelectedRole(newRole);
    setError(null);
    const creds = roleCredentials[newRole] || roleCredentials.attendee;
    setFormData((prev) => ({
      ...prev,
      email: creds.email,
      password: creds.password,
    }));
  };

  const handleLoginSubmit = async (email, password) => {
    setIsSubmitting(true);
    setError(null);
    try {
      const user = await login(email, password);
      const targetRole = user.role || selectedRole;
      if (targetRole === 'admin') navigate('/admin', { replace: true });
      else if (targetRole === 'exhibitor') navigate('/exhibitor', { replace: true });
      else navigate('/attendee', { replace: true });
    } catch (err) {
      setError(err.message || 'Login failed. Please check your credentials.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleLoginSubmit(formData.email, formData.password);
  };

  const handleQuickLogin = (roleKey) => {
    const creds = roleCredentials[roleKey];
    if (creds) {
      setSelectedRole(roleKey);
      setFormData((prev) => ({
        ...prev,
        email: creds.email,
        password: creds.password,
      }));
      handleLoginSubmit(creds.email, creds.password);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-bg">
        <div className="auth-orb auth-orb-1" />
        <div className="auth-orb auth-orb-2" />
      </div>

      <div className="auth-container">
        {/* Left Panel */}
        <div className="auth-side-panel">
          <Link to="/" className="auth-logo">
            <div className="auth-logo-icon"><Zap size={20} /></div>
            <span>Event<span className="logo-accent">Sphere</span></span>
          </Link>
          <div className="auth-panel-content">
            <h2 className="auth-panel-title">Welcome back to EventSphere</h2>
            <p className="auth-panel-desc">
              Log in to manage your events, connect with exhibitors, and access your personalized event dashboard.
            </p>
            <div className="auth-panel-features">
              {[
                'Manage events & schedules',
                'Reserve & track booths',
                'Connect with attendees',
                'Access real-time analytics',
              ].map((feat) => (
                <div key={feat} className="auth-panel-feat">
                  <div className="auth-feat-dot" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Form */}
        <div className="auth-form-panel">
          <div className="auth-form-box">
            <div className="auth-form-header">
              <h1 className="auth-form-title">Sign In</h1>
              <p className="auth-form-subtitle">
                Don't have an account?{' '}
                <Link to="/register" className="auth-link">Create one</Link>
              </p>
            </div>

            {/* Inline Error Alert */}
            {error && (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'var(--space-2)',
                  padding: 'var(--space-3)',
                  marginBottom: 'var(--space-4)',
                  backgroundColor: 'rgba(239, 68, 68, 0.15)',
                  border: '1px solid rgba(239, 68, 68, 0.3)',
                  borderRadius: 'var(--radius-md)',
                  color: '#EF4444',
                  fontSize: 'var(--text-sm)',
                }}
              >
                <AlertCircle size={18} style={{ flexShrink: 0 }} />
                <span>{error}</span>
              </div>
            )}

            {/* Role Demo Selector */}
            <div className="auth-role-section">
              <p className="auth-role-label">Sign in as (Autofill Credentials)</p>
              <RoleSelector selected={selectedRole} onChange={handleRoleChange} />
            </div>

            <div className="auth-divider">
              <div className="auth-divider-line" />
              <span>Enter your credentials</span>
              <div className="auth-divider-line" />
            </div>

            <form onSubmit={handleSubmit} className="auth-form">
              {/* Email */}
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <div className="input-icon-wrap">
                  <Mail size={16} className="input-icon" />
                  <input
                    type="email"
                    className="form-input input-with-icon"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) => {
                      setError(null);
                      setFormData({ ...formData, email: e.target.value });
                    }}
                    required
                    id="login-email"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="form-group">
                <label className="form-label">Password</label>
                <div className="input-icon-wrap">
                  <Lock size={16} className="input-icon" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    className="form-input input-with-icon input-with-icon-right"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={(e) => {
                      setError(null);
                      setFormData({ ...formData, password: e.target.value });
                    }}
                    required
                    id="login-password"
                  />
                  <button
                    type="button"
                    className="input-icon-btn"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {/* Remember & Forgot */}
              <div className="auth-remember-row">
                <label className="auth-checkbox-label">
                  <input
                    type="checkbox"
                    className="auth-checkbox"
                    checked={formData.remember}
                    onChange={(e) => setFormData({ ...formData, remember: e.target.checked })}
                    id="remember-me"
                  />
                  <span className="auth-checkbox-custom" />
                  <span>Remember me</span>
                </label>
                <Link to="/forgot-password" className="auth-link auth-forgot-link">
                  Forgot password?
                </Link>
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                fullWidth
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  'Signing In...'
                ) : (
                  <>
                    Sign In to {selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1)} Portal <ArrowRight size={16}/>
                  </>
                )}
              </Button>
            </form>

            <div style={{ marginTop: 'var(--space-4)', paddingTop: 'var(--space-4)', borderTop: '1px solid var(--color-border)', textAlign: 'center' }}>
              <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', marginBottom: 'var(--space-2)' }}>Quick Autofill & Sign In:</p>
              <div style={{ display: 'flex', gap: 'var(--space-2)', justifyContent: 'center' }}>
                <Button size="sm" variant="outline" disabled={isSubmitting} onClick={() => handleQuickLogin('admin')}>Admin</Button>
                <Button size="sm" variant="outline" disabled={isSubmitting} onClick={() => handleQuickLogin('exhibitor')}>Exhibitor</Button>
                <Button size="sm" variant="outline" disabled={isSubmitting} onClick={() => handleQuickLogin('attendee')}>Attendee</Button>
              </div>
            </div>

            <p className="auth-terms" style={{ marginTop: 'var(--space-4)' }}>
              By signing in, you agree to our{' '}
              <a href="#" className="auth-link">Terms of Service</a> and{' '}
              <a href="#" className="auth-link">Privacy Policy</a>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
