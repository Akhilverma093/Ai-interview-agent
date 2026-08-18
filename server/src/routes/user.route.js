const express=require('express')
const isAuth = require('../middlewares/isAuth')
const userController=require('../controllers/user.controller')
const userRouter=express.Router()


userRouter.get("/current-user",isAuth,userController.getCurrentUser)


module.exports=userRouter