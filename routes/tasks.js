var express = require("express");
var router = express.Router();

// bringing in my controller functions
var taskController = require("../controllers/taskController");

// get all tasks
router.get("/", taskController.getAllTasks);

// get one task
router.get("/:id", taskController.getOneTask);

// create a task
router.post("/", taskController.createTask);

// update a task
router.put("/:id", taskController.updateTask);

// delete a task
router.delete("/:id", taskController.deleteTask);

module.exports = router;