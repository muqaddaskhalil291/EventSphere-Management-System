import { Link } from 'react-router-dom';
import { Zap, Share2, Briefcase, AtSign, Globe2, Mail, Phone, MapPin } from 'lucide-react';
import './Footer.css';

const footerLinks = {
  Platform: [
    { label: 'Home', to: '/' },
    { label: 'Events', to: '/events' },
    { label: 'Exhibitors', to: '/#exhibitors' },
    { label: 'How It Works', to: '/#how-it-works' },
  ],
  'For Organizers': [
    { label: 'Create Event', to: '/register' },
    { label: 'Manage Booth', to: '/register' },
    { label: 'Analytics', to: '/login' },
    { label: 'Documentation', to: '#' },
  ],
  Support: [
    { label: 'Help Center', to: '#' },
    { label: 'Contact Us', to: '/#contact' },
    { label: 'Privacy Policy', to: '#' },
    { label: 'Terms of Service', to: '#' },
  ],
};

const socialLinks = [
  { icon: Share2, label: 'Twitter', href: '#' },
  { icon: Briefcase, label: 'LinkedIn', href: '#' },
  { icon: AtSign, label: 'Instagram', href: '#' },
  { icon: Globe2, label: 'Facebook', href: '#' },
];

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="container">
          <div className="footer-grid">
            {/* Brand Column */}
            <div className="footer-brand">
              <Link to="/" className="footer-logo">
                <div className="footer-logo-icon">
                  <Zap size={18} />
                </div>
                <span className="footer-logo-text">
                  Event<span className="logo-accent">Sphere</span>
                </span>
              </Link>
              <p className="footer-tagline">
                The premier platform for managing world-class events, expos, and exhibitions. Connect organizers, exhibitors, and attendees seamlessly.
              </p>
              <div className="footer-social">
                {socialLinks.map((s) => {
                  const Icon = s.icon;
                  return (
                    <a
                      key={s.label}
                      href={s.href}
                      className="footer-social-link"
                      aria-label={s.label}
                    >
                      <Icon size={16} />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Link Columns */}
            {Object.entries(footerLinks).map(([heading, links]) => (
              <div key={heading} className="footer-links-col">
                <h4 className="footer-col-heading">{heading}</h4>
                <ul className="footer-links-list">
                  {links.map((link) => (
                    <li key={link.label}>
                      <Link to={link.to} className="footer-link">{link.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Contact Column */}
            <div className="footer-contact-col">
              <h4 className="footer-col-heading">Contact</h4>
              <ul className="footer-contact-list">
                <li className="footer-contact-item">
                  <Mail size={14} />
                  <span>hello@eventsphere.io</span>
                </li>
                <li className="footer-contact-item">
                  <Phone size={14} />
                  <span>+1 (555) 000-0000</span>
                </li>
                <li className="footer-contact-item">
                  <MapPin size={14} />
                  <span>Dubai, United Arab Emirates</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-inner">
            <p className="footer-copyright">
              © {new Date().getFullYear()} EventSphere Management System. All rights reserved.
            </p>
            <div className="footer-bottom-links">
              <a href="#" className="footer-bottom-link">Privacy</a>
              <a href="#" className="footer-bottom-link">Terms</a>
              <a href="#" className="footer-bottom-link">Cookies</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
