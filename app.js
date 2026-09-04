const express = require('express');
const usersRoutes = require('./users/users.routes');
const authRoutes = require('./auth/auth.routes');

const app = express()

// body parser middleware
app.use(express.json());

// routes
app.use('/api/auth', authRoutes) // register auth route /api/auth/signup, /api/auth/login
app.use('/api/users', usersRoutes); // users

module.exports = app;

