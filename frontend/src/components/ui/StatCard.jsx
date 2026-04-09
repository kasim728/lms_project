export default function StatCard({
  label,
  value,
  valueColor,
  change,
  changeType = "neutral",
  icon,
  variant = "s-blue",
}) {
  return (
    <div className={`stat-card ${variant}`}>
      <div className="stat-label">{label}</div>
      <div className="stat-value" style={{ color: valueColor }}>{value}</div>
      <div className={`stat-change ${changeType}`}>{change}</div>
      <div className="stat-icon">{icon}</div>
    </div>
  );
}