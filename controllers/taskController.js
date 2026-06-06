var Task = require("../models/Task");

// get all tasks
function getAllTasks(req, res) {
  Task.find()
    .then(function(tasks) {
      res.json(tasks);
    })
    .catch(function(err) {
      res.status(500).json({ message: "error getting tasks" });
    });
}

// get one task by id
function getOneTask(req, res) {
  Task.findById(req.params.id)
    .then(function(task) {
      if (!task) {
        res.status(404).json({ message: "task not found" });
        return;
      }
      res.json(task);
    })
    .catch(function(err) {
      res.status(500).json({ message: "error getting task" });
    });
}

// create a new task
function createTask(req, res) {
  // i am checking the user sent a title
  if (!req.body.title) {
    res.status(400).json({ message: "title is required" });
    return;
  }

  var newTask = new Task({
    title: req.body.title,
    description: req.body.description,
    completed: false
  });

  newTask.save()
    .then(function(task) {
      res.status(201).json(task);
    })
    .catch(function(err) {
      res.status(500).json({ message: "error creating task" });
    });
}

// update a task
function updateTask(req, res) {
  Task.findByIdAndUpdate(
    req.params.id,
    {
      title: req.body.title,
      description: req.body.description,
      completed: req.body.completed
    },
    // this returns the updated task not the old one
    { new: true }
  )
    .then(function(task) {
      if (!task) {
        res.status(404).json({ message: "task not found" });
        return;
      }
      res.json(task);
    })
    .catch(function(err) {
      res.status(500).json({ message: "error updating task" });
    });
}

// delete a task
function deleteTask(req, res) {
  Task.findByIdAndDelete(req.params.id)
    .then(function(task) {
      if (!task) {
        res.status(404).json({ message: "task not found" });
        return;
      }
      res.json({ message: "task deleted successfully" });
    })
    .catch(function(err) {
      res.status(500).json({ message: "error deleting task" });
    });
}

module.exports = {
  getAllTasks: getAllTasks,
  getOneTask: getOneTask,
  createTask: createTask,
  updateTask: updateTask,
  deleteTask: deleteTask
};