export default function ConfirmDialog({ title, message, onConfirm, onCancel, loading }) {
  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal-box" style={{ maxWidth: 400 }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-box-header">
          <h6 style={{ margin: 0, fontWeight: 700 }}>{title || 'Confirm Action'}</h6>
          <button
            onClick={onCancel}
            style={{ background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: '#9ca3af', lineHeight: 1 }}
          >
            &times;
          </button>
        </div>
        <div className="modal-box-body">
          <p style={{ color: '#6b7280', margin: 0 }}>{message || 'Are you sure you want to proceed?'}</p>
        </div>
        <div className="modal-box-footer">
          <button className="btn btn-light btn-sm" onClick={onCancel} disabled={loading}>
            Cancel
          </button>
          <button className="btn btn-danger btn-sm" onClick={onConfirm} disabled={loading}>
            {loading ? <span className="spinner-border spinner-border-sm" role="status" /> : 'Confirm'}
          </button>
        </div>
      </div>
    </div>
  );
}
