const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');
router.get('/', taskController.getallTasks);
router.get('/:id', taskController.getTaskByID);
router.post('/', taskController.createTask);
router.delete('/:id', taskController.deleteTask);
router.put('/:id', taskController.updateTask);
module.exports = router;