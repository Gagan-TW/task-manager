const taskService = require('../services/taskService');

const getallTasks = (req, res, next) => {
    const tasks = taskService.getAllTasks();
    if (tasks.length === 0) {
        const error = new Error('No tasks found');
        error.statusCode = 404;
        return next(error);
    }
    return res.status(200).json(tasks);
};

const getTaskByID = (req, res, next) => {
    const taskID = req.params.id;
    const task = taskService.getTaskByID(taskID);
    if (!task) {
        const error = new Error('Task not found');
        error.statusCode = 404;
        return next(error);
    }
    return res.status(200).json(task);
};

const createTask = (req, res, next) => {
    const { title } = req.body;
    if (!title) {
        const error = new Error('Title is required');
        error.statusCode = 400;
        return next(error);
    }
    const task = taskService.createTask(title);
    return res.status(201).json(task);
};

const deleteTask = (req, res, next) => {
    const taskId = req.params.id;
    const deletedTask = taskService.deleteTask(taskId);
    if (!deletedTask) {
        const error = new Error('Task not found');
        error.statusCode = 404;
        return next(error);
    }
    return res.status(200).json({ message: 'Task deleted successfully' });
};

const updateTask = (req, res, next) => {
    const taskId = req.params.id;
    const title = req.body.title;
    if (!title) {
       const error = new Error('Title is required');
        error.statusCode = 400;
        return next(error);
    }
    const updatedTask = taskService.updateTask(taskId, title);
    if (!updatedTask) {
        const error = new Error('Task not found');
        error.statusCode = 404;
        return next(error);
    }
    return res.status(200).json(updatedTask);
};

module.exports = {
    getallTasks,
    getTaskByID,
    createTask,
    deleteTask,
    updateTask,
};
