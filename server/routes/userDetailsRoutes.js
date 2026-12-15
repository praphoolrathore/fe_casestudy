const express = require('express');
const userDetailsController = require('../controllers/userDetailsController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.use(authMiddleware);
router.get('/', userDetailsController.getDetails);
router.post('/', userDetailsController.createDetails);

module.exports = router;
