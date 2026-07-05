import { Router } from "express"
import isLoggedin from "../middleware/isLoggedin.js"
import { createTask ,updateTask } from "../controller/task.controller.js"
import { getTasks } from "../controller/task.controller.js"



const taskRouter = Router()

taskRouter.post("/create-task", isLoggedin, createTask)
taskRouter.put("/update-task/:taskId", isLoggedin, updateTask)
taskRouter.get("/get-all-tasks", isLoggedin, getTasks)

export default taskRouter