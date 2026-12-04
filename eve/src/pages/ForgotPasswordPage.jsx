import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft, CheckCircle, Zap } from 'lucide-react';
import { Button } from '../components/Button';
import './AuthPages.css';

export function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="forgot-page">
      <div className="auth-bg">
        <div className="auth-orb auth-orb-1" />
        <div className="auth-orb auth-orb-2" />
      </div>

      <div className="forgot-card">
        {/* Logo */}
        <Link to="/" className="forgot-logo">
          <div className="forgot-logo-icon"><Zap size={18} /></div>
          <span>Event<span className="logo-accent">Sphere</span></span>
        </Link>

        {!submitted ? (
          <>
            <div className="forgot-icon">
              <Mail size={28} />
            </div>
            <h1 className="forgot-title">Reset Your Password</h1>
            <p className="forgot-desc">
              Enter the email address associated with your account and we'll send you a password reset link.
            </p>

            <form onSubmit={handleSubmit} className="auth-form">
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <div className="input-icon-wrap">
                  <Mail size={16} className="input-icon" />
                  <input
                    type="email"
                    id="forgot-email"
                    className="form-input input-with-icon"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <Button type="submit" variant="primary" size="lg" fullWidth>
                Send Reset Link
              </Button>
            </form>

            <Link to="/login" className="back-to-login">
              <ArrowLeft size={16} />
              Back to Sign In
            </Link>
          </>
        ) : (
          <div className="forgot-success">
            <div className="success-icon-wrap">
              <CheckCircle size={32} />
            </div>
            <h2 className="success-title">Check Your Email</h2>
            <p className="success-desc">
              If an account exists with <strong>{email}</strong>, a password reset link has been sent. Please check your inbox and spam folder.
            </p>
            <Button
              variant="outline"
              size="md"
              onClick={() => setSubmitted(false)}
              fullWidth
            >
              Try a Different Email
            </Button>
            <Link to="/login" className="back-to-login">
              <ArrowLeft size={16} />
              Back to Sign In
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
