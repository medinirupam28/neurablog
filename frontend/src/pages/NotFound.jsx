import { Link } from 'react-router-dom';

const NotFound = () => (
  <section className="page page-not-found">
    <div className="empty-state">
      <div className="empty-state__icon">🚫</div>
      <h2>Page not found</h2>
      <p>The route you are trying to reach does not exist.</p>
      <Link to="/" className="btn btn-primary">
        Return home
      </Link>
    </div>
  </section>
);

export default NotFound;
