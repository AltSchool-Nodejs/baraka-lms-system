const express = require('express');
const connectDB = require('./config/database');
const usersRoutes = require('./users/users.routes');
const port = 4005

const app = express()

// body parser middleware
app.use(express.json());

// routes
app.use('/api/users', usersRoutes);

// server startup
app.listen(port, async () => {
    console.log('Server is listening on port', port)
    await connectDB();
})

