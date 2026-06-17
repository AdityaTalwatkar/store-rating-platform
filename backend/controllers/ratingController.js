const db = require('../config/db');

// Submit or update a rating
exports.submitRating = async (req, res) => {
  try {
    const { store_id } = req.params;
    const { rating } = req.body;
    const userId = req.user.id;

    // Verify store exists
    const [store] = await db.query('SELECT id FROM stores WHERE id = ?', [store_id]);
    if (store.length === 0) {
      return res.status(404).json({ message: 'Store not found.' });
    }

    // Check existing rating
    const [existing] = await db.query(
      'SELECT id FROM ratings WHERE user_id = ? AND store_id = ?',
      [userId, store_id]
    );

    if (existing.length > 0) {
      // Update existing rating
      await db.query(
        'UPDATE ratings SET rating = ? WHERE user_id = ? AND store_id = ?',
        [rating, userId, store_id]
      );
      return res.json({ message: 'Rating updated successfully.' });
    }

    // Insert new rating
    await db.query(
      'INSERT INTO ratings (user_id, store_id, rating) VALUES (?, ?, ?)',
      [userId, store_id, rating]
    );

    res.status(201).json({ message: 'Rating submitted successfully.' });
  } catch (err) {
    console.error('Submit rating error:', err);
    res.status(500).json({ message: 'Server error.' });
  }
};

// Get user's rating for a specific store
exports.getMyRating = async (req, res) => {
  try {
    const { store_id } = req.params;
    const userId = req.user.id;

    const [rows] = await db.query(
      'SELECT rating, created_at FROM ratings WHERE user_id = ? AND store_id = ?',
      [userId, store_id]
    );

    if (rows.length === 0) {
      return res.json({ rating: null });
    }

    res.json({ rating: rows[0].rating, created_at: rows[0].created_at });
  } catch (err) {
    console.error('Get my rating error:', err);
    res.status(500).json({ message: 'Server error.' });
  }
};

// Delete a rating
exports.deleteRating = async (req, res) => {
  try {
    const { store_id } = req.params;
    const userId = req.user.id;

    const [existing] = await db.query(
      'SELECT id FROM ratings WHERE user_id = ? AND store_id = ?',
      [userId, store_id]
    );

    if (existing.length === 0) {
      return res.status(404).json({ message: 'Rating not found.' });
    }

    await db.query('DELETE FROM ratings WHERE user_id = ? AND store_id = ?', [userId, store_id]);
    res.json({ message: 'Rating deleted.' });
  } catch (err) {
    console.error('Delete rating error:', err);
    res.status(500).json({ message: 'Server error.' });
  }
};
