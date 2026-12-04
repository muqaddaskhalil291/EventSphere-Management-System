import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Eye, EyeOff, Mail, Lock, User, Building2, Phone, Briefcase, Zap, AlertCircle,
} from 'lucide-react';
import { Button } from '../components/Button';
import { RoleSelector } from '../components/RoleSelector';
import { useAuth } from '../context/AuthContext';
import './AuthPages.css';

const industries = [
  'Technology', 'Healthcare', 'Finance', 'Manufacturing',
  'Retail', 'Education', 'Energy', 'Media & Entertainment', 'Other',
];

export function RegisterPage() {
  const navigate = useNavigate();
  const { register, isAuthenticated, role, loading: authLoading } = useAuth();

  const [selectedRole, setSelectedRole] = useState('attendee');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    companyName: '',
    industry: '',
    contactNumber: '',
    organization: '',
  });

  // Redirect if user is already logged in
  useEffect(() => {
    if (!authLoading && isAuthenticated && role) {
      if (role === 'admin') navigate('/admin', { replace: true });
      else if (role === 'exhibitor') navigate('/exhibitor', { replace: true });
      else navigate('/attendee', { replace: true });
    }
  }, [authLoading, isAuthenticated, role, navigate]);

  const update = (field, value) => {
    setError(null);
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = {
        name: formData.fullName,
        email: formData.email,
        password: formData.password,
        role: selectedRole === 'exhibitor' ? 'exhibitor' : 'attendee',
        ...(selectedRole === 'exhibitor' ? { companyName: formData.companyName || `${formData.fullName}'s Company` } : {}),
      };

      const user = await register(payload);
      const targetRole = user.role || selectedRole;

      if (targetRole === 'exhibitor') navigate('/exhibitor', { replace: true });
      else navigate('/attendee', { replace: true });
    } catch (err) {
      setError(err.message || 'Registration failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-bg">
        <div className="auth-orb auth-orb-1" />
        <div className="auth-orb auth-orb-2" />
      </div>

      <div className="auth-container auth-container-wide">
        {/* Left Panel */}
        <div className="auth-side-panel">
          <Link to="/" className="auth-logo">
            <div className="auth-logo-icon"><Zap size={20} /></div>
            <span>Event<span className="logo-accent">Sphere</span></span>
          </Link>
          <div className="auth-panel-content">
            <h2 className="auth-panel-title">Join EventSphere Today</h2>
            <p className="auth-panel-desc">
              Create your account and start managing, exhibiting, or attending world-class events across the globe.
            </p>
            <div className="register-role-info">
              <div className="role-info-card" style={{ '--c': '#7C3AED' }}>
                <span className="role-info-dot" />
                <div>
                  <p className="role-info-title">Exhibitor</p>
                  <p className="role-info-desc">Showcase your company</p>
                </div>
              </div>
              <div className="role-info-card" style={{ '--c': '#06B6D4' }}>
                <span className="role-info-dot" />
                <div>
                  <p className="role-info-title">Attendee</p>
                  <p className="role-info-desc">Discover events & sessions</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Form */}
        <div className="auth-form-panel">
          <div className="auth-form-box">
            <div className="auth-form-header">
              <h1 className="auth-form-title">Create Account</h1>
              <p className="auth-form-subtitle">
                Already have an account?{' '}
                <Link to="/login" className="auth-link">Sign in</Link>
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

            {/* Role Selection (Exhibitor & Attendee only) */}
            <div className="auth-role-section">
              <p className="auth-role-label">I am registering as</p>
              <RoleSelector selected={selectedRole} onChange={setSelectedRole} hideAdmin={true} />
            </div>

            <div className="auth-divider">
              <div className="auth-divider-line" />
              <span>Fill in your details</span>
              <div className="auth-divider-line" />
            </div>

            <form onSubmit={handleSubmit} className="auth-form">
              {/* Common Fields */}
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <div className="input-icon-wrap">
                  <User size={16} className="input-icon" />
                  <input
                    type="text"
                    id="reg-fullname"
                    className="form-input input-with-icon"
                    placeholder="John Smith"
                    value={formData.fullName}
                    onChange={(e) => update('fullName', e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Email Address</label>
                <div className="input-icon-wrap">
                  <Mail size={16} className="input-icon" />
                  <input
                    type="email"
                    id="reg-email"
                    className="form-input input-with-icon"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) => update('email', e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-row-2">
                <div className="form-group">
                  <label className="form-label">Password</label>
                  <div className="input-icon-wrap">
                    <Lock size={16} className="input-icon" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      id="reg-password"
                      className="form-input input-with-icon input-with-icon-right"
                      placeholder="••••••••"
                      value={formData.password}
                      onChange={(e) => update('password', e.target.value)}
                      required
                    />
                    <button
                      type="button"
                      className="input-icon-btn"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Confirm Password</label>
                  <div className="input-icon-wrap">
                    <Lock size={16} className="input-icon" />
                    <input
                      type={showConfirm ? 'text' : 'password'}
                      id="reg-confirm"
                      className="form-input input-with-icon input-with-icon-right"
                      placeholder="••••••••"
                      value={formData.confirmPassword}
                      onChange={(e) => update('confirmPassword', e.target.value)}
                      required
                    />
                    <button
                      type="button"
                      className="input-icon-btn"
                      onClick={() => setShowConfirm(!showConfirm)}
                    >
                      {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>
              </div>

              {/* Exhibitor Fields */}
              {selectedRole === 'exhibitor' && (
                <div className="role-fields" key="exhibitor">
                  <div className="role-fields-label">
                    <Building2 size={14} />
                    Exhibitor Details
                  </div>
                  <div className="form-group">
                    <label className="form-label">Company Name</label>
                    <div className="input-icon-wrap">
                      <Building2 size={16} className="input-icon" />
                      <input
                        type="text"
                        id="reg-company"
                        className="form-input input-with-icon"
                        placeholder="Your Company Ltd."
                        value={formData.companyName}
                        onChange={(e) => update('companyName', e.target.value)}
                        required
                      />
                    </div>
                  </div>
                  <div className="form-row-2">
                    <div className="form-group">
                      <label className="form-label">Industry / Category</label>
                      <select
                        id="reg-industry"
                        className="form-select"
                        value={formData.industry}
                        onChange={(e) => update('industry', e.target.value)}
                      >
                        <option value="">Select industry...</option>
                        {industries.map((ind) => (
                          <option key={ind} value={ind}>{ind}</option>
                        ))}
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Contact Number</label>
                      <div className="input-icon-wrap">
                        <Phone size={16} className="input-icon" />
                        <input
                          type="tel"
                          id="reg-phone-ex"
                          className="form-input input-with-icon"
                          placeholder="+1 (555) 000-0000"
                          value={formData.contactNumber}
                          onChange={(e) => update('contactNumber', e.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Attendee Fields */}
              {selectedRole === 'attendee' && (
                <div className="role-fields" key="attendee">
                  <div className="role-fields-label">
                    <Briefcase size={14} />
                    Attendee Details
                  </div>
                  <div className="form-row-2">
                    <div className="form-group">
                      <label className="form-label">Organization / Company</label>
                      <div className="input-icon-wrap">
                        <Building2 size={16} className="input-icon" />
                        <input
                          type="text"
                          id="reg-org"
                          className="form-input input-with-icon"
                          placeholder="Your Organization"
                          value={formData.organization}
                          onChange={(e) => update('organization', e.target.value)}
                        />
                      </div>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Contact Number</label>
                      <div className="input-icon-wrap">
                        <Phone size={16} className="input-icon" />
                        <input
                          type="tel"
                          id="reg-phone-at"
                          className="form-input input-with-icon"
                          placeholder="+1 (555) 000-0000"
                          value={formData.contactNumber}
                          onChange={(e) => update('contactNumber', e.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <Button type="submit" variant="primary" size="lg" fullWidth disabled={isSubmitting}>
                {isSubmitting ? 'Creating Account...' : 'Create My Account'}
              </Button>
            </form>

            <p className="auth-terms">
              By creating an account, you agree to our{' '}
              <a href="#" className="auth-link">Terms of Service</a> and{' '}
              <a href="#" className="auth-link">Privacy Policy</a>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
