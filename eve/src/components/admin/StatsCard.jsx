import './StatsCard.css';

export function StatsCard({ icon: Icon, title, value, trend, trendLabel, variant = 'primary' }) {
  return (
    <div className={`stats-card variant-${variant}`}>
      <div className="stats-card-header">
        <div className="stats-card-icon-wrap">
          <Icon size={20} />
        </div>
        {trend && (
          <div className={`stats-trend ${trend > 0 ? 'positive' : trend < 0 ? 'negative' : 'neutral'}`}>
            {trend > 0 ? '+' : ''}{trend}%
          </div>
        )}
      </div>
      <div className="stats-card-body">
        <h3 className="stats-card-value">{value}</h3>
        <p className="stats-card-title">{title}</p>
        {trendLabel && <p className="stats-card-trend-label">{trendLabel}</p>}
      </div>
    </div>
  );
}
