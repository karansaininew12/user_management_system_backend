const express = require('express');
const { viewProfile, editProfile } = require('../controllers/profileController');
const { authenticate } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/:id', authenticate, viewProfile);
router.put('/:id', authenticate, editProfile);

module.exports = router;