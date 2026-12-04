import { Link } from 'react-router-dom';
import {
  ArrowRight, Calendar, Building2, Map, Clock, Search, Zap,
  Settings, Users, Globe, TrendingUp, Star, ChevronRight,
  Play, CheckCircle
} from 'lucide-react';
import { Button } from '../components/Button';
import { SectionHeading } from '../components/SectionHeading';
import { EventCard } from '../components/EventCard';
import { events } from '../data/events';
import { features, stats, testimonials, howItWorks } from '../data/mockData';
import './HomePage.css';

const iconMap = {
  Calendar, Building2, Map, Clock, Search, Zap, Settings, Users, Globe, TrendingUp,
};

export function HomePage() {
  const previewEvents = events.slice(0, 6);

  return (
    <div className="home-page">
      {/* ===== HERO ===== */}
      <section className="hero-section">
        <div className="hero-bg">
          <div className="hero-orb hero-orb-1" />
          <div className="hero-orb hero-orb-2" />
          <div className="hero-orb hero-orb-3" />
          <div className="hero-grid" />
        </div>
        <div className="container hero-container">
          <div className="hero-badge">
            <span className="hero-badge-dot" />
            <span>The Future of Event Management is Here</span>
          </div>
          <h1 className="hero-title">
            Manage World-Class
            <span className="hero-title-highlight"> Events &amp; Expos</span>
            <br />with Confidence
          </h1>
          <p className="hero-description">
            EventSphere brings organizers, exhibitors, and attendees together on one powerful platform. From booth reservations to live schedules — manage everything seamlessly.
          </p>
          <div className="hero-cta-group">
            <Link to="/events">
              <Button variant="primary" size="xl">
                <Calendar size={18} />
                Explore Events
              </Button>
            </Link>
            <Link to="/register">
              <Button variant="outline" size="xl">
                Join EventSphere
                <ArrowRight size={18} />
              </Button>
            </Link>
          </div>
          <div className="hero-stats">
            {stats.map((stat) => {
              const Icon = iconMap[stat.icon] || Globe;
              return (
                <div key={stat.label} className="hero-stat">
                  <div className="hero-stat-icon">
                    <Icon size={16} />
                  </div>
                  <div>
                    <p className="hero-stat-value">{stat.value}</p>
                    <p className="hero-stat-label">{stat.label}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Floating Cards Visual */}
        <div className="hero-visual">
          <div className="hero-card hero-card-1">
            <div className="hc-icon" style={{ background: 'rgba(79,70,229,0.2)', color: '#818CF8' }}>
              <Calendar size={20} />
            </div>
            <div>
              <p className="hc-title">TechExpo 2026</p>
              <p className="hc-sub">Sep 15–17 · Dubai</p>
            </div>
            <span className="hc-badge">Live</span>
          </div>
          <div className="hero-card hero-card-2">
            <div className="hc-icon" style={{ background: 'rgba(6,182,212,0.2)', color: '#22D3EE' }}>
              <Building2 size={20} />
            </div>
            <div>
              <p className="hc-title">500+ Exhibitors</p>
              <p className="hc-sub">Registered & Active</p>
            </div>
          </div>
          <div className="hero-card hero-card-3">
            <div className="hc-icon" style={{ background: 'rgba(16,185,129,0.2)', color: '#34D399' }}>
              <Users size={20} />
            </div>
            <div>
              <p className="hc-title">25,000+ Attendees</p>
              <p className="hc-sub">Expected this year</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FEATURES ===== */}
      <section className="section features-section" id="features">
        <div className="container">
          <SectionHeading
            overline="Platform Capabilities"
            title={`Everything You Need to Run <span class="text-gradient">Exceptional Events</span>`}
            subtitle="A complete toolkit for organizers, exhibitors, and attendees — all in one place."
            centered
          />
          <div className="features-grid">
            {features.map((feature, i) => {
              const Icon = iconMap[feature.icon] || Zap;
              return (
                <div
                  key={feature.id}
                  className="feature-card"
                  style={{ '--feature-color': feature.color, animationDelay: `${i * 0.08}s` }}
                >
                  <div className="feature-icon-wrap">
                    <Icon size={24} />
                  </div>
                  <h3 className="feature-title">{feature.title}</h3>
                  <p className="feature-desc">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section className="section how-section" id="how-it-works">
        <div className="container">
          <SectionHeading
            overline="Platform Roles"
            title={`One Platform, <span class="text-gradient">Three Powerful Roles</span>`}
            subtitle="Whether you're organizing, exhibiting, or attending — EventSphere has a tailored experience for you."
            centered
          />
          <div className="how-grid">
            {howItWorks.map((role, i) => {
              const Icon = iconMap[role.icon] || Settings;
              return (
                <div
                  key={role.role}
                  className="how-card"
                  style={{ '--role-accent': role.color }}
                >
                  <div className="how-card-header">
                    <div className="how-icon-wrap">
                      <Icon size={28} />
                    </div>
                    <div className="how-step-num">{String(i + 1).padStart(2, '0')}</div>
                  </div>
                  <h3 className="how-role">{role.role}</h3>
                  <p className="how-desc">{role.description}</p>
                  <ul className="how-steps">
                    {role.steps.map((step) => (
                      <li key={step} className="how-step">
                        <CheckCircle size={14} />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                  <Link to="/register" className="how-cta">
                    Get Started
                    <ChevronRight size={16} />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== UPCOMING EVENTS ===== */}
      <section className="section events-preview-section" id="events-preview">
        <div className="container">
          <div className="events-preview-header">
            <SectionHeading
              overline="Upcoming Events"
              title={`Discover World-Class <span class="text-gradient">Expos & Events</span>`}
              subtitle="Browse our curated selection of upcoming global events across industries."
            />
            <Link to="/events">
              <Button variant="outline" size="md">
                View All Events
                <ArrowRight size={16} />
              </Button>
            </Link>
          </div>
          <div className="events-preview-grid">
            {previewEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="section testimonials-section">
        <div className="container">
          <SectionHeading
            overline="What People Say"
            title={`Trusted by <span class="text-gradient">Event Professionals</span> Worldwide`}
            centered
          />
          <div className="testimonials-grid">
            {testimonials.map((t) => (
              <div key={t.id} className="testimonial-card">
                <div className="testimonial-stars">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} size={14} fill="#F59E0B" color="#F59E0B" />
                  ))}
                </div>
                <p className="testimonial-text">"{t.text}"</p>
                <div className="testimonial-author">
                  <div className="testimonial-avatar">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <p className="testimonial-name">{t.name}</p>
                    <p className="testimonial-role">{t.role} · {t.company}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA BANNER ===== */}
      <section className="cta-banner-section">
        <div className="container">
          <div className="cta-banner">
            <div className="cta-banner-bg" />
            <div className="cta-banner-content">
              <p className="cta-banner-overline">Ready to Get Started?</p>
              <h2 className="cta-banner-title">
                Join Thousands of Event Professionals
              </h2>
              <p className="cta-banner-desc">
                Whether you're planning a trade show or attending an expo — EventSphere is your all-in-one solution.
              </p>
              <div className="cta-banner-actions">
                <Link to="/register">
                  <Button variant="primary" size="lg">
                    Create Your Account
                    <ArrowRight size={16} />
                  </Button>
                </Link>
                <Link to="/events">
                  <Button variant="ghost" size="lg">
                    Browse Events
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
