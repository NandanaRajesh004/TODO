const express = require('express');
const mongoose = require('mongoose');
const dns=require('dns');
const app = express();
const { createTask,getTasks,deleteTask } = require("./controllers/taskControllers");
const cors = require("cors");
const {
    createActivity,
    getActivity,
    deleteActivity
} = require("./controllers/taskControllers")


dns.setServers(["8.8.8.8", "8.8.4.4"]);

const MONGODB_URI ="mongodb+srv://25mca13_db_user:BIVgVVw9GYMOIEAS@cluster0.pt9gyec.mongodb.net/?appName=Cluster0";
mongoose.connect(MONGODB_URI).then( ()=>{
    console.log("MongoDB connected successfully");
}).catch( (err)=>{
    console.log("MongoDB connection failed", err);
})

app.use(express.json());
app.use(cors());
app.post('/create', createTask); 
app.get('/', getTasks);
app.delete('/:id', deleteTask);


app.listen(4000, () => {
    console.log('Server is running on port 4000');
});

