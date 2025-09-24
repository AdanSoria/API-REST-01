const Task = require("../models/task.model");

exports.findAll = (req, res) => {
    const data = Task.findAll();
    res.status(200).json(data);
}
exports.getTask = (req, res) => {
    const id = req.params.id;
    const task = tast.getTask(id);
    if (!task) {
        return res.status(404).json({ message: "Tarea no encontrada" });
    }
    res.status(200).json(task);
}

exports.addTask = (req,res) => {
    const title = req.body.title;
    const createTask = Task.create(title);
    res.status(201).json(createTask);
}

exports.removeTask = (req,res) => {
    const id = req.params.id;
    const ok = Task.removeTask(id);
    if (!ok) 
             return res.status(404),json({message: "Tarea no encontrada"});
        res.status(204).json({message:"Tarea eliminada"});
    
}

exports.updateTaskTitle = (req, res) => {
    const id = req.params.id;
    const { title } = req.body;    
    if (!title) {
        return res.status(400).json({ message: "El título es requerido" });
    }
    const updatedTask = Task.updateTaskTitle(id, title);
    if (!updatedTask) {
        return res.status(404).json({ message: "Tarea no encontrada" });
    }
    res.status(200).json(updatedTask);
}

exports.completeTask = (req, res) => {
    const id = req.params.id;
    const completedTask = Task.completeTask(id);
    
    if (!completedTask) {
        return res.status(404).json({ message: "Tarea no encontrada" });
    }
    
    res.status(200).json(completedTask);
}