const connectDB = require('./config/database');
const port = 4005
const app = require('./app');


app.listen(port, async () => {
    console.log('Server is listening on port', port)
    await connectDB();
})
