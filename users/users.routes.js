const express = require('express');
const router = express.Router();

// controller
const UserController = require('./users.controller');

const controller = (req, res) => {

}

// create a user
router.post('/', UserController.createUserController);

// get all users
router.get('/', UserController.getAllUsersController);

// get a user by id
router.get('/:id', UserController.getUserByIdController);

// update a user by id
router.put('/:id', UserController.updateUserByIdController);

// delete a user by id
router.delete('/:id', UserController.deleteUserByIdController);

module.exports = router;