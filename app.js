require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const taskRoutes = require("./routes/taskRoutes");

const app = express();
app.use(express.json());

// DB Connection
//Error :used then and catch
//Solve :replaced then & catch with try and catch 
async function dbconnection() {
    try {
       await mongoose.connect(process.env.DB_URL)
             console.log("MongoDB Connected")
    } catch (err) { console.log(err) }
};
//and called it 
dbconnection();
//it must be like the rout file
app.use("/tasks", taskRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));