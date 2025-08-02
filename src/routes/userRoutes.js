const express = require('express');
const userController = require('../controllers/userController');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

const router = express.Router();

// Route to list users
router.get('/', authMiddleware, roleMiddleware('admin'), userController.listUsers);

// Route to get a single user by ID
router.get('/:id', authMiddleware, roleMiddleware('admin'), userController.getUserById);

// Route to delete a user
router.delete('/:id', authMiddleware, roleMiddleware('admin'), userController.deleteUser);

module.exports = router;