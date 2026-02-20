import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../services/auth.jsx';

const TopBar = () => {
  const { user, logout } = useAuth();

  return (
    <header className="topbar">
      <div className="topbar__brand">
        <Link to={user?.role === 'super_admin' ? '/super-admin' : '/hospital'}>
          Emergency QR Health System
        </Link>
      </div>
      <div className="topbar__actions">
        {user ? (
          <>
            <span className="badge">{user.role.replace('_', ' ')}</span>
            <button className="btn btn--ghost" onClick={logout}>
              Logout
            </button>
          </>
        ) : (
          <Link className="btn btn--ghost" to="/login">
            Login
          </Link>
        )}
      </div>
    </header>
  );
};

export default TopBar;
