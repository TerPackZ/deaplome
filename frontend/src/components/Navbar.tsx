import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import Avatar from './Avatar';
import apiClient from '../api/client';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [pendingCount, setPendingCount] = useState(0);

  const isActive = (path: string) => location.pathname === path;

  // Refresh pending friend request count on every route change
  useEffect(() => {
    if (!user) { setPendingCount(0); return; }
    apiClient.get('/api/friends/requests')
      .then((res) => setPendingCount(res.data.length))
      .catch(() => setPendingCount(0));
  }, [user, location.pathname]);

  return (
    <nav className="navbar">
      <div className="navbar__inner">
        <div className="navbar__logo" onClick={() => navigate('/dashboard')}>
          TaskTracker
        </div>

        {user && (
          <div className="navbar__nav">
            <button
              className={`navbar__link ${isActive('/dashboard') ? 'active' : ''}`}
              onClick={() => navigate('/dashboard')}
            >
              Группы
            </button>
            <button
              className={`navbar__link ${isActive('/friends') ? 'active' : ''}`}
              onClick={() => navigate('/friends')}
              style={{ display: 'flex', alignItems: 'center' }}
            >
              Друзья
              {pendingCount > 0 && (
                <span className="nav-badge">{pendingCount}</span>
              )}
            </button>
          </div>
        )}

        <div className="navbar__right">
          {user ? (
            <>
              <button
                className="navbar__link"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '4px 10px 4px 4px'
                }}
                onClick={() => navigate('/profile')}
              >
                <Avatar src={user.avatar_url} name={user.display_name || user.username} size={28} />
                <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: 600 }}>
                  {user.display_name || user.username}
                </span>
              </button>
              <button
                className="btn btn-ghost"
                style={{ padding: '6px 12px', fontSize: 'var(--font-size-sm)' }}
                onClick={logout}
              >
                Выйти
              </button>
            </>
          ) : (
            <>
              <button className="btn btn-ghost btn-sm" onClick={() => navigate('/login')}>
                Войти
              </button>
              <button className="btn btn-primary btn-sm" onClick={() => navigate('/register')}>
                Регистрация
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
