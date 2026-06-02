const EmptyState = ({ title, description, action }) => (
  <div className="empty-state">
    <div className="empty-state__icon">✨</div>
    <h2>{title}</h2>
    <p>{description}</p>
    {action && <div className="empty-state__action">{action}</div>}
  </div>
);

export default EmptyState;
