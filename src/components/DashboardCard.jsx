import { memo } from 'react';

const DashboardCard = memo(function DashboardCard({
  title,
  value,
  subtitle,
  icon,
  badge,
  badgeType = 'neutral',
  onClick,
}) {
  return (
    <article
      className={`card card-hover kpi-card ${onClick ? 'clickable' : ''}`}
      onClick={onClick}
      style={onClick ? { cursor: 'pointer' } : undefined}
    >
      <div className="kpi-card-top">
        <span className="kpi-title">{title}</span>
        {icon && <span className="kpi-icon">{icon}</span>}
      </div>
      <div className="kpi-value">{value}</div>
      <div className="row-between">
        {subtitle && <span className="kpi-subtitle">{subtitle}</span>}
        {badge && <span className={`badge badge-${badgeType}`}>{badge}</span>}
      </div>
    </article>
  );
});

export default DashboardCard;
