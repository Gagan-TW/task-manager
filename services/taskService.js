let tasks = [];
const getAllTasks = () => {
    return tasks;
};

const getTaskByID = (id) => {
    return tasks.find(t => t.id === id)
}

const createTask = (title) => {
    const newTask = {
        id: Date.now().toString(),
        title,
    };
    tasks.push(newTask);
return newTask;
}

const deleteTask = (id) => {
const task = getTaskByID(id)
if(!task) {
    return null
}
tasks = tasks.filter(t => t.id !== id);
return task;

}

const updateTask = (id,title) => {
const taskIndex = tasks.findIndex(t => t.id === id)
if(taskIndex === -1) {
    return null

}
tasks[taskIndex].title = title;
return tasks[taskIndex];
}

module.exports = {
    getAllTasks,
    getTaskByID,    
    createTask,
    deleteTask,
    updateTask
};










