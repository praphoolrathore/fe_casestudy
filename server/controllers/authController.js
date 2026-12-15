const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const userModel = require('../models/userModel');

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function register(req, res, next) {
  try {
    const email = String(req.body?.email || '').trim().toLowerCase();
    const password = String(req.body?.password || '');

    if (!EMAIL_REGEX.test(email) || password.trim().length < 6) {
      return res.status(400).json({ message: 'Valid email and 6+ character password are required.' });
    }

    if (await userModel.findByEmail(email)) {
      return res.status(409).json({ message: 'An account with this email already exists.' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await userModel.create({ email, passwordHash });
    return res.status(201).json({ message: 'Registration successful. Please sign in.', user });
  } catch (err) {
    return next(err);
  }
}

async function login(req, res, next) {
  try {
    const email = String(req.body?.email || '').trim().toLowerCase();
    const password = String(req.body?.password || '');

    const user = await userModel.findByEmail(email);
    const isMatch = user && (await bcrypt.compare(password, user.password_hash));

    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    const token = jwt.sign(
      { userId: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '2h' }
    );

    return res.json({ token, user: { id: user.id, email: user.email } });
  } catch (err) {
    return next(err);
  }
}

module.exports = { register, login };
