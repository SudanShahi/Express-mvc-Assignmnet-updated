const express = require('express');
const userController = require('../controllers/user-controller');

const router = express.Router();

// List all users
router.get('/', userController.getAllUsers);

// Get one user
router.get('/:id', userController.getUserById);

// Create a user
router.post('/', userController.createUser);

// Update a user
router.put('/:id', userController.updateUser);

// Delete a user
router.delete('/:id', userController.deleteUser);

module.exports = router;
