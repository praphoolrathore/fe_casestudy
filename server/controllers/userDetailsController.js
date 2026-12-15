const userDetailsModel = require('../models/userDetailsModel');

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^\d{10}$/;
const MIN_NAME_LENGTH = 3;

async function createDetails(req, res, next) {
  try {
    const fullName = String(req.body?.fullName || '').trim();
    const email = String(req.body?.email || '').trim();
    const phone = String(req.body?.phone || '').trim();

    if (fullName.length < MIN_NAME_LENGTH) {
      return res
        .status(400)
        .json({ message: `Full Name must be at least ${MIN_NAME_LENGTH} characters.` });
    }

    if (!EMAIL_REGEX.test(email)) {
      return res.status(400).json({ message: 'Enter a valid email address.' });
    }

    if (!PHONE_REGEX.test(phone)) {
      return res.status(400).json({ message: 'Phone number must be exactly 10 digits.' });
    }

    const details = await userDetailsModel.create({
      userId: req.user.userId,
      fullName,
      email,
      phone,
    });

    return res.status(201).json({
      message: 'User details saved.',
      details,
    });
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

module.exports = {
  createDetails,
  getDetails,
};
