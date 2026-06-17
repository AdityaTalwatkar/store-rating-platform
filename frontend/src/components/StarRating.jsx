import { useState } from 'react';

export function StarDisplay({ rating, size = '1rem' }) {
  return (
    <span className="star-rating">
      {[1, 2, 3, 4, 5].map((star) => (
        <span key={star} className={`star ${star <= Math.round(rating) ? 'filled' : ''}`} style={{ fontSize: size }}>
          ★
        </span>
      ))}
    </span>
  );
}

export function StarInput({ value, onChange }) {
  const [hover, setHover] = useState(0);

  return (
    <span className="star-rating">
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          className={`star interactive ${star <= (hover || value) ? 'filled' : ''}`}
          style={{ fontSize: '2rem' }}
          onClick={() => onChange(star)}
          onMouseEnter={() => setHover(star)}
          onMouseLeave={() => setHover(0)}
        >
          ★
        </span>
      ))}
    </span>
  );
}
