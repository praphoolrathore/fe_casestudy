const userDetailsModel = require('../models/userDetailsModel');

const PHONE_REGEX = /^\d{10}$/;

async function createDetails(req, res, next) {
  try {
    const fullName = String(req.body?.fullName || '').trim();
    const phone = String(req.body?.phone || '').trim();
    const city = String(req.body?.city || '').trim();
    const role = String(req.body?.role || '').trim();

    if (fullName.length < 3 || !PHONE_REGEX.test(phone) || city.length < 2 || role.length < 2) {
      return res
        .status(400)
        .json({ message: 'Please provide valid name, 10-digit phone, city, and role.' });
    }

    const details = await userDetailsModel.create({
      userId: req.user.userId,
      fullName,
      email: req.user.email,
      phone,
      city,
      role,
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
