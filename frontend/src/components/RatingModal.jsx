import { useState } from 'react';
import { StarInput } from './StarRating.jsx';
import api from '../services/api.js';

export default function RatingModal({ store, onClose, onSuccess }) {
  const [rating, setRating] = useState(store.my_rating || 0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async () => {
    if (!rating || rating < 1 || rating > 5) {
      setError('Please select a rating between 1 and 5.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      await api.post(`/ratings/stores/${store.id}`, { rating });
      onSuccess(store.my_rating ? 'Rating updated successfully!' : 'Rating submitted successfully!');
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit rating.');
    } finally {
      setLoading(false);
    }
  };

  const ratingLabels = ['', 'Poor', 'Fair', 'Good', 'Very Good', 'Excellent'];

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-box-header">
          <div>
            <h6 style={{ margin: 0, fontWeight: 700 }}>
              {store.my_rating ? 'Update Your Rating' : 'Rate This Store'}
            </h6>
            <small style={{ color: '#6b7280' }}>{store.name}</small>
          </div>
          <button
            onClick={onClose}
            style={{ background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: '#9ca3af', lineHeight: 1 }}
          >
            &times;
          </button>
        </div>

        <div className="modal-box-body">
          <div className="text-center mb-3">
            <p style={{ color: '#6b7280', fontSize: '0.875rem', marginBottom: 16 }}>
              {store.address}
            </p>
            <StarInput value={rating} onChange={setRating} />
            {rating > 0 && (
              <p style={{ marginTop: 8, fontWeight: 600, color: '#1a56db' }}>
                {ratingLabels[rating]}
              </p>
            )}
          </div>

          {store.avg_rating && (
            <div className="text-center" style={{ padding: '10px 0', borderTop: '1px solid #f3f4f6', marginBottom: 4 }}>
              <small style={{ color: '#9ca3af' }}>
                Overall rating: <strong>{Number(store.avg_rating).toFixed(1)}</strong>/5
                &nbsp;({store.total_ratings} review{store.total_ratings !== 1 ? 's' : ''})
              </small>
            </div>
          )}

          {error && (
            <div className="alert alert-danger mt-3 mb-0 py-2" style={{ fontSize: '0.875rem' }}>
              {error}
            </div>
          )}
        </div>

        <div className="modal-box-footer">
          <button className="btn btn-light btn-sm" onClick={onClose} disabled={loading}>
            Cancel
          </button>
          <button className="btn btn-primary btn-sm" onClick={handleSubmit} disabled={loading || !rating}>
            {loading ? (
              <><span className="spinner-border spinner-border-sm me-1" role="status" /> Submitting...</>
            ) : (
              store.my_rating ? 'Update Rating' : 'Submit Rating'
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
