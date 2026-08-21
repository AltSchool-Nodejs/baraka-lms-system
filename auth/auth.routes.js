const express = require('express');
const router = express.Router();

const AuthController = require('./auth.controller');

const requestHandler = (req, res) => {

}

// auth endpoints
router.post('/signup', AuthController.SignupController)
router.post('/login', AuthController.LoginController)

module.exports = router;
