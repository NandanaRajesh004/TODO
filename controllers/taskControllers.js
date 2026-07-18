const taskModel = require('../models/task');

const createTask = async(req,res) =>{
    const body= {
       task_id:req.body.task_id,
       task_name:req.body.task_name
    }
    try{
        await taskModel.insertOne(body);
        res.status(200).json(
            {message:"Task created successfully"}
        )
}catch(e){
    console.log(e);
    res.status(400).json({err: e});
    }
}

const getTasks = async(req,res) =>{
    try{
        const tasks = await taskModel.find();
        res.status(200).send(tasks);

    }catch(e){
        console.log(e);
        res.status(400).send({"Unable  to fetch tasks":e});
    }

}

const deleteTask = async(req,res) =>{
    try{
        const id= req.params.id;
        await taskModel.findOneAndDelete({task_id: id});
        res.status(200).send({message:"Task deleted successfully"});
    }catch(e){
       console.log(e);
       res.status(400).send({message:"Error occurred while deleting task"});
    }
}

module.exports = { createTask,getTasks,deleteTask }