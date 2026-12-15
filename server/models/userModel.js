const { get, run } = require('../config/db');

function findByEmail(email) {
  return get('SELECT id, email, password_hash FROM users WHERE email = ?', [email]);
}

async function create({ email, passwordHash }) {
  const result = await run(
    'INSERT INTO users (email, password_hash) VALUES (?, ?)',
    [email, passwordHash]
  );
  return { id: result.lastID, email };
}

module.exports = { findByEmail, create };
