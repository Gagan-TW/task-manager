require('dotenv').config();
const config = require('./config');

const express = require('express');
const app = express();
const logger = require('./middleware/logger');
const errorHandler = require('./middleware/error');
const taskRoutes = require('./routes/tasks');
app.use(express.json());
app.use(logger);
app.use('/tasks', taskRoutes);
app.get('/', (req, res) => {
  res.send('Welcome to the Task Manager API')
});
app.use(errorHandler);
app.listen(config.port , () => {
    console.log(`Server is running on port ${config.port }`);
}
);