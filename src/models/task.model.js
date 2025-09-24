const   { randomUUID } = require("node:crypto");
const { title } = require("node:process");

let tasks = [
    {id: randomUUID(), title: "Aprende Api Rest", completed:false},
    {id: randomUUID(), title: "Utilizar el MVC en Api Rest", completed:false}
    
]
function findAll(){
    return tasks;
}

function addTask(title){
    const task = {id: randomUUID(), title: title,completed: true}
    tasks.push(task);
    return task;
};

function getTask(id){
    const task = tasks.findIndex(item => item.id === id);
    return task || null; 
}

function removeTask(id) {
    const index = tasks.findIndex(item => item.id === id);
    if (index===-1) {
        return false;
    }else {
        tasks.splice(index,1);
        return true;
    }
    
}

function updateTaskTitle(id, newTitle) {
    const task = getTask(id);
    if (task) {
        task.title = newTitle;
        return task;
    }
    return null;
}
function completeTask(id) {
    const task = getTask(id);
    if (task) {
        task.completed = true;
        return task;
    }
    return null;
}

module.exports = {findAll , addTask, removeTask, getTask, updateTaskTitle, completeTask}
