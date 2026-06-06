// i am bringing in the packages i need
var express = require("express");
var mongoose = require("mongoose");
var cors = require("cors");
var dotenv = require("dotenv");

// this loads my .env file variables
dotenv.config();

var app = express();

// i need this so the server can read json data sent from frontend
app.use(express.json());

// i am using cors so my react app can talk to this server
app.use(cors());

// bringing in my task routes
var taskRoutes = require("./routes/tasks");

// all task routes start with /api/tasks
app.use("/api/tasks", taskRoutes);

// i am connecting to mongodb here
mongoose.connect(process.env.MONGO_URI)
  .then(function() {
    console.log("connected to mongodb");
  })
  .catch(function(err) {
    console.log("connection error:", err);
  });

var port = process.env.PORT || 5000;

app.listen(port, function() {
  console.log("server running on port " + port);
});