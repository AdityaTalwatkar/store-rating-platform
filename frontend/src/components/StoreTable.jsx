import { StarDisplay } from './StarRating.jsx';

const SortIcon = ({ field, sortBy, order }) => {
  if (sortBy !== field) return <span className="sort-icon">↕</span>;
  return <span className={`sort-icon active`}>{order === 'ASC' ? '↑' : '↓'}</span>;
};

export default function StoreTable({ stores, sortBy, order, onSort, onEdit, onDelete }) {
  const handleSort = (field) => {
    if (sortBy === field) {
      onSort(field, order === 'ASC' ? 'DESC' : 'ASC');
    } else {
      onSort(field, 'ASC');
    }
  };

  if (!stores || stores.length === 0) {
    return (
      <div className="text-center py-5" style={{ color: '#9ca3af' }}>
        <div style={{ fontSize: '2.5rem', marginBottom: 8 }}>🏪</div>
        <p style={{ margin: 0 }}>No stores found.</p>
      </div>
    );
  }

  return (
    <div style={{ overflowX: 'auto' }}>
      <table className="custom-table">
        <thead>
          <tr>
            <th onClick={() => handleSort('name')}>
              Store Name <SortIcon field="name" sortBy={sortBy} order={order} />
            </th>
            <th onClick={() => handleSort('email')}>
              Email <SortIcon field="email" sortBy={sortBy} order={order} />
            </th>
            <th onClick={() => handleSort('address')}>
              Address <SortIcon field="address" sortBy={sortBy} order={order} />
            </th>
            <th>Owner</th>
            <th onClick={() => handleSort('avg_rating')}>
              Rating <SortIcon field="avg_rating" sortBy={sortBy} order={order} />
            </th>
            {(onEdit || onDelete) && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {stores.map((store) => (
            <tr key={store.id}>
              <td style={{ fontWeight: 500 }}>{store.name}</td>
              <td style={{ color: '#6b7280' }}>{store.email}</td>
              <td style={{ color: '#6b7280', maxWidth: 200 }}>
                <span className="text-truncate-2">{store.address || '—'}</span>
              </td>
              <td style={{ color: '#6b7280' }}>{store.owner_name || '—'}</td>
              <td>
                {store.avg_rating ? (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <StarDisplay rating={store.avg_rating} size="0.9rem" />
                    <span style={{ fontSize: '0.8rem', color: '#6b7280' }}>
                      {Number(store.avg_rating).toFixed(1)}
                    </span>
                  </div>
                ) : (
                  <span style={{ color: '#d1d5db', fontSize: '0.8rem' }}>No ratings</span>
                )}
              </td>
              {(onEdit || onDelete) && (
                <td>
                  <div style={{ display: 'flex', gap: 6 }}>
                    {onEdit && (
                      <button className="btn btn-sm btn-outline-primary" style={{ padding: '2px 10px', fontSize: '0.8rem' }} onClick={() => onEdit(store)}>
                        Edit
                      </button>
                    )}
                    {onDelete && (
                      <button className="btn btn-sm btn-outline-danger" style={{ padding: '2px 10px', fontSize: '0.8rem' }} onClick={() => onDelete(store)}>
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
