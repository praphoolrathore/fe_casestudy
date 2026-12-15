const userDetailsModel = require('../models/userDetailsModel');

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^\d{10}$/;

async function createDetails(req, res, next) {
  try {
    const fullName = String(req.body?.fullName || '').trim();
    const email = String(req.body?.email || '').trim();
    const phone = String(req.body?.phone || '').trim();

    if (fullName.length < 3 || !EMAIL_REGEX.test(email) || !PHONE_REGEX.test(phone)) {
      return res.status(400).json({ message: 'Please provide valid name, email, and 10-digit phone.' });
    }

    const details = await userDetailsModel.create({
      userId: req.user.userId,
      fullName,
      email,
      phone,
    });
    return res.status(201).json({ details });
  } catch (err) {
    return next(err);
  }
}

async function getDetails(req, res, next) {
  try {
    const details = await userDetailsModel.findByUserId(req.user.userId);
    return res.json({ details });
  } catch (err) {
    return next(err);
  }
}

module.exports = { createDetails, getDetails };
