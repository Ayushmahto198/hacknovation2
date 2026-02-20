import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => (
  <div className="page">
    <div className="card card--narrow">
      <h1>Page not found</h1>
      <p className="muted">The page you are looking for does not exist.</p>
      <Link className="btn" to="/">
        Go Home
      </Link>
    </div>
  </div>
);

export default NotFound;
