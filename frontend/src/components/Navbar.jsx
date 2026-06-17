import { useAuth } from '../App.jsx';

export default function Navbar({ title, onMenuToggle }) {
  const { user, logout } = useAuth();

  return (
    <nav className="top-navbar">
      <div className="d-flex align-items-center gap-3">
        <button
          className="btn btn-sm btn-light d-md-none"
          onClick={onMenuToggle}
          style={{ border: '1px solid #e5e7eb' }}
        >
          &#9776;
        </button>
        <span className="navbar-title">{title}</span>
      </div>
      <div className="d-flex align-items-center gap-3">
        <div className="d-none d-sm-flex align-items-center gap-2">
          <div className="sidebar-avatar" style={{ width: 32, height: 32, fontSize: '0.75rem' }}>
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <div>
            <div style={{ fontSize: '0.8rem', fontWeight: 600, color: '#1f2937', maxWidth: 150, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {user?.name?.split(' ')[0]}
            </div>
            <div style={{ fontSize: '0.7rem', color: '#6b7280', textTransform: 'capitalize' }}>{user?.role}</div>
          </div>
        </div>
        <button className="btn btn-sm btn-outline-danger" onClick={logout}>
          Logout
        </button>
      </div>
    </nav>
  );
}
