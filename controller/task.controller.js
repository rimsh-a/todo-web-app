
import Task from "../models/task.model.js";




const createTask = async (req, res) => {
    

    const { title, description, isCompleted } = req.body
      if(!title || !description){
        return res.status(400).json({
            message:"title and description is required"
        })
      }
      if(!userId){
        return res.status(400).json({
            message:"user must be loggedin"
        })
      }
      

try{
const newtask= await Task.create({title,description, user:userId})
console.log(newtask)
if(!newtask){
    return res.status(500).json({
        message:"task is not created"
    })
}
 return res.status(200).json({
        message:"task created successfuly",
        newtask
    })

}
catch(error){
    return res.status(500).json
    message:"something went wrong",
    error
}
}
const updateTask = async (req, res) => {
 const {title , description ,isCompleted} =req.body
 const id= req.params.taskId
 if(!id){
    return res.status(400).json({
         message:"task id is required"
    })
 }
 try{
    
    
    const updateTask= await Task.findById({ _id: id })
    console.log(updateTask)
    // if (Task.user.toString() !== userId) {
    //   return res.status(403).json({
    //     message: "You are not allowed to update this task",
    //   });
    // }

    //  console.log('this is');
    if(title){
        updateTask.title=title
    }
    if(description){
        updateTask.description=description
    }
     if (isCompleted !== undefined) {
            updateTask.isCompleted = isCompleted
        }
        await updateTask.save()
        return res.status(200).json({
            message:"Task Updated Successfull",
            updateTask
        })
 }
 catch(error){
    return res.status(500).json({
         message:"something went wrong",
         error
 })
}
}
const getTasks = async (req, res) => {
    try {
        const tasks = await tasks.find()
        return res.status(200).json({
            message: "Tasks fetched successfully",
            tasks
        })
    } catch (error) {
        return res.status(500).json({
            message: "Something went wrong",
            error
        })
    }
}
const deleteTask = async (req ,res) => {
    const id = req.params.taskId
    const userId = req.user.userId
    if(!id){
        return res.status(400).json({
            message: "task id is required",
        })
    }
    try{
        const task = await Task.findById(id)
        if(!id){
            return res.status(404).json({
        message: "Task not found",
      });
        }
        if(task.user.toString() !== userId)
        {
            return res.status(404).json({
        message: "You are not allowed to delete this task",
        })
    }
           await task.deleteOne();
           return res.status(200).json({
      message: "Task deleted successfully",
    });

}
    catch(error){
        return res.status(500).json({
            message:"something went wrong",
            error
        })
    }
}
export {createTask ,updateTask ,getTasks ,deleteTask}
        
     
