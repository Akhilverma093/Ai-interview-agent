const express=require('express')
const cookieParser=require('cookie-parser')
const authRoutes=require('./routes/auth.route')
const userRoutes=require('./routes/user.route')
const cors=require('cors')
const interviewRouter = require('./routes/interview.route')
const paymentRouter = require('./routes/payment.route')

const app=express();
app.use(cors({
  origin:"https://crackit-ai-a9jf.onrender.com",
  credentials:true
}))


app.use(cookieParser());
app.use(express.json());
app.use("/api/auth",authRoutes)
app.use("/api/user",userRoutes)
app.use("/api/interview",interviewRouter)
app.use("/api/payment",paymentRouter)





module.exports=app;
