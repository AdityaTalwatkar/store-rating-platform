const db = require('../config/db');

// Normal user: list all stores with search, sort, pagination and user's own rating
exports.getStores = async (req, res) => {
  try {
    const { name, address, sortBy = 'name', order = 'ASC', page = 1, limit = 9 } = req.query;
    const userId = req.user.id;

    const allowedSort = ['name', 'address', 'avg_rating', 'created_at'];
    const sortColumn = allowedSort.includes(sortBy) ? sortBy : 'name';
    const sortOrder = order.toUpperCase() === 'ASC' ? 'ASC' : 'DESC';

    const conditions = [];
    const params = [];

    if (name) { conditions.push('s.name LIKE ?'); params.push(`%${name}%`); }
    if (address) { conditions.push('s.address LIKE ?'); params.push(`%${address}%`); }

    const where = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

    const offset = (parseInt(page) - 1) * parseInt(limit);

    const [[{ total }]] = await db.query(
      `SELECT COUNT(*) AS total FROM stores s ${where}`,
      params
    );

    const [stores] = await db.query(
      `SELECT s.id, s.name, s.address, s.email, s.created_at,
              ROUND(AVG(r.rating), 2) AS avg_rating,
              COUNT(r.id) AS total_ratings,
              ur.rating AS my_rating
       FROM stores s
       LEFT JOIN ratings r ON s.id = r.store_id
       LEFT JOIN ratings ur ON s.id = ur.store_id AND ur.user_id = ?
       ${where}
       GROUP BY s.id, ur.rating
       ORDER BY ${sortColumn === 'avg_rating' ? 'avg_rating' : `s.${sortColumn}`} ${sortOrder}
       LIMIT ? OFFSET ?`,
      [userId, ...params, parseInt(limit), offset]
    );

    res.json({ stores, total, page: parseInt(page), limit: parseInt(limit), totalPages: Math.ceil(total / parseInt(limit)) });
  } catch (err) {
    console.error('Get stores error:', err);
    res.status(500).json({ message: 'Server error.' });
  }
};

// Store owner: get dashboard data for their store
exports.getOwnerDashboard = async (req, res) => {
  try {
    const ownerId = req.user.id;

    // Get owner's store(s)
    const [stores] = await db.query(
      `SELECT s.id, s.name, s.address, s.email, s.created_at,
              ROUND(AVG(r.rating), 2) AS avg_rating,
              COUNT(r.id) AS total_ratings
       FROM stores s
       LEFT JOIN ratings r ON s.id = r.store_id
       WHERE s.owner_id = ?
       GROUP BY s.id`,
      [ownerId]
    );

    if (stores.length === 0) {
      return res.json({ store: null, raters: [], avgRating: 0, totalRatings: 0 });
    }

    const store = stores[0];

    // Get users who rated the store
    const [raters] = await db.query(
      `SELECT u.id, u.name, u.email, r.rating, r.created_at
       FROM ratings r
       JOIN users u ON r.user_id = u.id
       WHERE r.store_id = ?
       ORDER BY r.created_at DESC`,
      [store.id]
    );

    res.json({
      store,
      raters,
      avgRating: store.avg_rating || 0,
      totalRatings: store.total_ratings || 0,
    });
  } catch (err) {
    console.error('Owner dashboard error:', err);
    res.status(500).json({ message: 'Server error.' });
  }
};
