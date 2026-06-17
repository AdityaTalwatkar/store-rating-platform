const bcrypt = require('bcryptjs');
const db = require('../config/db');

// Dashboard summary counts
exports.getDashboard = async (req, res) => {
  try {
    const [[{ totalUsers }]] = await db.query('SELECT COUNT(*) AS totalUsers FROM users WHERE role != "admin"');
    const [[{ totalStores }]] = await db.query('SELECT COUNT(*) AS totalStores FROM stores');
    const [[{ totalRatings }]] = await db.query('SELECT COUNT(*) AS totalRatings FROM ratings');
    const [[{ avgRating }]] = await db.query('SELECT ROUND(AVG(rating), 2) AS avgRating FROM ratings');

    res.json({ totalUsers, totalStores, totalRatings, avgRating: avgRating || 0 });
  } catch (err) {
    console.error('Dashboard error:', err);
    res.status(500).json({ message: 'Server error.' });
  }
};

// Get all users with optional filters and sorting
exports.getUsers = async (req, res) => {
  try {
    const { name, email, address, role, sortBy = 'created_at', order = 'DESC', page = 1, limit = 10 } = req.query;

    const allowedSort = ['name', 'email', 'address', 'role', 'created_at'];
    const sortColumn = allowedSort.includes(sortBy) ? sortBy : 'created_at';
    const sortOrder = order.toUpperCase() === 'ASC' ? 'ASC' : 'DESC';

    const conditions = [];
    const params = [];

    if (name) { conditions.push('name LIKE ?'); params.push(`%${name}%`); }
    if (email) { conditions.push('email LIKE ?'); params.push(`%${email}%`); }
    if (address) { conditions.push('address LIKE ?'); params.push(`%${address}%`); }
    if (role) { conditions.push('role = ?'); params.push(role); }

    const where = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

    const offset = (parseInt(page) - 1) * parseInt(limit);

    const [[{ total }]] = await db.query(
      `SELECT COUNT(*) AS total FROM users ${where}`,
      params
    );

    const [users] = await db.query(
      `SELECT id, name, email, address, role, created_at FROM users ${where} ORDER BY ${sortColumn} ${sortOrder} LIMIT ? OFFSET ?`,
      [...params, parseInt(limit), offset]
    );

    res.json({ users, total, page: parseInt(page), limit: parseInt(limit), totalPages: Math.ceil(total / parseInt(limit)) });
  } catch (err) {
    console.error('Get users error:', err);
    res.status(500).json({ message: 'Server error.' });
  }
};

// Get single user detail
exports.getUserById = async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await db.query(
      'SELECT id, name, email, address, role, created_at FROM users WHERE id = ?',
      [id]
    );
    if (rows.length === 0) {
      return res.status(404).json({ message: 'User not found.' });
    }

    const user = rows[0];

    // If store owner, get their average store rating
    if (user.role === 'owner') {
      const [[ratingData]] = await db.query(
        `SELECT ROUND(AVG(r.rating), 2) AS avgRating
         FROM ratings r
         JOIN stores s ON r.store_id = s.id
         WHERE s.owner_id = ?`,
        [id]
      );
      user.avgRating = ratingData.avgRating || 0;
    }

    res.json({ user });
  } catch (err) {
    console.error('Get user by id error:', err);
    res.status(500).json({ message: 'Server error.' });
  }
};

// Create user (admin can create any role)
exports.createUser = async (req, res) => {
  try {
    const { name, email, password, address, role } = req.body;

    const [existing] = await db.query('SELECT id FROM users WHERE email = ?', [email]);
    if (existing.length > 0) {
      return res.status(409).json({ message: 'Email already registered.' });
    }

    const hashedPassword = await bcrypt.hash(password, 12);
    const [result] = await db.query(
      'INSERT INTO users (name, email, password, address, role) VALUES (?, ?, ?, ?, ?)',
      [name, email, hashedPassword, address || null, role]
    );

    res.status(201).json({ message: 'User created successfully.', userId: result.insertId });
  } catch (err) {
    console.error('Create user error:', err);
    res.status(500).json({ message: 'Server error.' });
  }
};

// Update user
exports.updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, address, role } = req.body;

    const [existing] = await db.query('SELECT id FROM users WHERE id = ?', [id]);
    if (existing.length === 0) {
      return res.status(404).json({ message: 'User not found.' });
    }

    await db.query(
      'UPDATE users SET name = ?, email = ?, address = ?, role = ? WHERE id = ?',
      [name, email, address || null, role, id]
    );

    res.json({ message: 'User updated successfully.' });
  } catch (err) {
    console.error('Update user error:', err);
    res.status(500).json({ message: 'Server error.' });
  }
};

