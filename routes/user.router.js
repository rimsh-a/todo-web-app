import { Router } from "express"
import { loginUser, registerUser } from "../controller/user.controller.js"


const userRouter = Router()

userRouter.post("/register-user", registerUser)
userRouter.post("/login-user", loginUser)
export default userRouter