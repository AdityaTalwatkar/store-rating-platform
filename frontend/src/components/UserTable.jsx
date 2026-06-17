import { StarDisplay } from './StarRating.jsx';

const SortIcon = ({ field, sortBy, order }) => {
  if (sortBy !== field) return <span className="sort-icon">↕</span>;
  return <span className={`sort-icon active`}>{order === 'ASC' ? '↑' : '↓'}</span>;
};

export default function UserTable({ users, sortBy, order, onSort, onEdit, onDelete, showRating = false }) {
  const handleSort = (field) => {
    if (sortBy === field) {
      onSort(field, order === 'ASC' ? 'DESC' : 'ASC');
    } else {
      onSort(field, 'ASC');
    }
  };

  const roleBadge = (role) => <span className={`role-badge ${role}`}>{role}</span>;

  if (!users || users.length === 0) {
    return (
      <div className="text-center py-5" style={{ color: '#9ca3af' }}>
        <div style={{ fontSize: '2.5rem', marginBottom: 8 }}>👤</div>
        <p style={{ margin: 0 }}>No users found.</p>
      </div>
    );
  }

  return (
    <div style={{ overflowX: 'auto' }}>
      <table className="custom-table">
        <thead>
          <tr>
            <th onClick={() => handleSort('name')}>
              Name <SortIcon field="name" sortBy={sortBy} order={order} />
            </th>
            <th onClick={() => handleSort('email')}>
              Email <SortIcon field="email" sortBy={sortBy} order={order} />
            </th>
            <th onClick={() => handleSort('address')}>
              Address <SortIcon field="address" sortBy={sortBy} order={order} />
            </th>
            <th onClick={() => handleSort('role')}>
              Role <SortIcon field="role" sortBy={sortBy} order={order} />
            </th>
            {showRating && <th>Rating</th>}
            {(onEdit || onDelete) && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div className="sidebar-avatar" style={{ width: 28, height: 28, fontSize: '0.75rem', flexShrink: 0 }}>
                    {user.name?.charAt(0).toUpperCase()}
                  </div>
                  <span style={{ fontWeight: 500 }}>{user.name}</span>
                </div>
              </td>
              <td style={{ color: '#6b7280' }}>{user.email}</td>
              <td style={{ color: '#6b7280', maxWidth: 200 }}>
                <span className="text-truncate-2">{user.address || '—'}</span>
              </td>
              <td>{roleBadge(user.role)}</td>
              {showRating && (
                <td>
                  {user.avgRating != null ? (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <StarDisplay rating={user.avgRating} size="0.9rem" />
                      <span style={{ fontSize: '0.8rem', color: '#6b7280' }}>
                        {Number(user.avgRating).toFixed(1)}
                      </span>
                    </div>
                  ) : '—'}
                </td>
              )}
              {(onEdit || onDelete) && (
                <td>
                  <div style={{ display: 'flex', gap: 6 }}>
                    {onEdit && (
                      <button className="btn btn-sm btn-outline-primary" style={{ padding: '2px 10px', fontSize: '0.8rem' }} onClick={() => onEdit(user)}>
                        Edit
                      </button>
                    )}
                    {onDelete && (
                      <button className="btn btn-sm btn-outline-danger" style={{ padding: '2px 10px', fontSize: '0.8rem' }} onClick={() => onDelete(user)}>
                        Delete
                      </button>
                    )}
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
