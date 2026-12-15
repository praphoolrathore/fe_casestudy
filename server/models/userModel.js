const { get, run } = require('../config/db');

function findByEmail(email) {
  return get(
    'SELECT id, email, password_hash, created_at AS createdAt FROM users WHERE email = ?',
    [email]
  );
}

function findById(id) {
  return get(
    'SELECT id, email, created_at AS createdAt FROM users WHERE id = ?',
    [id]
  );
}

async function create({ email, passwordHash }) {
  const result = await run(
    'INSERT INTO users (email, password_hash) VALUES (?, ?)',
    [email, passwordHash]
  );
  return findById(result.lastID);
}

module.exports = {
  findByEmail,
  findById,
  create,
};
