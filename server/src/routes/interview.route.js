const express=require('express')
const isAuth = require('../middlewares/isAuth')
const { upload } = require('../middlewares/multer')
const { analyzeResume, generateQuestion, submitAnswer, finishInterview, getMyInterviews, getInterviewReport } = require('../controllers/interview.controller')


const interviewRouter=express.Router()

interviewRouter.post("/resume",isAuth,upload.single("resume"),analyzeResume)
interviewRouter.post("/generate-questions",isAuth,generateQuestion)
interviewRouter.post("/submit-answer",isAuth,submitAnswer)
interviewRouter.post("/finish",isAuth,finishInterview)
interviewRouter.get("/get-interview",isAuth,getMyInterviews)
interviewRouter.get("/report/:id",isAuth,getInterviewReport)


module.exports=interviewRouter