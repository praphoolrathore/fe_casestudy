const { all, get, run } = require('../config/db');

function findByUserId(userId) {
  return all(
    `SELECT id, user_id AS userId, full_name AS fullName, email, phone, city, role, created_at AS createdAt
     FROM user_details WHERE user_id = ? ORDER BY id DESC`,
    [userId]
  );
}

async function create({ userId, fullName, email, phone, city, role }) {
  const result = await run(
    'INSERT INTO user_details (user_id, full_name, email, phone, city, role) VALUES (?, ?, ?, ?, ?, ?)',
    [userId, fullName, email, phone, city, role]
  );
  return get(
    `SELECT id, user_id AS userId, full_name AS fullName, email, phone, city, role, created_at AS createdAt
     FROM user_details WHERE id = ?`,
    [result.lastID]
  );
}

module.exports = { findByUserId, create };
