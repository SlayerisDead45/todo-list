var mongoose = require("mongoose");

// this is the structure of each task in the database
var taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    default: ""
  },
  completed: {
    type: Boolean,
    default: false
  }
});

// i learned that mongoose automatically adds an _id to each task
var Task = mongoose.model("Task", taskSchema);

module.exports = Task;