const express = require('express');
const router = express.Router();
const authMiddleware = require('../auth/auth.middleware');

// controller
const UserController = require('./users.controller');

router.use(authMiddleware.Authorize)

// create a user
router.post('/', UserController.createUserController);

// get all users
router.get(
    '/', // route
    // authMiddleware.Authorize, // middleware
    UserController.getAllUsersController // controller
);

// get a user by id
router.get('/:id', UserController.getUserByIdController);

// update a user by id
router.put('/:id', UserController.updateUserByIdController);

// delete a user by id
router.delete('/:id', UserController.deleteUserByIdController);

module.exports = router;