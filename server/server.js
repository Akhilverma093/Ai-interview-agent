const dns=require('dns')
dns.setServers(['8.8.8.8','8.8.4.4'])

const app=require('./src/app')
require ('dotenv').config()
const connectDB=require('./src/db/db')
const PORT=process.env.PORT||6000;

connectDB();
app.listen(PORT,()=>{
  console.log(`server is running on port ${PORT}`)
})



