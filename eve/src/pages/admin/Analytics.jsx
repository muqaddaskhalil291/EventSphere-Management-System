import { useAdmin } from '../../context/AdminContext';
import { StatsCard } from '../../components/admin/StatsCard';
import { analyticsData } from '../../data/adminData';
import { BarChart, Users, Eye, TrendingUp, Trophy, ArrowUpRight } from 'lucide-react';
import './Analytics.css';

export function Analytics() {
  const { events } = useAdmin();

  return (
    <div className="admin-analytics-page">
      <div>
        <h1 className="admin-page-title">Analytics Dashboard</h1>
        <p className="admin-page-subtitle">Track registration growth, attendee engagement, and booth traffic metrics.</p>
      </div>

      <div className="analytics-stats-grid">
        <StatsCard icon={Users} title="Total Attendees" value={analyticsData.totalAttendees.toLocaleString()} trend={12} variant="primary" />
        <StatsCard icon={TrendingUp} title="Average Engagement" value={`${analyticsData.averageEngagement}%`} trend={4} variant="success" />
        <StatsCard icon={Eye} title="Total Booth Visits" value={analyticsData.totalBoothVisits.toLocaleString()} trend={8} variant="secondary" />
        <StatsCard icon={Trophy} title="Avg Session Attendance" value={analyticsData.averageSessionAttendance} trend={5} variant="warning" />
      </div>

      <div className="analytics-charts-grid">
        {/* Engagement over time chart - SVG style */}
        <div className="analytics-chart-card">
          <h2>Engagement Over Time</h2>
          <div className="svg-chart-container">
            <svg viewBox="0 0 500 200" className="analytics-line-chart">
              <path
                d="M 50,150 L 120,160 L 190,110 L 260,90 L 330,130 L 400,60"
                fill="none"
                stroke="var(--color-primary-light)"
                strokeWidth="3"
              />
              {/* Dots */}
              <circle cx="50" cy="150" r="4" fill="var(--color-accent)" />
              <circle cx="120" cy="160" r="4" fill="var(--color-accent)" />
              <circle cx="190" cy="110" r="4" fill="var(--color-accent)" />
              <circle cx="260" cy="90" r="4" fill="var(--color-accent)" />
              <circle cx="330" cy="130" r="4" fill="var(--color-accent)" />
              <circle cx="400" cy="60" r="4" fill="var(--color-accent)" />
            </svg>
            <div className="chart-labels">
              {analyticsData.engagementOverTime.map((d, i) => (
                <span key={i}>{d.name}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Booth Traffic bar chart - CSS style */}
        <div className="analytics-chart-card">
          <h2>Booth Traffic (Visitors per Expo)</h2>
          <div className="bar-chart-container">
            {analyticsData.boothTraffic.map((b, idx) => {
              const maxVal = Math.max(...analyticsData.boothTraffic.map(item => item.visitors));
              const pct = (b.visitors / maxVal) * 100;
              return (
                <div key={idx} className="bar-item">
                  <div className="bar-wrapper">
                    <div className="bar-fill" style={{ height: `${pct}%` }}>
                      <span className="bar-value">{b.visitors.toLocaleString()}</span>
                    </div>
                  </div>
                  <span className="bar-label">{b.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="analytics-details-grid">
        <div className="analytics-card">
          <h2>Top Performing Booths</h2>
          <div className="table-responsive">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Booth</th>
                  <th>Exhibitor</th>
                  <th>Visitors</th>
                  <th>Engagement</th>
                </tr>
              </thead>
              <tbody>
                {analyticsData.topBooths.map((tb) => (
                  <tr key={tb.id}>
                    <td>{tb.number}</td>
                    <td className="bold-text">{tb.exhibitor}</td>
                    <td>{tb.visitors.toLocaleString()}</td>
                    <td>
                      <span className="engagement-cell">
                        {tb.engagement}% <ArrowUpRight size={12} className="trend-up-icon" />
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="analytics-card">
          <h2>Popular Sessions</h2>
          <div className="table-responsive">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Session Name</th>
                  <th>Registrations</th>
                  <th>Popularity</th>
                </tr>
              </thead>
              <tbody>
                {analyticsData.popularSessions.map((ps) => (
                  <tr key={ps.id}>
                    <td className="bold-text">{ps.name}</td>
                    <td>{ps.registrations.toLocaleString()}</td>
                    <td>
                      <div className="popularity-bar-wrapper">
                        <div className="popularity-bar-fill" style={{ width: `${ps.popularity}%` }} />
                        <span className="popularity-text">{ps.popularity}%</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
export { Analytics as default };
