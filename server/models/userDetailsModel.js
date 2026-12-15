const { all, get, run } = require('../config/db');

function findById(id) {
  return get(
    `SELECT id, user_id AS userId, full_name AS fullName, email, phone, created_at AS createdAt
     FROM user_details
     WHERE id = ?`,
    [id]
  );
}

function findByUserId(userId) {
  return all(
    `SELECT id, user_id AS userId, full_name AS fullName, email, phone, created_at AS createdAt
     FROM user_details
     WHERE user_id = ?
     ORDER BY id DESC`,
    [userId]
  );
}

async function create({ userId, fullName, email, phone }) {
  const result = await run(
    'INSERT INTO user_details (user_id, full_name, email, phone) VALUES (?, ?, ?, ?)',
    [userId, fullName, email, phone]
  );
  return findById(result.lastID);
}

module.exports = {
  findById,
  findByUserId,
  create,
};
