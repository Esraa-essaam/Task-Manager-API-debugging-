const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  isCompleted: {
    //can't be string "the result should be yes task done ,no"
    type: Boolean,
    default: "false",
  },
});

const Task = mongoose.model("Task", taskSchema);
module.exports = Task;