// Delete user
exports.deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    if (parseInt(id) === req.user.id) {
      return res.status(400).json({ message: 'Cannot delete your own account.' });
    }

    const [existing] = await db.query('SELECT id FROM users WHERE id = ?', [id]);
    if (existing.length === 0) {
      return res.status(404).json({ message: 'User not found.' });
    }

    await db.query('DELETE FROM users WHERE id = ?', [id]);
    res.json({ message: 'User deleted successfully.' });
  } catch (err) {
    console.error('Delete user error:', err);
    res.status(500).json({ message: 'Server error.' });
  }
};

// Get all stores (admin view)
exports.getStores = async (req, res) => {
  try {
    const { name, email, address, sortBy = 'created_at', order = 'DESC', page = 1, limit = 10 } = req.query;

    const allowedSort = ['name', 'email', 'address', 'created_at', 'avg_rating'];
    const sortColumn = allowedSort.includes(sortBy) ? sortBy : 'created_at';
    const sortOrder = order.toUpperCase() === 'ASC' ? 'ASC' : 'DESC';

    const conditions = [];
    const params = [];

    if (name) { conditions.push('s.name LIKE ?'); params.push(`%${name}%`); }
    if (email) { conditions.push('s.email LIKE ?'); params.push(`%${email}%`); }
    if (address) { conditions.push('s.address LIKE ?'); params.push(`%${address}%`); }

    const where = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

    const offset = (parseInt(page) - 1) * parseInt(limit);

    const [[{ total }]] = await db.query(
      `SELECT COUNT(*) AS total FROM stores s ${where}`,
      params
    );

    const [stores] = await db.query(
      `SELECT s.id, s.name, s.email, s.address, s.owner_id, s.created_at,
              u.name AS owner_name,
              ROUND(AVG(r.rating), 2) AS avg_rating,
              COUNT(r.id) AS total_ratings
       FROM stores s
       LEFT JOIN users u ON s.owner_id = u.id
       LEFT JOIN ratings r ON s.id = r.store_id
       ${where}
       GROUP BY s.id
       ORDER BY ${sortColumn === 'avg_rating' ? 'avg_rating' : `s.${sortColumn}`} ${sortOrder}
       LIMIT ? OFFSET ?`,
      [...params, parseInt(limit), offset]
    );

    res.json({ stores, total, page: parseInt(page), limit: parseInt(limit), totalPages: Math.ceil(total / parseInt(limit)) });
  } catch (err) {
    console.error('Admin get stores error:', err);
    res.status(500).json({ message: 'Server error.' });
  }
};

// Create store
exports.createStore = async (req, res) => {
  try {
    const { name, email, address, owner_id } = req.body;

    const [ownerCheck] = await db.query('SELECT id, role FROM users WHERE id = ?', [owner_id]);
    if (ownerCheck.length === 0) {
      return res.status(404).json({ message: 'Owner user not found.' });
    }

    const [existing] = await db.query('SELECT id FROM stores WHERE email = ?', [email]);
    if (existing.length > 0) {
      return res.status(409).json({ message: 'Store email already registered.' });
    }

    const [result] = await db.query(
      'INSERT INTO stores (name, email, address, owner_id) VALUES (?, ?, ?, ?)',
      [name, email, address || null, owner_id]
    );

    res.status(201).json({ message: 'Store created successfully.', storeId: result.insertId });
  } catch (err) {
    console.error('Create store error:', err);
    res.status(500).json({ message: 'Server error.' });
  }
};

// Update store
exports.updateStore = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, address, owner_id } = req.body;

    const [existing] = await db.query('SELECT id FROM stores WHERE id = ?', [id]);
    if (existing.length === 0) {
      return res.status(404).json({ message: 'Store not found.' });
    }

    await db.query(
      'UPDATE stores SET name = ?, email = ?, address = ?, owner_id = ? WHERE id = ?',
      [name, email, address || null, owner_id, id]
    );

    res.json({ message: 'Store updated successfully.' });
  } catch (err) {
    console.error('Update store error:', err);
    res.status(500).json({ message: 'Server error.' });
  }
};

// Delete store
exports.deleteStore = async (req, res) => {
  try {
    const { id } = req.params;

    const [existing] = await db.query('SELECT id FROM stores WHERE id = ?', [id]);
    if (existing.length === 0) {
      return res.status(404).json({ message: 'Store not found.' });
    }

    await db.query('DELETE FROM stores WHERE id = ?', [id]);
    res.json({ message: 'Store deleted successfully.' });
  } catch (err) {
    console.error('Delete store error:', err);
    res.status(500).json({ message: 'Server error.' });
  }
};

// Get store owners list (for dropdowns)
exports.getOwners = async (req, res) => {
  try {
    const [owners] = await db.query(
      'SELECT id, name, email FROM users WHERE role = "owner" ORDER BY name ASC'
    );
    res.json({ owners });
  } catch (err) {
    console.error('Get owners error:', err);
    res.status(500).json({ message: 'Server error.' });
  }
};
